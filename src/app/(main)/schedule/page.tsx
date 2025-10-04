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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

const appointmentsForDay = [
  {
    time: '10:00 AM',
    patient: 'Olivia Martin',
    avatar: 'https://picsum.photos/seed/patient1/40/40',
    type: 'Telehealth',
    status: 'Confirmed',
  },
  {
    time: '11:30 AM',
    patient: 'Jackson Lee',
    avatar: 'https://picsum.photos/seed/patient2/40/40',
    type: 'Follow-up',
    status: 'Confirmed',
  },
  {
    time: '01:00 PM',
    patient: 'Isabella Nguyen',
    avatar: 'https://picsum.photos/seed/patient3/40/40',
    type: 'Routine',
    status: 'Pending',
  },
];

export default function SchedulePage() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <div className="grid gap-4 md:gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
             <div className="flex items-center justify-between">
              <div>
                <CardTitle>Schedule</CardTitle>
                <CardDescription>
                  Manage your appointments.
                </CardDescription>
              </div>
              <Button size="sm" className="gap-1">
                <PlusCircle className="h-4 w-4" />
                New Appointment
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Card>
              <CardHeader>
                <CardTitle>
                  {date ? format(date, 'MMMM d, yyyy') : 'Select a date'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Time</TableHead>
                      <TableHead>Patient</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {appointmentsForDay.map((appt) => (
                      <TableRow key={appt.time}>
                        <TableCell>{appt.time}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={appt.avatar} alt={appt.patient} data-ai-hint="person portrait" />
                              <AvatarFallback>{appt.patient.charAt(0)}</AvatarFallback>
                            </Avatar>
                            {appt.patient}
                          </div>
                        </TableCell>
                        <TableCell>{appt.type}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              appt.status === 'Confirmed'
                                ? 'default'
                                : 'secondary'
                            }
                            className={appt.status === 'Confirmed' ? 'bg-green-500/20 text-green-700 border-green-500/20' : ''}
                          >
                            {appt.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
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
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
