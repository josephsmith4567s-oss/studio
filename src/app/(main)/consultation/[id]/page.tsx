'use client';

import { notFound, useParams } from 'next/navigation';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useDocument } from 'react-firebase-hooks/firestore';
import { doc } from 'firebase/firestore';
import { db } from '@/firebase';
import { patientConverter } from '@/lib/data';
import { Skeleton } from '@/components/ui/skeleton';

function ConsultationLoading() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-4">
          <Skeleton className="h-16 w-16 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-6 w-72" />
            <Skeleton className="h-4 w-96" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
      </CardContent>
    </Card>
  );
}

export default function InterviewPage() {
  const params = useParams();
  const patientId = params.id as string;
  
  const patientRef = doc(db, 'patients', patientId).withConverter(patientConverter);
  const [patientSnapshot, loading, error] = useDocument(patientRef);
  const patient = patientSnapshot?.data();

  if (loading) {
    return <ConsultationLoading />;
  }
  
  if (error || !patient) {
    console.error(error);
    return notFound();
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={patient.avatar} alt={patient.name} data-ai-hint="person portrait" />
              <AvatarFallback>{patient.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
                <CardTitle>Protocolo de Consulta para: {patient.name}</CardTitle>
                <CardDescription>
                Protocolo detallado y estandarizado para adultos, basado en las
                mejores prácticas y estándares éticos.
                </CardDescription>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <Accordion type="multiple" className="w-full" defaultValue={['item-1']}>
          <AccordionItem value="item-1">
            <AccordionTrigger className="text-lg font-semibold">
              SECCIÓN 1: PREPARACIÓN Y CONTEXTO
            </AccordionTrigger>
            <AccordionContent className="space-y-4 pt-2">
              <div className="space-y-2">
                <h3 className="font-medium">Tareas Previas a la Consulta</h3>
                <div className="pl-4 space-y-2">
                  <div className="space-y-1">
                    <Label>Preparación del entorno físico o digital:</Label>
                    <Input placeholder="[Entorno adecuado, privado y sin interrupciones]" />
                  </div>
                  <div className="space-y-1">
                    <Label>Revisión de documentación previa:</Label>
                    <Input placeholder="[Historiales, informes, derivaciones...]" />
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="prep-etica" />
                    <Label htmlFor="prep-etica">
                      Recordatorio de principios éticos (Confidencialidad, No
                      Maleficencia, etc.).
                    </Label>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="font-medium">Checklist de Materiales</h3>
                <div className="pl-4 space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="mat-historia" />
                    <Label htmlFor="mat-historia">Historia clínica</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="mat-consentimiento" />
                    <Label htmlFor="mat-consentimiento">
                      Formularios de consentimiento informado
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="mat-reloj" />
                    <Label htmlFor="mat-reloj">Reloj</Label>
                  </div>
                  <Input
                    className="mt-1"
                    placeholder="[Otros materiales, ej: pañuelos, agua...]"
                  />
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger className="text-lg font-semibold">
              SECCIÓN 2: FASE DE INICIO (Minutos 0-10)
            </AccordionTrigger>
            <AccordionContent className="space-y-4 pt-2">
              <p className="text-sm text-muted-foreground">
                Objetivo: Establecer Rapport y Marco Ético.
              </p>
              <Textarea
                readOnly
                value="Frase de apertura ejemplo: 'Buenos días/tardes, [Nombre del Paciente]. Soy [Tu Nombre], psicólogo/a. Muchas gracias por venir.'"
              />
              <Textarea
                readOnly
                value="Explicación del Proceso y Confidencialidad: Explicar la confidencialidad y sus límites legales (riesgo de daño a sí mismo/otros, abuso a menores)."
              />
              <div className="flex items-center space-x-2">
                <Checkbox id="inicio-consentimiento" />
                <Label htmlFor="inicio-consentimiento">
                  Obtener Consentimiento Informado Verbal: &quot;Antes de comenzar,
                  ¿le parece bien si procedemos con la consulta entendiendo
                  estos puntos?&quot;
                </Label>
              </div>
              <Textarea
                readOnly
                value="Establecimiento de Agenda: 'Hoy vamos a dedicar este tiempo a conocerle y entender qué le trae a consulta. La consulta durará aproximadamente [50-60] minutos.'"
              />
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3">
            <AccordionTrigger className="text-lg font-semibold">
              SECCIÓN 3: FASE DE DESARROLLO (Minutos 10-45)
            </AccordionTrigger>
            <AccordionContent className="space-y-6 pt-2">
              <p className="text-sm text-muted-foreground">
                Objetivo: Recogida Exhaustiva de Información.
              </p>
              <div className="space-y-2">
                <h3 className="font-semibold">
                  A - Motivo de Consulta y Antecedentes
                </h3>
                <Textarea placeholder="Pregunta abierta clave: '¿Qué es lo que le ha traído aquí hoy?' Registre la respuesta del paciente aquí." />
                <Textarea placeholder="Preguntas de seguimiento: '¿Cuándo empezó? ¿Cómo ha evolucionado? ¿En qué situaciones aparece?' Registre los detalles." />
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">
                  B - Historia Personal y Biográfica
                </h3>
                <Textarea placeholder="Áreas a cubrir: Historia familiar, desarrollo, académica/laboral, relaciones sociales/pareja, médica/psiquiátrica. Preguntas ejemplo: '¿Cómo describiría su infancia? ¿Ha tenido tratamientos psicológicos o psiquiátricos previos?'" />
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">
                  C - Conducta, Cognición, Emoción y Fisiología
                </h3>
                <Textarea placeholder="Conducta: '¿Qué hace o evita cuando se siente [mal]?'" />
                <Textarea placeholder="Cognición: '¿Qué pensamientos pasan por su cabeza en esos momentos?'" />
                <Textarea placeholder="Emoción: '¿Qué emociones le genera (tristeza, ansiedad, ira)?'" />
                <Textarea placeholder="Fisiología: '¿Nota algún cambio en su cuerpo (sueño, apetito, tensión)?'" />
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">
                  D - Evaluación de Riesgo (OBLIGATORIA)
                </h3>
                <Textarea placeholder="Preguntas directas y claras: 'En relación con todo lo que me ha contado, ¿ha tenido pensamientos de hacerse daño a sí mismo o a otras personas?' Registre la respuesta y el plan de acción si es necesario." />
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">E - Expectativas y Recursos</h3>
                <Textarea placeholder="Expectativas: '¿Qué espera lograr con la terapia? ¿Ha probado algo antes que le haya ayudado?'" />
                <Textarea placeholder="Recursos: 'Hábleme de sus puntos fuertes o de las personas que le apoyan.'" />
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-4">
            <AccordionTrigger className="text-lg font-semibold">
              SECCIÓN 4: FASE DE CIERRE (Minutos 45-60)
            </AccordionTrigger>
            <AccordionContent className="space-y-4 pt-2">
                <p className="text-sm text-muted-foreground">
                    Objetivo: Sintetizar y Pactar el Plan.
                </p>
                <div className="space-y-2">
                    <Label>Resumen y Devolución (Feedback)</Label>
                    <Textarea placeholder="Frase ejemplo: 'Para asegurarme de haberle entendido bien, me gustaría resumir lo que he captado... [Hacer un resumen conciso]. ¿Lo he entendido correctamente?'"/>
                </div>
                <div className="space-y-2">
                    <Label>Impresión Clínica Inicial</Label>
                    <Textarea placeholder="En lenguaje comprensible: 'Con lo que me cuenta, parece que podríamos estar ante [describir la problemática en términos no necesariamente diagnósticos].'"/>
                </div>
                <div className="space-y-2">
                    <Label>Propuesta de Objetivos e Intervención</Label>
                    <Textarea placeholder="'Lo que le propongo es trabajar inicialmente en [Objetivo 1], a través de [Breve descripción del enfoque terapéutico].'"/>
                </div>
                 <div className="space-y-2">
                    <Label>Acuerdo Logístico y Compromiso</Label>
                    <Textarea placeholder="'Le propongo que empecemos con sesiones [semanalmente/quincenalmente]. ¿Le vendría bien el día [Día] a la hora [Hora]?'"/>
                </div>
                 <div className="space-y-2">
                    <Label>Despedida</Label>
                    <Textarea readOnly value="'Muchas gracias de nuevo por su confianza y por compartir su experiencia. Quedo a su disposición para lo que necesite hasta nuestra próxima sesión.'"/>
                </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-5">
            <AccordionTrigger className="text-lg font-semibold">
              SECCIÓN 5: POST-CONSULTA
            </AccordionTrigger>
            <AccordionContent className="space-y-4 pt-2">
                <p className="text-sm text-muted-foreground">
                    Tareas del Psicólogo.
                </p>
                 <div className="space-y-2">
                    <Label>Registro en Historia Clínica</Label>
                    <Textarea placeholder="Completar la documentación de forma objetiva y precisa."/>
                </div>
                <div className="space-y-2">
                    <Label>Formulación de Hipótesis Diagnóstica (si aplica)</Label>
                    <Textarea placeholder="Revisar criterios DSM-5-TR/CIE-11 para [Posibles diagnósticos diferenciales]."/>
                </div>
                <div className="space-y-2">
                    <Label>Planificación de la Próxima Sesión</Label>
                    <Textarea placeholder="Preparar la primera sesión de intervención centrada en [Objetivo 1]."/>
                </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <div className="flex justify-end mt-6">
            <Button>Guardar Consulta</Button>
        </div>
      </CardContent>
    </Card>
  );
}
