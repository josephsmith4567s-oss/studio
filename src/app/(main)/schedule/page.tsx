'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
  TableHead,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { appointments } from '@/lib/data';

export default function SchedulePage() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  const appointmentsForDay = date ? appointments.filter(
    (appt) => format(appt.startTime, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
  ) : [];

  return (
    <div className="grid gap-4 md:gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
             <div className="flex items-center justify-between">
              <div>
                <CardTitle>Agenda</CardTitle>
                <CardDescription>
                  Administre sus citas.
                </CardDescription>
              </div>
              <Button size="sm" className="gap-1">
                <PlusCircle className="h-4 w-4" />
                Nueva Cita
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Card>
              <CardHeader>
                <CardTitle>
                  {date ? format(date, "EEEE, d 'de' MMMM", { locale: es }) : 'Seleccione una fecha'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Hora</TableHead>
                      <TableHead>Paciente</TableHead>
                      <TableHead>Tipo</TableHead>
                      <TableHead>Estado</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {appointmentsForDay.length > 0 ? appointmentsForDay.map((appt) => (
                      <TableRow key={appt.id}>
                        <TableCell>{format(appt.startTime, 'p')}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={appt.patient.avatar} alt={appt.patient.name} data-ai-hint="person portrait" />
                              <AvatarFallback>{appt.patient.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            {appt.patient.name}
                          </div>
                        </TableCell>
                        <TableCell>{appt.type}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              appt.status === 'Completed'
                                ? 'default'
                                : 'secondary'
                            }
                            className={appt.status === 'Completed' ? 'bg-green-500/20 text-green-700 border-green-500/20' : ''}
                          >
                            {appt.status === 'Completed' ? 'Completada' : appt.status === 'Scheduled' ? 'Programada' : 'Cancelada'}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    )) : (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center">No hay citas para este día.</TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </CardContent>
        </Card>
      </div>
      <div>
        <Card>
          <CardContent className="p-0">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="w-full"
              locale={es}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
