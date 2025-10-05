'use client';

import { useMemo } from 'react';
import { useRouter } from 'next/navigation';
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
import { Skeleton } from '@/components/ui/skeleton';
import { useCollection } from 'react-firebase-hooks/firestore';
import { collection, query, where } from 'firebase/firestore';
import { db, useAuth } from '@/firebase';
import { patientConverter } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';


export default function ConsultationPage() {
  const router = useRouter();
  const { user } = useAuth();

  const patientsQuery = useMemo(() => {
    if (!user) return undefined;
    return query(
      collection(db, 'patients').withConverter(patientConverter),
      where('psychologistId', '==', user.uid)
    );
  }, [user]);

  const [patientsSnapshot, loading, error] = useCollection(patientsQuery);
  const patients = patientsSnapshot?.docs.map((doc) => doc.data());

  const handlePatientSelect = (patientId: string) => {
    router.push(`/consultation/${patientId}`);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Iniciar Consulta Psicológica</CardTitle>
        <CardDescription>
          Elija un paciente para iniciar una nueva consulta psicológica.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="hidden w-[100px] sm:table-cell">
                <span className="sr-only">Imagen</span>
              </TableHead>
              <TableHead>Nombre</TableHead>
              <TableHead>Email</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
             {loading && (
              <>
                <TableRow>
                  <TableCell className="hidden sm:table-cell">
                    <Skeleton className="aspect-square rounded-full h-12 w-12" />
                  </TableCell>
                  <TableCell><Skeleton className="h-5 w-28" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                </TableRow>
                 <TableRow>
                  <TableCell className="hidden sm:table-cell">
                    <Skeleton className="aspect-square rounded-full h-12 w-12" />
                  </TableCell>
                  <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-40" /></TableCell>
                </TableRow>
              </>
            )}
            {!loading && patients && patients.length > 0 ? (
              patients.map((patient) => (
                <TableRow
                  key={patient.id}
                  className="cursor-pointer"
                  onClick={() => handlePatientSelect(patient.id)}
                >
                  <TableCell className="hidden sm:table-cell">
                    <Avatar className="h-12 w-12">
                      <AvatarImage
                        alt="Avatar del paciente"
                        src={patient.avatar}
                        data-ai-hint="person portrait"
                      />
                       <AvatarFallback>{patient.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  </TableCell>
                  <TableCell className="font-medium">{patient.name}</TableCell>
                  <TableCell>{patient.email}</TableCell>
                </TableRow>
              ))
            ) : (
              !loading && (
              <TableRow>
                <TableCell colSpan={3} className="h-24 text-center">
                  No hay pacientes aún. Primero debe dar de alta a sus pacientes.
                </TableCell>
              </TableRow>
              )
            )}
            {error && (
                <TableRow>
                    <TableCell colSpan={3} className="h-24 text-center text-red-500">
                        Error al cargar los pacientes: {error.message}
                    </TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
