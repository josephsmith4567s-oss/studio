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
    // Default values aligned with the new structure
    defaultValues: {
      estadoCivil: '',
      escolaridadOcupacion: '',
      personaResponsable: '',
      motivoConsulta: '',
      historiaProblemaActual: '',
      antecedentesMedicos: '',
      antecedentesPsicologicos: '',
      desarrolloEvolutivo: '',
      habitos: '',
      antecedentesFamiliares: '',
      dinamicaFamiliar: '',
      historiaSaludMentalFamiliar: '',
      historiaAcademicaLaboral: '',
      areaSocialEmocional: '',
      aparienciaConducta: '',
      animoAfecto: '',
      pensamiento: '',
      orientacionMemoria: '',
      pruebasAplicadas: '',
      diagnosticoClinico: '',
      formulacionClinica: '',
      planTratamiento: '',
      objetivosTerapeuticos: '',
      consentimientoInformado: null,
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
                      Historia clínica estructurada para la evaluación integral del paciente.
                    </CardDescription>
                </div>
            </div>
          </CardHeader>
          <CardContent>
            <Accordion type="multiple" className="w-full" defaultValue={['item-1', 'item-2', 'item-3']}>
              
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-lg font-semibold">
                  1. Datos de identificación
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
                  2. Motivo de consulta
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-2">
                    <FormField control={methods.control} name="motivoConsulta" render={({ field }) => (<FormItem><FormLabel>Descripción breve del problema según el paciente o remitente.</FormLabel><FormControl><Textarea placeholder="Registre la respuesta del paciente aquí..." {...field}/></FormControl></FormItem>)} />
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger className="text-lg font-semibold">
                  3. Historia del problema actual
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-2">
                    <FormField control={methods.control} name="historiaProblemaActual" render={({ field }) => (<FormItem><FormLabel>Inicio, duración, evolución, factores agravantes/mejoría, tratamientos previos.</FormLabel><FormControl><Textarea placeholder="Detalle la cronología y el contexto del problema..." {...field}/></FormControl></FormItem>)} />
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4">
                <AccordionTrigger className="text-lg font-semibold">
                  4. Antecedentes personales
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-2">
                  <FormField control={methods.control} name="antecedentesMedicos" render={({ field }) => (<FormItem><FormLabel>Médicos y neurológicos (enfermedades, accidentes, medicación)</FormLabel><FormControl><Textarea placeholder="Registre aquí..." {...field}/></FormControl></FormItem>)} />
                  <FormField control={methods.control} name="antecedentesPsicologicos" render={({ field }) => (<FormItem><FormLabel>Psicológicos / psiquiátricos previos</FormLabel><FormControl><Textarea placeholder="Registre aquí..." {...field}/></FormControl></FormItem>)} />
                  <FormField control={methods.control} name="desarrolloEvolutivo" render={({ field }) => (<FormItem><FormLabel>Desarrollo evolutivo (embarazo, parto, hitos del desarrollo)</FormLabel><FormControl><Textarea placeholder="Relevante en niños/adolescentes, pero también puede ser útil en adultos..." {...field}/></FormControl></FormItem>)} />
                  <FormField control={methods.control} name="habitos" render={({ field }) => (<FormItem><FormLabel>Hábitos (sueño, alimentación, consumo de sustancias)</FormLabel><FormControl><Textarea placeholder="Registre aquí..." {...field}/></FormControl></FormItem>)} />
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5">
                <AccordionTrigger className="text-lg font-semibold">
                  5. Antecedentes familiares
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-2">
                    <FormField control={methods.control} name="antecedentesFamiliares" render={({ field }) => (<FormItem><FormLabel>Estructura familiar (genograma opcional)</FormLabel><FormControl><Textarea placeholder="Describa quiénes componen la familia nuclear y extensa..." {...field}/></FormControl></FormItem>)} />
                    <FormField control={methods.control} name="dinamicaFamiliar" render={({ field }) => (<FormItem><FormLabel>Dinámica y roles</FormLabel><FormControl><Textarea placeholder="¿Cómo es la relación entre los miembros? ¿Hay conflictos?" {...field}/></FormControl></FormItem>)} />
                    <FormField control={methods.control} name="historiaSaludMentalFamiliar" render={({ field }) => (<FormItem><FormLabel>Historia de salud mental o enfermedades hereditarias</FormLabel><FormControl><Textarea placeholder="Registre aquí..." {...field}/></FormControl></FormItem>)} />
                </AccordionContent>
              </AccordionItem>

               <AccordionItem value="item-6">
                <AccordionTrigger className="text-lg font-semibold">
                  6. Historia académica y/o laboral
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-2">
                    <FormField control={methods.control} name="historiaAcademicaLaboral" render={({ field }) => (<FormItem><FormLabel>Rendimiento, relaciones, logros o conflictos.</FormLabel><FormControl><Textarea placeholder="Describa la trayectoria y satisfacción en estas áreas..." {...field}/></FormControl></FormItem>)} />
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-7">
                <AccordionTrigger className="text-lg font-semibold">
                  7. Área social y emocional
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-2">
                    <FormField control={methods.control} name="areaSocialEmocional" render={({ field }) => (<FormItem><FormLabel>Relaciones interpersonales, actividades recreativas, red de apoyo.</FormLabel><FormControl><Textarea placeholder="¿Cómo son sus relaciones con amigos, pareja? ¿Tiene hobbies? ¿En quién se apoya?" {...field}/></FormControl></FormItem>)} />
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-8">
                <AccordionTrigger className="text-lg font-semibold">
                  8. Evaluación del estado mental (Mental Status Exam)
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-2">
                    <FormField control={methods.control} name="aparienciaConducta" render={({ field }) => (<FormItem><FormLabel>Apariencia, conducta, lenguaje</FormLabel><FormControl><Textarea placeholder="Observe y describa..." {...field}/></FormControl></FormItem>)} />
                    <FormField control={methods.control} name="animoAfecto" render={({ field }) => (<FormItem><FormLabel>Estado de ánimo y afecto</FormLabel><FormControl><Textarea placeholder="¿Cómo refiere sentirse? ¿Cómo se observa su expresión emocional?" {...field}/></FormControl></FormItem>)} />
                    <FormField control={methods.control} name="pensamiento" render={({ field }) => (<FormItem><FormLabel>Pensamiento (contenido y forma)</FormLabel><FormControl><Textarea placeholder="¿Ideas delirantes, obsesivas? ¿Curso del pensamiento coherente?" {...field}/></FormControl></FormItem>)} />
                    <FormField control={methods.control} name="orientacionMemoria" render={({ field }) => (<FormItem><FormLabel>Orientación, memoria, juicio e insight</FormLabel><FormControl><Textarea placeholder="Orientación en tiempo, espacio y persona. Memoria a corto/largo plazo. Capacidad de juicio y conciencia de enfermedad." {...field}/></FormControl></FormItem>)} />
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-9">
                <AccordionTrigger className="text-lg font-semibold">
                  9. Pruebas psicológicas aplicadas
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-2">
                    <FormField control={methods.control} name="pruebasAplicadas" render={({ field }) => (<FormItem><FormLabel>Nombre de pruebas y resultados relevantes (si corresponde).</FormLabel><FormControl><Textarea placeholder="Ej: BDI-II: 25 (Depresión moderada)..." {...field}/></FormControl></FormItem>)} />
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-10">
                <AccordionTrigger className="text-lg font-semibold">
                  10. Diagnóstico y Asistente de IA
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-2">
                    <FormDescription>Utilice el asistente de IA para generar hipótesis o registre su diagnóstico manualmente.</FormDescription>
                    <DiagnosisTool />
                    <FormField control={methods.control} name="diagnosticoClinico" render={({ field }) => (<FormItem><FormLabel>Diagnóstico clínico (DSM-5 / CIE-11)</FormLabel><FormControl><Textarea placeholder="Registre el diagnóstico final..." {...field}/></FormControl></FormItem>)} />
                    <FormField control={methods.control} name="formulacionClinica" render={({ field }) => (<FormItem><FormLabel>Formulación clínica (hipótesis integradora)</FormLabel><FormControl><Textarea placeholder="Una narrativa que explique el problema del paciente integrando todos los datos..." {...field}/></FormControl></FormItem>)} />
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-11">
                <AccordionTrigger className="text-lg font-semibold">
                  11. Plan de tratamiento / recomendaciones
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-2">
                    <FormField control={methods.control} name="planTratamiento" render={({ field }) => (<FormItem><FormLabel>Tipo de intervención propuesta</FormLabel><FormControl><Textarea placeholder="Ej: Terapia Cognitivo-Conductual, Terapia Sistémica..." {...field}/></FormControl></FormItem>)} />
                    <FormField control={methods.control} name="objetivosTerapeuticos" render={({ field }) => (<FormItem><FormLabel>Objetivos terapéuticos</FormLabel><FormControl><Textarea placeholder="Defina los objetivos a corto y largo plazo..." {...field}/></FormControl></FormItem>)} />
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-12">
                <AccordionTrigger className="text-lg font-semibold">
                  12. Consentimiento informado
                </AccordionTrigger>
                <AccordionContent className="space-y-4 pt-2">
                    <FormField
                        control={methods.control}
                        name="consentimientoInformado"
                        render={({field}) => (
                            <FormItem>
                                <FormLabel>Autorización del paciente o tutor legal</FormLabel>
                                <FormControl>
                                    <Input type="file" onChange={(e) => field.onChange(e.target.files)}/>
                                </FormControl>
                                <FormDescription>Adjunte el documento de consentimiento informado firmado.</FormDescription>
                            </FormItem>
                        )}
                    />
                </AccordionContent>
              </AccordionItem>
            </Accordion>
            
            <div className="mt-8 flex justify-end">
                <Button type="submit" size="lg">Guardar Consulta</Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </FormProvider>
  );
}
