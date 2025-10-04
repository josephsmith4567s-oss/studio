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
import { patients } from '@/lib/data';
import { notFound } from 'next/navigation';
import { CalendarIcon, User, Mail, Phone, Home } from 'lucide-react';
import { format } from 'date-fns';
import { SummarizeHistory } from './summarize-history';

export default function PatientDetailPage({ params }: { params: { id: string } }) {
  const patient = patients.find((p) => p.id === params.id);

  if (!patient) {
    notFound();
  }

  return (
    <div className="grid gap-4 md:gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2 grid auto-rows-max items-start gap-4 md:gap-8">
        <Tabs defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="appointments">Appointments</TabsTrigger>
            <TabsTrigger value="notes">Notes</TabsTrigger>
            <TabsTrigger value="files">Files</TabsTrigger>
          </TabsList>
          <TabsContent value="overview">
            <Card>
              <CardHeader>
                <CardTitle>AI-Powered Summary</CardTitle>
                <CardDescription>
                  Generate a concise summary of the patient's medical history using AI.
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
                    <CardTitle>Appointment History</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            <TableRow>
                                <TableCell>{format(new Date(), 'PPP')}</TableCell>
                                <TableCell>Telehealth</TableCell>
                                <TableCell><Badge>Completed</Badge></TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>{format(new Date('2023-10-15'), 'PPP')}</TableCell>
                                <TableCell>Routine Check-up</TableCell>
                                <TableCell><Badge>Completed</Badge></TableCell>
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
                {patient.age} years old, {patient.gender}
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
                <CardTitle>Upcoming Appointment</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex items-center gap-4">
                    <CalendarIcon className="h-8 w-8 text-muted-foreground" />
                    <div>
                        <p className="font-semibold">{format(new Date(), "EEEE, MMMM do")}</p>
                        <p className="text-sm text-muted-foreground">10:00 AM - Telehealth</p>
                    </div>
                </div>
                 <Button className="mt-4 w-full">Join Video Call</Button>
            </CardContent>
         </Card>
      </div>
    </div>
  );
}
