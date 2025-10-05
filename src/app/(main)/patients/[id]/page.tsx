'use client';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { notFound, useParams } from 'next/navigation';
import { CalendarIcon, Mail, Phone, Home } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { SummarizeHistory } from './summarize-history';
import { useDocument } from 'react-firebase-hooks/firestore';
import { doc } from 'firebase/firestore';
import { db } from '@/firebase';
import { patientConverter, appointments } from '@/lib/data';
import PatientDetailLoading from './loading';
import Link from 'next/link';
import { PsychologicalReportTool } from './psychological-report-tool';

export default function PatientDetailPage() {
  const params = useParams();
  const patientId = params.id as string;

  const patientRef = doc(db, 'patients', patientId).withConverter(patientConverter);
  const [patientSnapshot, loading, error] = useDocument(patientRef);
  const patient = patientSnapshot?.data();

  if (loading) {
    return <PatientDetailLoading />;
  }

  if (error || !patient) {
    // Eventually, we can show a better error message.
    console.error(error);
    notFound();
  }
  
  const patientAppointments = appointments.filter(a => a.patient.id === patient.id);
  const upcomingAppointment = patientAppointments
      .filter(appt => appt.startTime > new Date() && appt.status === 'Scheduled')
      .sort((a, b) => a.startTime.getTime() - b.startTime.getTime())[0];


  return (
    <div className="grid gap-4 md:gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2 grid auto-rows-max items-start gap-4 md:gap-8">
        <Tabs defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">Resumen con IA</TabsTrigger>
            <TabsTrigger value="reports">Informes</TabsTrigger>
            <TabsTrigger value="appointments">Citas</TabsTrigger>
            <TabsTrigger value="notes">Notas de Consulta</TabsTrigger>
            <TabsTrigger value="files">Archivos</TabsTrigger>
          </TabsList>
          <TabsContent value="overview">
            <Card>
              <CardHeader>
                <CardTitle>Resumen del Historial del Paciente</CardTitle>
                <CardDescription>
                  Genere y edite un resumen conciso del historial médico del paciente usando IA.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <SummarizeHistory history={patient.medicalHistory} />
              </CardContent>
            </Card>
          </TabsContent>
           <TabsContent value="reports">
            <Card>
              <CardHeader>
                <CardTitle>Generador de Informes Psicológicos</CardTitle>
                <CardDescription>
                    Cree informes profesionales basados en la información del paciente.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <PsychologicalReportTool patient={patient} />
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="appointments">
             <Card>
                <CardHeader>
                    <CardTitle>Historial de Citas</CardTitle>
                     <CardDescription>
                        Un registro de todas las citas pasadas y futuras del paciente.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Fecha</TableHead>
                                <TableHead>Tipo</TableHead>
                                <TableHead>Estado</TableHead>
                                <TableHead><span className="sr-only">Acciones</span></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {patientAppointments.length > 0 ? patientAppointments.map(appt => (
                                <TableRow key={appt.id}>
                                    <TableCell className="font-medium">{format(appt.startTime, 'PPP p', { locale: es })}</TableCell>
                                    <TableCell>{appt.type}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className={
                                            appt.status === 'Completed' ? 'text-green-600 border-green-200 bg-green-50' : 
                                            appt.status === 'Cancelled' ? 'text-red-600 border-red-200 bg-red-50' : ''
                                        }>
                                            {appt.status === 'Completed' ? 'Completada' : appt.status === 'Scheduled' ? 'Programada' : 'Cancelada'}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        {appt.status === 'Completed' && <Button variant="outline" size="sm">Ver Notas</Button>}
                                    </TableCell>
                                </TableRow>
                            )) : (
                                <TableRow>
                                    <TableCell colSpan={4} className="h-24 text-center">No hay citas registradas.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
             </Card>
          </TabsContent>
        </Tabs>
      </div>
      <div>
        <Card className="overflow-hidden">
          <CardHeader className="flex flex-row items-start bg-muted/50 p-4">
            <Avatar className="h-20 w-20 border">
              <AvatarImage src={patient.avatar} alt={patient.name} data-ai-hint="person portrait" />
              <AvatarFallback>{patient.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="ml-4">
              <CardTitle className="font-bold text-xl mb-1">{patient.name}</CardTitle>
              <CardDescription className="text-sm">
                {patient.age} años, {patient.gender === 'Female' ? 'Femenino' : 'Masculino'}
              </CardDescription>
               <CardDescription className="text-sm">
                ID Paciente: {patient.id.substring(0, 8)}
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="p-4 grid gap-3">
             <div className="flex items-center gap-3 text-sm">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">{patient.email}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">{patient.phone}</span>
            </div>
             <div className="flex items-start gap-3 text-sm">
              <Home className="h-4 w-4 text-muted-foreground mt-0.5" />
              <span className="text-muted-foreground">{patient.address}</span>
            </div>
          </CardContent>
        </Card>
         <Card className="mt-4">
            <CardHeader>
                <CardTitle>Próxima Cita</CardTitle>
                 <CardDescription>Detalles de la siguiente sesión programada.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {upcomingAppointment ? (
                    <>
                    <div className="flex items-center gap-4">
                        <CalendarIcon className="h-8 w-8 text-muted-foreground" />
                        <div>
                            <p className="font-semibold">{format(upcomingAppointment.startTime, "EEEE, d 'de' MMMM", { locale: es })}</p>
                            <p className="text-sm text-muted-foreground">{format(upcomingAppointment.startTime, "p", { locale: es })} - {upcomingAppointment.type}</p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <Button className="w-full">Unirse a Videollamada</Button>
                        <Button asChild variant="outline" className="w-full">
                           <Link href="/schedule">Reprogramar</Link>
                        </Button>
                    </div>
                    </>
                ) : (
                    <div className="text-center py-4">
                        <p className="text-sm text-muted-foreground">No hay citas próximas para este paciente.</p>
                         <Button asChild size="sm" variant="link" className="mt-1">
                           <Link href="/schedule">Agendar Cita</Link>
                        </Button>
                    </div>
                )}
            </CardContent>
         </Card>
      </div>
    </div>
  );
}