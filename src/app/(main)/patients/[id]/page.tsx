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
import { notFound } from 'next/navigation';
import { CalendarIcon, Mail, Phone, Home } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { SummarizeHistory } from './summarize-history';
import { useDocument } from 'react-firebase-hooks/firestore';
import { doc } from 'firebase/firestore';
import { db } from '@/firebase';
import { patientConverter } from '@/lib/data';
import PatientDetailLoading from './loading';

export default function PatientDetailPage({ params }: { params: { id: string } }) {

  const patientRef = doc(db, 'patients', params.id).withConverter(patientConverter);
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

  return (
    <div className="grid gap-4 md:gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2 grid auto-rows-max items-start gap-4 md:gap-8">
        <Tabs defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">Resumen</TabsTrigger>
            <TabsTrigger value="appointments">Citas</TabsTrigger>
            <TabsTrigger value="notes">Notas</TabsTrigger>
            <TabsTrigger value="files">Archivos</TabsTrigger>
          </TabsList>
          <TabsContent value="overview">
            <Card>
              <CardHeader>
                <CardTitle>Resumen con IA</CardTitle>
                <CardDescription>
                  Genere un resumen conciso del historial médico del paciente usando IA.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <SummarizeHistory history={patient.medicalHistory} />
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="appointments">
             <Card>
                <CardHeader>
                    <CardTitle>Historial de Citas</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Fecha</TableHead>
                                <TableHead>Tipo</TableHead>
                                <TableHead>Estado</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            <TableRow>
                                <TableCell>{format(new Date(), 'PPP', { locale: es })}</TableCell>
                                <TableCell>Telemedicina</TableCell>
                                <TableCell><Badge>Completada</Badge></TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>{format(new Date('2023-10-15'), 'PPP', { locale: es })}</TableCell>
                                <TableCell>Revisión de Rutina</TableCell>
                                <TableCell><Badge>Completada</Badge></TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </CardContent>
             </Card>
          </TabsContent>
        </Tabs>
      </div>
      <div>
        <Card>
          <CardHeader className="flex flex-row items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={patient.avatar} alt={patient.name} data-ai-hint="person portrait" />
              <AvatarFallback>{patient.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="font-headline text-2xl">{patient.name}</CardTitle>
              <CardDescription>
                {patient.age} años, {patient.gender === 'Female' ? 'Femenino' : 'Masculino'}
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{patient.email}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{patient.phone}</span>
            </div>
             <div className="flex items-center gap-2">
              <Home className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{patient.address}</span>
            </div>
          </CardContent>
        </Card>
         <Card className="mt-4">
            <CardHeader>
                <CardTitle>Próxima Cita</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex items-center gap-4">
                    <CalendarIcon className="h-8 w-8 text-muted-foreground" />
                    <div>
                        <p className="font-semibold">{format(new Date(), "EEEE, d 'de' MMMM", { locale: es })}</p>
                        <p className="text-sm text-muted-foreground">10:00 AM - Telemedicina</p>
                    </div>
                </div>
                 <Button className="mt-4 w-full">Unirse a Videollamada</Button>
            </CardContent>
         </Card>
      </div>
    </div>
  );
}
