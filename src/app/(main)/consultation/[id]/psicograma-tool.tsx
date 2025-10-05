'use client';

import { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles, Bot, Loader2 } from 'lucide-react';
import { generatePsicograma } from '@/ai/flows/generate-psicograma';
import { FormField, FormControl, FormItem, FormLabel, FormDescription } from '@/components/ui/form';

export function PsicogramaTool() {
  const [narrative, setNarrative] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const form = useFormContext();

  const handleGenerate = async () => {
    if (!narrative.trim()) {
      toast({
        variant: 'destructive',
        title: 'Narrativa requerida',
        description: 'Por favor, escriba una descripción de las personas con las que vive el paciente.',
      });
      return;
    }

    setIsLoading(true);
    try {
      const result = await generatePsicograma({ narrative });
      form.setValue('psicograma', result.psicogramaText, { shouldValidate: true });
      toast({
        title: 'Psicograma Generado',
        description: 'La tabla del psicograma se ha insertado en el campo correspondiente.',
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error de IA',
        description: 'No se pudo generar el psicograma. Por favor, inténtelo de nuevo.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4 rounded-lg border bg-slate-50/50 p-4">
        <div className="space-y-2">
            <h4 className="font-semibold text-base flex items-center gap-2">
                <Sparkles className="text-primary h-5 w-5"/>
                Asistente de Psicograma
            </h4>
            <p className="text-sm text-muted-foreground">
                Escriba una narrativa sobre con quién vive el paciente y la IA la estructurará en una tabla.
            </p>
        </div>

        <Textarea
            placeholder="Ej: Vive con su madre Ana, de 52 años, que es ama de casa y de carácter ansioso, y su relación es distante. También está su hermano Carlos..."
            className="min-h-[100px] bg-white"
            value={narrative}
            onChange={(e) => setNarrative(e.target.value)}
        />
        
        <Button onClick={handleGenerate} disabled={isLoading} type="button" className="w-full">
            {isLoading ? <Loader2 className="animate-spin" /> : <Bot className="mr-2" />}
            {isLoading ? 'Generando...' : 'Generar Psicograma con IA'}
        </Button>
      
        <FormField
            control={form.control}
            name="psicograma"
            render={({ field }) => (
            <FormItem>
                <FormLabel>Tabla de Psicograma Generada</FormLabel>
                <FormControl>
                    <Textarea 
                        placeholder="La tabla con información de las personas con las que vive el paciente aparecerá aquí..." 
                        {...field}
                        className="min-h-[150px] bg-white font-mono text-sm"
                    />
                </FormControl>
                <FormDescription>
                    Registre: Nombre, Parentesco, Edad, Ocupación, Escolaridad, Carácter, Sentimiento y Relación. Puede editar la tabla generada directamente.
                </FormDescription>
            </FormItem>
            )}
        />
    </div>
  );
}
