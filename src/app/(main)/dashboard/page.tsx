'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import {
  Users,
  UserPlus,
  ClipboardEdit,
  ArrowRight,
  CalendarIcon,
} from 'lucide-react';
import { useCollection } from 'react-firebase-hooks/firestore';
import { collection, query, where, limit, orderBy } from 'firebase/firestore';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { db, useAuth } from '@/firebase';
import { patientConverter, Patient, appointments } from '@/lib/data';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Pie, PieChart, Cell } from 'recharts';
import { ChartConfig } from '@/components/ui/chart';

const chartConfig = {
  patients: {
    label: 'Pacientes',
  },
  male: {
    label: 'Masculino',
    color: 'hsl(var(--chart-1))',
  },
  female: {
    label: 'Femenino',
    color: 'hsl(var(--chart-2))',
  },
} satisfies ChartConfig;


export default function DashboardPage() {
  const { user } = useAuth();

  const patientsQuery = useMemo(() => {
    if (!user) return undefined;
    return query(
      collection(db, 'patients').withConverter(patientConverter),
      where('psychologistId', '==', user.uid)
    );
  }, [user]);

  const recentPatientsQuery = useMemo(() => {
    if (!user) return undefined;
    return query(
      collection(db, 'patients').withConverter(patientConverter),
      where('psychologistId', '==', user.uid),
      orderBy('lastVisit', 'desc'),
      limit(5)
    );
  }, [user]);

  const [patientsSnapshot, loading, error] = useCollection(patientsQuery);
  const [recentPatientsSnapshot, recentLoading, recentError] =
    useCollection(recentPatientsQuery);

  const patients = useMemo(() => 
    patientsSnapshot?.docs.map((doc) => doc.data()) || [],
    [patientsSnapshot]
  );
  
  const totalPatients = patients.length;
  const recentPatients = recentPatientsSnapshot?.docs.map((doc) => doc.data());

  const upcomingAppointment = useMemo(() => {
    const now = new Date();
    return appointments
      .filter(appt => appt.startTime > now && appt.status === 'Scheduled')
      .sort((a, b) => a.startTime.getTime() - b.startTime.getTime())[0];
  }, []);

  const genderData = useMemo(() => {
    const counts = patients.reduce(
      (acc, patient) => {
        if (patient.gender === 'Male') acc.male++;
        if (patient.gender === 'Female') acc.female++;
        return acc;
      },
      { male: 0, female: 0 }
    );
    return [
      { name: 'Masculino', value: counts.male, fill: 'hsl(var(--chart-1))' },
      { name: 'Femenino', value: counts.female, fill: 'hsl(var(--chart-2))' },
    ];
  }, [patients]);
  
  const monthlyData = useMemo(() => {
    const monthCounts: { [key: string]: number } = {};
    const monthOrder: string[] = [];
    const today = new Date();

    // Initialize the last 6 months
    for (let i = 5; i >= 0; i--) {
      const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
      const monthName = format(d, 'MMM', { locale: es });
      monthCounts[monthName] = 0;
      monthOrder.push(monthName);
    }

    patients.forEach(patient => {
        if (patient.lastVisit) {
            const monthName = format(patient.lastVisit, 'MMM', { locale: es });
            if (monthCounts.hasOwnProperty(monthName)) {
                monthCounts[monthName]++;
            }
        }
    });

    return monthOrder.map(month => ({ month, total: monthCounts[month] }));
  }, [patients]);


  return (
    <div className="flex flex-col gap-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Bienvenido de nuevo, {user?.displayName || 'Psicólogo'}
        </h1>
        <p className="text-muted-foreground">
          Aquí tienes un resumen de tu actividad y la de tus pacientes.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="lg:col-span-1 transform transition-transform duration-300 hover:scale-105 hover:shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Pacientes Totales
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {loading ? (
              <Skeleton className="h-8 w-1/3" />
            ) : (
              <div className="text-2xl font-bold">{totalPatients}</div>
            )}
            <p className="text-xs text-muted-foreground">
              Total de pacientes registrados
            </p>
          </CardContent>
        </Card>
        
         <Card className="lg:col-span-1 transform transition-transform duration-300 hover:scale-105 hover:shadow-lg">
            <CardHeader>
                <CardTitle>Próxima Cita</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
                {upcomingAppointment ? (
                    <>
                    <div className="flex items-center gap-2">
                        <CalendarIcon className="h-5 w-5 text-muted-foreground" />
                        <div>
                            <p className="text-sm font-semibold">{format(upcomingAppointment.startTime, "EEEE, d 'de' MMMM", { locale: es })}</p>
                            <p className="text-xs text-muted-foreground">{format(upcomingAppointment.startTime, "p", { locale: es })} - con {upcomingAppointment.patient.name} ({upcomingAppointment.type})</p>
                        </div>
                    </div>
                    <div className="flex gap-2 pt-2">
                        <Button size="sm" className="w-full">Unirse</Button>
                        <Button asChild size="sm" variant="outline" className="w-full">
                           <Link href="/schedule">Reprogramar</Link>
                        </Button>
                    </div>
                    </>
                ) : (
                    <div className="flex flex-col items-center justify-center text-center h-full">
                        <p className="text-sm text-muted-foreground">No tienes citas próximas.</p>
                        <Button asChild size="sm" variant="link" className="mt-1">
                           <Link href="/schedule">Agendar Cita</Link>
                        </Button>
                    </div>
                )}
            </CardContent>
         </Card>
        
        <Card className="lg:col-span-2 transform transition-transform duration-300 hover:scale-105 hover:shadow-lg">
          <CardHeader>
            <CardTitle>Acciones Rápidas</CardTitle>
            <CardDescription>
              Accede rápidamente a las funciones más importantes.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-auto py-4 justify-start transition-colors duration-200 hover:bg-primary/10"
            >
              <Link href="/patients">
                <UserPlus className="mr-4 h-6 w-6" />
                <div>
                  <p className="font-semibold">Añadir Paciente</p>
                  <p className="font-normal text-sm text-muted-foreground">
                    Registra un nuevo paciente.
                  </p>
                </div>
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-auto py-4 justify-start transition-colors duration-200 hover:bg-primary/10"
            >
              <Link href="/consultation">
                <ClipboardEdit className="mr-4 h-6 w-6" />
                <div>
                  <p className="font-semibold">Iniciar Consulta</p>
                  <p className="font-normal text-sm text-muted-foreground">
                    Comienza una nueva sesión.
                  </p>
                </div>
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

       <div className="grid gap-6 md:grid-cols-5">
        <Card className="md:col-span-3">
            <CardHeader>
                <CardTitle>Nuevos Pacientes (Últimos 6 Meses)</CardTitle>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="h-[250px] w-full">
                    <BarChart accessibilityLayer data={monthlyData}>
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="month"
                            tickLine={false}
                            tickMargin={10}
                            axisLine={false}
                        />
                        <YAxis allowDecimals={false} />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Bar dataKey="total" fill="hsl(var(--chart-1))" radius={4} />
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>
        <Card className="md:col-span-2">
            <CardHeader>
                <CardTitle>Distribución de Género</CardTitle>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="h-[250px] w-full">
                    <PieChart>
                         <ChartTooltip content={<ChartTooltipContent nameKey="name" />} />
                        <Pie data={genderData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                            {genderData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.fill} />
                            ))}
                        </Pie>
                    </PieChart>
                </ChartContainer>
            </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Pacientes Recientes</CardTitle>
            <CardDescription>
              Tus últimos 5 pacientes añadidos o visitados.
            </CardDescription>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link href="/patients">
              Ver Todos <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentLoading &&
              [...Array(3)].map((_, i) => (
                <div key={i} className="flex items-center gap-4">
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-1/4" />
                    <Skeleton className="h-3 w-1/3" />
                  </div>
                  <Skeleton className="h-8 w-16" />
                </div>
              ))}
            {!recentLoading && recentPatients && recentPatients.length > 0 ? (
              recentPatients.map((patient: Patient) => (
                <div
                  key={patient.id}
                  className="flex items-center gap-4 transition-colors duration-200 p-2 rounded-lg -m-2 hover:bg-accent"
                >
                  <Avatar className="h-10 w-10">
                    <AvatarImage
                      src={patient.avatar}
                      alt={patient.name}
                      data-ai-hint="person portrait"
                    />
                    <AvatarFallback>{patient.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-medium">{patient.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {patient.email}
                    </p>
                  </div>
                  <Button asChild variant="ghost" size="sm">
                    <Link href={`/patients/${patient.id}`}>Ver Perfil</Link>
                  </Button>
                </div>
              ))
            ) : !recentLoading && (
              <div className="text-center text-muted-foreground py-8">
                No hay pacientes recientes.
              </div>
            )}
            {recentError && (
              <div className="text-center text-red-500 py-8">
                Error al cargar pacientes recientes. Por favor, revisa la consola para crear el índice de Firestore.
                 <pre className="mt-2 text-xs text-left bg-slate-100 p-2 rounded">
                  {JSON.stringify(recentError, null, 2)}
                </pre>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
