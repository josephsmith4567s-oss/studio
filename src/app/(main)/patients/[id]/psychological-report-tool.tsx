'use client';

import { useState } from 'react';
import {
  generatePsychologicalReport,
  type ReportContext,
} from '@/ai/flows/generate-psychological-report';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot, FileText, Loader2, Sparkles } from 'lucide-react';
import { Patient } from '@/lib/data';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { cn } from '@/lib/utils';
// We don't have consultation data in Firestore yet, so we will use patient data for now.
// In the future, this should also query for all consultation notes.

interface PsychologicalReportToolProps {
  patient: Patient;
}

const reportContextOptions: ReportContext[] = [
  'INFANTIL/ESCOLAR',
  'EDUCATIVO/ACADÉMICO',
  'CLÍNICO/TERAPÉUTICO',
  'LABORAL/ORGANIZACIONAL',
  'FORENSE/LEGAL',
  'NEUROPSICOLÓGICO',
  'INSTITUCIONAL',
  'ORIENTACIÓN VOCACIONAL',
];

export function PsychologicalReportTool({ patient }: PsychologicalReportToolProps) {
  const [selectedContext, setSelectedContext] = useState<ReportContext | null>(null);
  const [reportText, setReportText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerateReport = async () => {
    if (!selectedContext) {
      toast({
        variant: 'destructive',
        title: 'Contexto no seleccionado',
        description: 'Por favor, seleccione un contexto para el informe.',
      });
      return;
    }
    setIsLoading(true);
    setReportText('');
    try {
      // In a real app, you would gather data from multiple sources (consultations, etc.)
      const patientData = `
        DATOS DE IDENTIFICACIÓN:
        - Nombre: ${patient.name}
        - Edad: ${patient.age}
        - Género: ${patient.gender}
        - Email: ${patient.email}
        - Teléfono: ${patient.phone}
        - Dirección: ${patient.address}

        HISTORIAL MÉDICO GENERAL / MOTIVO DE CONSULTA:
        ${patient.medicalHistory}
      `;

      const result = await generatePsychologicalReport({
        context: selectedContext,
        patientData: patientData,
      });

      setReportText(result.reportText);
      toast({
        title: 'Informe Generado',
        description: `Se ha generado un borrador del informe para el contexto ${selectedContext}.`,
      });

    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error de IA',
        description: 'No se pudo generar el informe. Por favor, inténtelo de nuevo.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold mb-2">Paso 1: Seleccione el Contexto del Informe</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
          {reportContextOptions.map((context) => (
            <Button
              key={context}
              variant={selectedContext === context ? 'default' : 'outline'}
              onClick={() => setSelectedContext(context)}
              className="flex-col h-auto py-2"
            >
              <FileText className="h-5 w-5 mb-1" />
              <span className="text-xs text-center">{context}</span>
            </Button>
          ))}
        </div>
      </div>

      {selectedContext && (
         <div>
            <h3 className="font-semibold mb-2">Paso 2: Genere el Informe</h3>
            <Alert>
                <Bot className="h-4 w-4" />
                <AlertTitle>¡Listo para generar!</AlertTitle>
                <AlertDescription>
                    Se ha seleccionado el contexto: <strong>{selectedContext}</strong>. La IA utilizará toda la información disponible del paciente para crear el informe.
                </AlertDescription>
            </Alert>
            <Button onClick={handleGenerateReport} disabled={isLoading} className="w-full mt-4">
                {isLoading ? <Loader2 className="animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                {isLoading ? 'Generando Informe...' : `Generar Informe ${selectedContext}`}
            </Button>
        </div>
      )}

      {(isLoading || reportText) && (
        <div>
             <h3 className="font-semibold mb-2">Paso 3: Revise y Edite el Informe Generado</h3>
            {isLoading ? (
                <div className="space-y-2">
                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                        <Loader2 className="animate-spin h-4 w-4"/>
                        El asistente de IA está redactando el informe...
                    </p>
                    <Textarea
                        value="Generando..."
                        readOnly
                        className="min-h-[500px] bg-muted/50"
                    />
                </div>
            ): (
                <Textarea
                    value={reportText}
                    onChange={(e) => setReportText(e.target.value)}
                    placeholder="El informe generado aparecerá aquí..."
                    className="min-h-[500px] bg-white whitespace-pre-wrap"
                />
            )}
        </div>
      )}
    </div>
  );
}
