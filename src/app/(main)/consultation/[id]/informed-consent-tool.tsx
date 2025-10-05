'use client';

import { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Sparkles, Bot, Loader2 } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { FormControl, FormField, FormItem, FormLabel, FormDescription } from '@/components/ui/form';
import { generateInformedConsent } from '@/ai/flows/generate-consent';
import { useAuth } from '@/firebase';
import { Patient } from '@/lib/data';

interface InformedConsentToolProps {
  patient: Patient;
}

export function InformedConsentTool({ patient }: InformedConsentToolProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const form = useFormContext();
  const { user } = useAuth();

  const handleGenerateConsent = async () => {
    if (!patient || !user) {
      toast({
        variant: 'destructive',
        title: 'Faltan datos',
        description: 'No se puede generar el consentimiento sin la información del paciente y el psicólogo.',
      });
      return;
    }

    setIsLoading(true);
    try {
      const result = await generateInformedConsent({
        patientName: patient.name,
        psychologistName: user.displayName || 'Psicólogo/a a cargo',
        consultationDate: format(new Date(), "d 'de' MMMM 'de' yyyy", { locale: es }),
      });
      
      form.setValue('consentimientoInformadoTexto', result.consentText, { shouldValidate: true });
      
      toast({
        title: 'Consentimiento Generado',
        description: 'El documento ha sido generado y añadido al formulario. Por favor, revíselo.',
      });

    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error de IA',
        description: 'No se pudo generar el documento. Por favor, inténtelo de nuevo.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4 rounded-lg border bg-slate-50/50 p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
           <h4 className="font-semibold text-base flex items-center gap-2">
            <Sparkles className="text-primary h-5 w-5"/>
            Asistente de Consentimiento Informado
          </h4>
          <p className="text-sm text-muted-foreground">
            Genere automáticamente el documento de consentimiento informado con los datos del paciente. El texto aparecerá abajo para su revisión.
          </p>
        </div>
         <Button onClick={handleGenerateConsent} disabled={isLoading} type="button">
            {isLoading ? <Loader2 className="animate-spin" /> : <Bot className="mr-2" />}
            {isLoading ? 'Generando...' : 'Generar con IA'}
        </Button>
      </div>

       <FormField
          control={form.control}
          name="consentimientoInformadoTexto"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Texto del Documento de Consentimiento</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="El texto del consentimiento informado aparecerá aquí después de generarlo..."
                  className="min-h-[300px] bg-white whitespace-pre-wrap"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Revise el texto generado. Puede editarlo directamente aquí antes de guardar la consulta. Este documento quedará adjunto al expediente.
              </FormDescription>
            </FormItem>
          )}
        />
    </div>
  );
}
