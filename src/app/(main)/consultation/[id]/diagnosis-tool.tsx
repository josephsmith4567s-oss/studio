'use client';

import { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Sparkles, Bot } from 'lucide-react';
import { suggestDiagnosis, type DiagnosisHypothesis } from '@/ai/flows/suggest-diagnosis';
import { Skeleton } from '@/components/ui/skeleton';

// Definición ampliada de las etiquetas de los campos del formulario
const fieldLabels: Record<string, string> = {
  estadoCivil: "Estado civil",
  escolaridadOcupacion: "Escolaridad / Ocupación",
  personaResponsable: "Persona responsable o acompañante",
  psicograma: "Psicograma (Personas con las que vive)",
  motivoConsulta: "Motivo de consulta",
  historiaProblemaActual: "Historia del problema actual",
  factoresDesencadenantes: "Factores desencadenantes",
  soporteAndamiaje: "Soporte (Andamiaje) Familiar, Social, Laboral y Personal",
  historiaDirecta: "Historia directa de la dinámica del cuadro clínico",
  historiaGeneral: "Historia General o Contexto de Vida",
  conclusionesEvidentes: "Conclusiones Evidentes",
  conclusionesHipoteticas: "Conclusiones Hipotéticas",
  pronosticoSinTerapia: "Pronóstico Sin Psicoterapia",
  pronosticoConTerapia: "Pronóstico Con Psicoterapia",
  analisisSemiotico: "Análisis Semiótico (Observación Conductual)",
  propositos: "Propósitos Terapéuticos Iniciales",
};


function DiagnosisLoading() {
    return (
        <Card className="bg-muted/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Bot className="animate-pulse" />
              Analizando y generando hipótesis...
            </CardTitle>
            <CardDescription>
              El asistente de IA está revisando las notas para sugerir posibles diagnósticos.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-4 w-1/4" />
            <Skeleton className="h-8 w-full" />
          </CardContent>
        </Card>
    )
}


export function DiagnosisTool() {
  const [hypotheses, setHypotheses] = useState<DiagnosisHypothesis[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { getValues } = useFormContext();

  const handleGenerateHypothesis = async () => {
    const formValues = getValues();
    
    // Construcción de las notas estructuradas
    const consultationNotes = Object.entries(formValues)
      .filter(([key, value]) => fieldLabels[key] && typeof value === 'string' && value.trim() !== '')
      .map(([key, value]) => {
        const label = fieldLabels[key];
        return `## ${label}:\n${value}`;
      })
      .join('\n\n---\n\n');

    if (!consultationNotes.trim()) {
      toast({
        variant: 'destructive',
        title: 'Notas insuficientes',
        description:
          'Por favor, rellene las secciones de la entrevista para generar una hipótesis. La IA necesita información para trabajar.',
      });
      return;
    }

    setIsLoading(true);
    setHypotheses([]);
    try {
      const result = await suggestDiagnosis({ notes: consultationNotes });
      setHypotheses(result.hypotheses);
      if (result.hypotheses.length === 0) {
        toast({
          title: 'Análisis Completado',
          description: 'La IA no encontró suficientes criterios para sugerir una hipótesis clara con la información proporcionada.',
        });
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error de IA',
        description: 'No se pudo generar la hipótesis diagnóstica. Por favor, inténtelo de nuevo.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="bg-slate-50/50 border-2 border-dashed">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Sparkles className="text-primary"/>
            Asistente de Diagnóstico (DSM-5 / CIE-10)
        </CardTitle>
        <CardDescription>
            Utilice la IA para generar posibles hipótesis diagnósticas. El asistente analizará automáticamente **todas las notas que ha rellenado** en el formulario de entrevista.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button onClick={handleGenerateHypothesis} disabled={isLoading} className="w-full">
          {isLoading ? 'Generando...' : 'Generar Hipótesis con IA'}
        </Button>
        
        {isLoading && <DiagnosisLoading />}

        {!isLoading && hypotheses.length > 0 && (
            <div className='space-y-4'>
                <Alert>
                    <Bot className="h-4 w-4" />
                    <AlertTitle>Hipótesis Generadas por IA</AlertTitle>
                    <AlertDescription>
                        Recuerde: Estas son sugerencias y no reemplazan el juicio clínico profesional. Verifique la información con su experiencia.
                    </AlertDescription>
                </Alert>
                 {hypotheses.map((hyp, index) => (
                    <Card key={index}>
                        <CardHeader>
                            <CardTitle>{hyp.disorderName}</CardTitle>
                            <CardDescription>
                                <span className="font-semibold">DSM-5:</span> {hyp.dsm5Code} | <span className="font-semibold">CIE-10:</span> {hyp.cie10Code}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <div>
                                <h4 className="font-semibold">Razonamiento Clínico</h4>
                                <p className="text-sm text-muted-foreground whitespace-pre-wrap">{hyp.reasoning}</p>
                            </div>
                             <div>
                                <h4 className="font-semibold">Criterios Cumplidos</h4>
                                <p className="text-sm text-muted-foreground whitespace-pre-wrap">{hyp.criteriaMet}</p>
                            </div>
                        </CardContent>
                    </Card>
                 ))}
            </div>
        )}
      </CardContent>
    </Card>
  );
}
