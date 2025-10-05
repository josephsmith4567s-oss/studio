'use client';

import { useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  Users,
  PlusCircle,
  ClipboardEdit,
  ArrowRight,
} from 'lucide-react';
import { useCollection } from 'react-firebase-hooks/firestore';
import { collection, query, where, limit, orderBy } from 'firebase/firestore';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { db, useAuth } from '@/firebase';
import { patientConverter, Patient } from '@/lib/data';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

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
    if(!user) return undefined;
    return query(
        collection(db, 'patients').withConverter(patientConverter),
        where('psychologistId', '==', user.uid),
        orderBy('lastVisit', 'desc'),
        limit(5)
    );
  }, [user]);

  const [patientsSnapshot, loading, error] = useCollection(patientsQuery);
  const [recentPatientsSnapshot, recentLoading, recentError] = useCollection(recentPatientsQuery);
  
  useEffect(() => {
    if (recentError) {
      console.error("FIREBASE ERROR:", recentError);
    }
  }, [recentError]);

  const totalPatients = patientsSnapshot?.size || 0;
  const recentPatients = recentPatientsSnapshot?.docs.map(doc => doc.data());

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Bienvenido de nuevo, {user?.displayName || 'Psicólogo'}
        </h1>
        <p className="text-muted-foreground">
          Aquí tienes un resumen de tu actividad reciente.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-1">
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

        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>Acciones Rápidas</CardTitle>
                <CardDescription>Accede rápidamente a las funciones más importantes.</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Button asChild variant="outline" size="lg" className="h-auto py-4 justify-start">
                    <Link href="/patients">
                        <PlusCircle className="mr-4 h-6 w-6"/>
                        <div>
                            <p className="font-semibold">Añadir Paciente</p>
                            <p className="font-normal text-sm text-muted-foreground">Registra un nuevo paciente.</p>
                        </div>
                    </Link>
                </Button>
                 <Button asChild variant="outline" size="lg" className="h-auto py-4 justify-start">
                    <Link href="/consultation">
                        <ClipboardEdit className="mr-4 h-6 w-6"/>
                        <div>
                            <p className="font-semibold">Iniciar Consulta</p>
                            <p className="font-normal text-sm text-muted-foreground">Comienza una nueva sesión.</p>
                        </div>
                    </Link>
                </Button>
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
            {recentLoading && [...Array(3)].map((_, i) => (
                <div key={i} className="flex items-center gap-4">
                    <Skeleton className="h-10 w-10 rounded-full" />
                    <div className="flex-1 space-y-1">
                        <Skeleton className="h-4 w-1/4" />
                        <Skeleton className="h-3 w-1/3" />
                    </div>
                </div>
            ))}
            {!recentLoading && recentPatients && recentPatients.length > 0 ? (
              recentPatients.map((patient: Patient) => (
                <div key={patient.id} className="flex items-center gap-4">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={patient.avatar} alt={patient.name} data-ai-hint="person portrait" />
                    <AvatarFallback>{patient.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-medium">{patient.name}</p>
                    <p className="text-sm text-muted-foreground">{patient.email}</p>
                  </div>
                  <Button asChild variant="ghost" size="sm">
                    <Link href={`/patients/${patient.id}`}>Ver</Link>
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
                    Error al cargar pacientes recientes. Revisa la consola para crear el índice de Firestore.
                </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
