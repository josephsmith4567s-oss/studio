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
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useDocument } from 'react-firebase-hooks/firestore';
import { doc } from 'firebase/firestore';
import { db } from '@/firebase';
import { patientConverter } from '@/lib/data';
import { Skeleton } from '@/components/ui/skeleton';
import { FormField, FormItem, FormControl, FormLabel, FormDescription } from '@/components/ui/form';
import { DiagnosisTool } from './diagnosis-tool';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { InformedConsentTool } from './informed-consent-tool';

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
      estadoCivil: '',
      escolaridadOcupacion: '',
      personaResponsable: '',
      psicograma: '',
      motivoConsulta: '',
      historiaProblemaActual: '',
      factoresDesencadenantes: '',
      soporteAndamiaje: '',
      historiaDirecta: '',
      historiaGeneral: '',
      conclusionesEvidentes: '',
      conclusionesHipoteticas: '',
      pronosticoSinTerapia: '',
      pronosticoConTerapia: '',
      analisisSemiotico: '',
      propositos: '',
      consentimientoInformadoTexto: '',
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
                    <CardTitle>Entrevista Inicial para: {patient.name}</CardTitle>
                    <CardDescription>
                      Protocolo de evaluación integral para la primera consulta del paciente.
                    </CardDescription>
                </div>
            </div>
          </CardHeader>
          <CardContent>
            <Accordion type="multiple" className="w-full" defaultValue={['item-1', 'item-2', 'item-3']}>
              
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-lg font-semibold">
                  1. Datos de identificación y Rapport
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-2">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                          <Label>Nombre Completo</Label>
                          <Input value={patient.name} readOnly />
                      </div>
                       <div className="space-y-1">
                          <Label>Edad</Label>
                          <Input value={patient.age} readOnly />
                      </div>
                       <div className="space-y-1">
                          <Label>Género</Label>
                          <Input value={patient.gender === 'Female' ? 'Femenino' : 'Masculino'} readOnly />
                      </div>
                       <FormField
                        control={methods.control}
                        name="estadoCivil"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Estado civil</FormLabel>
                            <FormControl>
                               <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <SelectTrigger>
                                  <SelectValue placeholder="Seleccione..." />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="soltero">Soltero/a</SelectItem>
                                  <SelectItem value="casado">Casado/a</SelectItem>
                                  <SelectItem value="divorciado">Divorciado/a</SelectItem>
                                  <SelectItem value="viudo">Viudo/a</SelectItem>
                                  <SelectItem value="union_libre">Unión libre</SelectItem>
                                </SelectContent>
                              </Select>
                            </FormControl>
                          </FormItem>
                        )}
                      />
                       <FormField
                        control={methods.control}
                        name="escolaridadOcupacion"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Escolaridad / Ocupación</FormLabel>
                            <FormControl>
                              <Input placeholder="Ej: Licenciatura en Marketing / Gerente de Ventas" {...field} />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                       <div className="space-y-1">
                          <Label>Dirección y contacto</Label>
                          <Input value={`${patient.address} / ${patient.phone} / ${patient.email}`} readOnly />
                      </div>
                       <FormField
                        control={methods.control}
                        name="personaResponsable"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Persona responsable o acompañante (si aplica)</FormLabel>
                            <FormControl>
                              <Input placeholder="Nombre y relación" {...field} />
                            </FormControl>
                          </FormItem>
                        )}
                      />
                   </div>
                </AccordionContent>
              </AccordionItem>
              
               <AccordionItem value="item-2">
                <AccordionTrigger className="text-lg font-semibold">
                  2. Psicograma
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-2">
                    <FormField control={methods.control} name="psicograma" render={({ field }) => (<FormItem><FormLabel>Tabla con información de las personas con las que vive el paciente.</FormLabel><FormDescription>Registre: Nombre, Parentesco, Edad, Ocupación, Escolaridad, Carácter, Sentimiento y Relación.</FormDescription><FormControl><Textarea placeholder="Ejemplo: Ana García | Madre | 52 | Ama de casa | Preparatoria | Ansiosa | Preocupación | Distante" {...field}/></FormControl></FormItem>)} />
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger className="text-lg font-semibold">
                  3. Motivo de Consulta
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-2">
                    <FormField control={methods.control} name="motivoConsulta" render={({ field }) => (<FormItem><FormLabel>¿Qué fue lo último que ocurrió para decidir venir? (Frecuencia, duración, intensidad)</FormLabel><FormControl><Textarea placeholder="Registre la respuesta del paciente aquí..." {...field}/></FormControl></FormItem>)} />
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4">
                <AccordionTrigger className="text-lg font-semibold">
                  4. Exploración del Cuadro Clínico
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-2">
                  <FormField control={methods.control} name="historiaProblemaActual" render={({ field }) => (<FormItem><FormLabel>Historia del problema (cómo fue la última vez, desde cuándo, qué ocurría antes).</FormLabel><FormControl><Textarea placeholder="Registre aquí..." {...field}/></FormControl></FormItem>)} />
                   <FormField control={methods.control} name="factoresDesencadenantes" render={({ field }) => (<FormItem><FormLabel>Factores desencadenantes o asociados (Familia, Pareja, Amistades, Escuela, Trabajo, Salud Física).</FormLabel><FormControl><Textarea placeholder="Describa cómo cada factor se asocia al problema..." {...field}/></FormControl></FormItem>)} />
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5">
                <AccordionTrigger className="text-lg font-semibold">
                  5. Soporte (Andamiaje)
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-2">
                    <FormField control={methods.control} name="soporteAndamiaje" render={({ field }) => (<FormItem><FormLabel>Soporte Familiar, Social, Laboral y Personal.</FormLabel><FormDescription>Autovaloración, sueños, satisfacción conyugal/laboral, personas que le dan tranquilidad, actividades gratificantes, rutina semanal.</FormDescription><FormControl><Textarea placeholder="Describa las redes de apoyo y recursos personales del paciente..." {...field}/></FormControl></FormItem>)} />
                </AccordionContent>
              </AccordionItem>

               <AccordionItem value="item-6">
                <AccordionTrigger className="text-lg font-semibold">
                  6. Historia Directa y General
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-2">
                    <FormField control={methods.control} name="historiaDirecta" render={({ field }) => (<FormItem><FormLabel>Historia directa de la dinámica del cuadro clínico.</FormLabel><FormControl><Textarea placeholder="Concatenación de eventos y factores relacionados con el problema..." {...field}/></FormControl></FormItem>)} />
                     <FormField control={methods.control} name="historiaGeneral" render={({ field }) => (<FormItem><FormLabel>Historia General o Contexto de Vida por Etapas.</FormLabel><FormDescription>Infancia, Niñez, Adolescencia, Juventud, Adultez (Salud, Familia, Pareja, Amistades, Escuela, Trabajo, Personalidad).</FormDescription><FormControl><Textarea placeholder="Describa la trayectoria de vida del paciente..." {...field}/></FormControl></FormItem>)} />
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-7">
                <AccordionTrigger className="text-lg font-semibold">
                  7. Conclusiones
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-2">
                    <FormField control={methods.control} name="conclusionesEvidentes" render={({ field }) => (<FormItem><FormLabel>a) Conclusiones Evidentes (lo claro)</FormLabel><FormControl><Textarea placeholder="Descripción del problema, dinámica, causas, mantenimiento..." {...field}/></FormControl></FormItem>)} />
                     <FormField control={methods.control} name="conclusionesHipoteticas" render={({ field }) => (<FormItem><FormLabel>b) Conclusiones Hipotéticas (lo por comprobar)</FormLabel><FormControl><Textarea placeholder="Misma estructura, pero con factores que requieren verificación..." {...field}/></FormControl></FormItem>)} />
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-8">
                <AccordionTrigger className="text-lg font-semibold">
                  8. Pronósticos
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-2">
                    <FormField control={methods.control} name="pronosticoSinTerapia" render={({ field }) => (<FormItem><FormLabel>a) Pronóstico Sin Psicoterapia</FormLabel><FormDescription>Tendencias (proclive, estancado, declive) y escenarios a corto, mediano, largo plazo.</FormDescription><FormControl><Textarea placeholder="Describa la posible evolución sin intervención..." {...field}/></FormControl></FormItem>)} />
                    <FormField control={methods.control} name="pronosticoConTerapia" render={({ field }) => (<FormItem><FormLabel>b) Pronóstico Con Psicoterapia</FormLabel><FormDescription>Recursos positivos y escenarios ideales y mínimos esperados.</FormDescription><FormControl><Textarea placeholder="Describa la posible evolución con intervención..." {...field}/></FormControl></FormItem>)} />
                </AccordionContent>
              </AccordionItem>

               <AccordionItem value="item-9">
                <AccordionTrigger className="text-lg font-semibold">
                  9. Asistente de Diagnóstico (DSM-5 / CIE-10) y Análisis Semiótico
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-2">
                    <FormDescription>Utilice el asistente de IA para generar hipótesis basadas en TODA la información recopilada en el formulario.</FormDescription>
                    <DiagnosisTool />
                    <FormField control={methods.control} name="analisisSemiotico" render={({ field }) => (<FormItem><FormLabel>Análisis Semiótico (Observación Conductual)</FormLabel><FormDescription>Aspecto, arreglo personal, comportamiento, emociones, lenguaje, postura, empatía.</FormDescription><FormControl><Textarea placeholder="Registre sus observaciones..." {...field}/></FormControl></FormItem>)} />
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-10">
                <AccordionTrigger className="text-lg font-semibold">
                  10. Generación de Propósitos
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-2">
                    <FormField control={methods.control} name="propositos" render={({ field }) => (<FormItem><FormLabel>De 2 a 6 propósitos concretos y realizables.</FormLabel><FormControl><Textarea placeholder="Ej: 1. Aprender a poner límites con su familia. 2. Realizar actividad física 3 veces por semana..." {...field}/></FormControl></FormItem>)} />
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-11">
                <AccordionTrigger className="text-lg font-semibold">
                  11. Plan de Tratamiento y Consentimiento
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-2">
                     <FormField control={methods.control} name="planTratamiento" render={({ field }) => (<FormItem><FormLabel>Plan de intervención propuesto</FormLabel><FormControl><Textarea placeholder="Ej: Terapia Cognitivo-Conductual, Terapia Sistémica..." {...field}/></FormControl></FormItem>)} />
                    <InformedConsentTool patient={patient} />
                </AccordionContent>
              </AccordionItem>
            </Accordion>
            
            <div className="mt-8 flex justify-end">
                <Button type="submit" size="lg">Guardar Entrevista Inicial</Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </FormProvider>
  );
}
