'use client';

import { notFound, useParams } from 'next/navigation';
import { useForm, FormProvider } from 'react-hook-form';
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
import { FormField, FormItem, FormControl, FormLabel } from '@/components/ui/form';
import { DiagnosisTool } from './diagnosis-tool';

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
  
  const methods = useForm({
    defaultValues: {
      preparacionEntorno: '',
      revisionDocumentacion: '',
      prepEtica: false,
      matConsentimiento: null,
      matReloj: false,
      otrosMateriales: '',
      inicioConsentimiento: false,
      motivoConsulta: '',
      seguimientoMotivo: '',
      historiaPersonal: '',
      conducta: '',
      cognicion: '',
      emocion: '',
      fisiologia: '',
      evaluacionRiesgo: '',
      expectativas: '',
      recursos: '',
      resumenFeedback: '',
      impresionInicial: '',
      propuestaObjetivos: '',
      acuerdoLogistico: '',
      registroHistoria: '',
      planificacionSesion: '',
    }
  });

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

  const onSubmit = (data: any) => {
    // Here you would typically save the data to Firestore
    console.log(data);
    alert('Consulta guardada. Ver la consola para ver los datos.');
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)}>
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
            <Accordion type="multiple" className="w-full" defaultValue={['item-1', 'item-3', 'item-5']}>
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-lg font-semibold">
                  SECCIÓN 1: PREPARACIÓN Y CONTEXTO
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-2">
                  <div className="space-y-2">
                    <h3 className="font-medium">Tareas Previas a la Consulta</h3>
                    <div className="pl-4 space-y-2">
                      <FormField
                        control={methods.control}
                        name="preparacionEntorno"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Preparación del entorno físico o digital:</FormLabel>
                            <FormControl>
                              <Input placeholder="[Entorno adecuado, privado y sin interrupciones]" {...field} />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={methods.control}
                        name="revisionDocumentacion"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Revisión de documentación previa:</FormLabel>
                            <FormControl>
                              <Input placeholder="[Historiales, informes, derivaciones...]" {...field} />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={methods.control}
                        name="prepEtica"
                        render={({ field }) => (
                            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                                <FormControl>
                                    <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                                </FormControl>
                                <div className="space-y-1 leading-none">
                                    <FormLabel>
                                    Recordatorio de principios éticos (Confidencialidad, No
                      Maleficencia, etc.).
                                    </FormLabel>
                                </div>
                            </FormItem>
                        )}
                        />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-medium">Checklist de Materiales</h3>
                     <div className="pl-4 space-y-4">
                        <FormField
                            control={methods.control}
                            name="matConsentimiento"
                            render={({field}) => (
                                <FormItem>
                                    <FormLabel>Formularios de consentimiento informado</FormLabel>
                                    <FormControl>
                                        <Input type="file" onChange={(e) => field.onChange(e.target.files)}/>
                                    </FormControl>
                                </FormItem>
                            )}
                        />
                        <div className="flex items-center space-x-2">
                            <FormField control={methods.control} name="matReloj" render={({ field }) => (<FormItem className="flex items-center space-x-2"><FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl><FormLabel>Reloj</FormLabel></FormItem>)} />
                        </div>
                        <FormField control={methods.control} name="otrosMateriales" render={({ field }) => (<FormItem><FormControl><Input className="mt-1" placeholder="[Otros materiales, ej: pañuelos, agua...]" {...field} /></FormControl></FormItem>)} />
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
                  <Textarea readOnly value="Frase de apertura ejemplo: 'Buenos días/tardes, [Nombre del Paciente]. Soy [Tu Nombre], psicólogo/a. Muchas gracias por venir.'" />
                  <Textarea readOnly value="Explicación del Proceso y Confidencialidad: Explicar la confidencialidad y sus límites legales (riesgo de daño a sí mismo/otros, abuso a menores)." />
                  <FormField control={methods.control} name="inicioConsentimiento" render={({ field }) => (<FormItem className="flex items-center space-x-2"><FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl><FormLabel>Obtener Consentimiento Informado Verbal: &quot;Antes de comenzar, ¿le parece bien si procedemos con la consulta entendiendo estos puntos?&quot;</FormLabel></FormItem>)} />
                  <Textarea readOnly value="Establecimiento de Agenda: 'Hoy vamos a dedicar este tiempo a conocerle y entender qué le trae a consulta. La consulta durará aproximadamente [50-60] minutos.'" />
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger className="text-lg font-semibold">
                  SECCIÓN 3: FASE DE DESARROLLO (Minutos 10-45)
                </AccordionTrigger>
                <AccordionContent className="space-y-6 pt-2">
                  <p className="text-sm text-muted-foreground">
                    Objetivo: Recogida Exhaustiva de Información para la Historia Clínica.
                  </p>
                  <div className="space-y-2">
                    <h3 className="font-semibold">
                      A - Motivo de Consulta y Antecedentes
                    </h3>
                    <FormField control={methods.control} name="motivoConsulta" render={({ field }) => (<FormItem><FormLabel>Pregunta abierta clave: '¿Qué es lo que le ha traído aquí hoy?'</FormLabel><FormControl><Textarea placeholder="Registre la respuesta del paciente aquí." {...field}/></FormControl></FormItem>)} />
                    <FormField control={methods.control} name="seguimientoMotivo" render={({ field }) => (<FormItem><FormLabel>Preguntas de seguimiento: '¿Cuándo empezó? ¿Cómo ha evolucionado? ¿En qué situaciones aparece?'</FormLabel><FormControl><Textarea placeholder="Registre los detalles." {...field}/></FormControl></FormItem>)} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-semibold">
                      B - Historia Personal y Biográfica
                    </h3>
                     <FormField control={methods.control} name="historiaPersonal" render={({ field }) => (<FormItem><FormLabel>Áreas a cubrir: Historia familiar, desarrollo, académica/laboral, relaciones sociales/pareja, médica/psiquiátrica.</FormLabel><FormControl><Textarea placeholder="Preguntas ejemplo: '¿Cómo describiría su infancia? ¿Ha tenido tratamientos psicológicos o psiquiátricos previos?'" {...field}/></FormControl></FormItem>)} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-semibold">
                      C - Conducta, Cognición, Emoción y Fisiología
                    </h3>
                    <FormField control={methods.control} name="conducta" render={({ field }) => (<FormItem><FormLabel>Conducta: '¿Qué hace o evita cuando se siente [mal]?'</FormLabel><FormControl><Textarea placeholder="Registre aquí..." {...field}/></FormControl></FormItem>)} />
                    <FormField control={methods.control} name="cognicion" render={({ field }) => (<FormItem><FormLabel>Cognición: '¿Qué pensamientos pasan por su cabeza en esos momentos?'</FormLabel><FormControl><Textarea placeholder="Registre aquí..." {...field}/></FormControl></FormItem>)} />
                    <FormField control={methods.control} name="emocion" render={({ field }) => (<FormItem><FormLabel>Emoción: '¿Qué emociones le genera (tristeza, ansiedad, ira)?'</FormLabel><FormControl><Textarea placeholder="Registre aquí..." {...field}/></FormControl></FormItem>)} />
                    <FormField control={methods.control} name="fisiologia" render={({ field }) => (<FormItem><FormLabel>Fisiología: '¿Nota algún cambio en su cuerpo (sueño, apetito, tensión)?'</FormLabel><FormControl><Textarea placeholder="Registre aquí..." {...field}/></FormControl></FormItem>)} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-semibold">
                      D - Evaluación de Riesgo (OBLIGATORIA)
                    </h3>
                    <FormField control={methods.control} name="evaluacionRiesgo" render={({ field }) => (<FormItem><FormLabel>Preguntas directas y claras: 'En relación con todo lo que me ha contado, ¿ha tenido pensamientos de hacerse daño a sí mismo o a otras personas?'</FormLabel><FormControl><Textarea placeholder="Registre la respuesta y el plan de acción si es necesario." {...field}/></FormControl></FormItem>)} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-semibold">E - Expectativas y Recursos</h3>
                    <FormField control={methods.control} name="expectativas" render={({ field }) => (<FormItem><FormLabel>Expectativas: '¿Qué espera lograr con la terapia? ¿Ha probado algo antes que le haya ayudado?'</FormLabel><FormControl><Textarea placeholder="Registre aquí..." {...field}/></FormControl></FormItem>)} />
                    <FormField control={methods.control} name="recursos" render={({ field }) => (<FormItem><FormLabel>Recursos: 'Hábleme de sus puntos fuertes o de las personas que le apoyan.'</FormLabel><FormControl><Textarea placeholder="Registre aquí..." {...field}/></FormControl></FormItem>)} />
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
                    <FormField control={methods.control} name="resumenFeedback" render={({ field }) => (<FormItem><FormLabel>Resumen y Devolución (Feedback)</FormLabel><FormControl><Textarea placeholder="Frase ejemplo: 'Para asegurarme de haberle entendido bien, me gustaría resumir lo que he captado... [Hacer un resumen conciso]. ¿Lo he entendido correctamente?'" {...field}/></FormControl></FormItem>)} />
                    <FormField control={methods.control} name="impresionInicial" render={({ field }) => (<FormItem><FormLabel>Impresión Clínica Inicial</FormLabel><FormControl><Textarea placeholder="En lenguaje comprensible: 'Con lo que me cuenta, parece que podríamos estar ante [describir la problemática en términos no necesariamente diagnósticos].'" {...field}/></FormControl></FormItem>)} />
                    <FormField control={methods.control} name="propuestaObjetivos" render={({ field }) => (<FormItem><FormLabel>Propuesta de Objetivos e Intervención</FormLabel><FormControl><Textarea placeholder="'Lo que le propongo es trabajar inicialmente en [Objetivo 1], a través de [Breve descripción del enfoque terapéutico].'" {...field}/></FormControl></FormItem>)} />
                    <FormField control={methods.control} name="acuerdoLogistico" render={({ field }) => (<FormItem><FormLabel>Acuerdo Logístico y Compromiso</FormLabel><FormControl><Textarea placeholder="'Le propongo que empecemos con sesiones [semanalmente/quincenalmente]. ¿Le vendría bien el día [Día] a la hora [Hora]?'" {...field}/></FormControl></FormItem>)} />
                    <div className="space-y-2">
                        <Label>Despedida</Label>
                        <Textarea readOnly value="'Muchas gracias de nuevo por su confianza y por compartir su experiencia. Quedo a su disposición para lo que necesite hasta nuestra próxima sesión.'"/>
                    </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
            
            <div className="mt-6 space-y-6">
                 <Accordion type="single" collapsible className="w-full">
                     <AccordionItem value="item-5">
                        <AccordionTrigger className="text-lg font-semibold">
                        SECCIÓN 5: POST-CONSULTA Y ASISTENTE DE IA
                        </AccordionTrigger>
                        <AccordionContent className="space-y-4 pt-2">
                            <p className="text-sm text-muted-foreground">
                                Tareas del Psicólogo y Herramientas de IA.
                            </p>
                            <FormField control={methods.control} name="registroHistoria" render={({ field }) => (<FormItem><FormLabel>Registro en Historia Clínica</FormLabel><FormControl><Textarea placeholder="Completar la documentación de forma objetiva y precisa." {...field}/></FormControl></FormItem>)} />
                            
                            <DiagnosisTool />

                            <FormField control={methods.control} name="planificacionSesion" render={({ field }) => (<FormItem><FormLabel>Planificación de la Próxima Sesión</FormLabel><FormControl><Textarea placeholder="Preparar la primera sesión de intervención centrada en [Objetivo 1]." {...field}/></FormControl></FormItem>)} />
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
                <div className="flex justify-end">
                    <Button type="submit">Guardar Consulta</Button>
                </div>
            </div>
          </CardContent>
        </Card>
      </form>
    </FormProvider>
  );
}
