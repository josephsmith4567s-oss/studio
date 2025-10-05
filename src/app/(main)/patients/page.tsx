'use client';

import Image from 'next/image';
import Link from 'next/link';
import { MoreHorizontal, PlusCircle, Users } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { collection, query, where } from 'firebase/firestore';
import { useMemo, useState } from 'react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useAuth, db } from '@/firebase';
import { useCollection } from 'react-firebase-hooks/firestore';
import { patientConverter } from '@/lib/data';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { AddPatientForm } from './add-patient-form';
import { Skeleton } from '@/components/ui/skeleton';

export default function PatientsPage() {
  const { user } = useAuth();
  const [dialogOpen, setDialogOpen] = useState(false);

  const patientsQuery = useMemo(() => {
    if (!user) return undefined;
    return query(
      collection(db, 'patients').withConverter(patientConverter),
      where('psychologistId', '==', user.uid)
    );
  }, [user]);

  const [patientsSnapshot, loading, error] = useCollection(patientsQuery);
  const patients = patientsSnapshot?.docs.map((doc) => doc.data());

  const renderEmptyState = () => (
    <TableRow>
      <TableCell colSpan={5} className="h-96 text-center">
        <div className="flex flex-col items-center gap-4">
            <Users className="h-16 w-16 text-muted-foreground" />
            <h3 className="text-xl font-semibold">Aún no tienes pacientes</h3>
            <p className="text-muted-foreground">Empieza por añadir tu primer paciente para gestionar sus registros.</p>
            <DialogTrigger asChild>
              <Button size="lg" className="mt-4 gap-1">
                <PlusCircle className="h-5 w-5" />
                Añadir Primer Paciente
              </Button>
            </DialogTrigger>
        </div>
      </TableCell>
    </TableRow>
  );

  return (
     <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Pacientes</CardTitle>
              <CardDescription>
                Administre sus pacientes y vea sus registros de salud.
              </CardDescription>
            </div>
              <DialogTrigger asChild>
                <Button size="sm" className="gap-1">
                  <PlusCircle className="h-4 w-4" />
                  Añadir Paciente
                </Button>
              </DialogTrigger>
          </div>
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
                <TableHead className="hidden md:table-cell">
                  Última Visita
                </TableHead>
                <TableHead>
                  <span className="sr-only">Acciones</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading && (
                <>
                  {[...Array(3)].map((_, i) => (
                    <TableRow key={i}>
                      <TableCell className="hidden sm:table-cell">
                        <Skeleton className="aspect-square rounded-full h-16 w-16" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-5 w-28" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-5 w-32" />
                      </TableCell>
                      <TableCell className="hidden md:table-cell">
                        <Skeleton className="h-5 w-24" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-8 w-8" />
                      </TableCell>
                    </TableRow>
                  ))}
                </>
              )}
              {!loading && patients && patients.length > 0
                ? patients.map((patient) => (
                    <TableRow key={patient.id} className="transition-colors hover:bg-muted/50">
                      <TableCell className="hidden sm:table-cell">
                        <Image
                          alt="Avatar del paciente"
                          className="aspect-square rounded-full object-cover"
                          height="64"
                          src={patient.avatar}
                          width="64"
                          data-ai-hint="person portrait"
                        />
                      </TableCell>
                      <TableCell className="font-medium">{patient.name}</TableCell>
                      <TableCell>{patient.email}</TableCell>
                      <TableCell className="hidden md:table-cell">
                        {format(patient.lastVisit, 'd MMMM, yyyy', {
                          locale: es,
                        })}
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              aria-haspopup="true"
                              size="icon"
                              variant="ghost"
                            >
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">Abrir menú</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                            <DropdownMenuItem asChild>
                              <Link href={`/patients/${patient.id}`}>
                                Ver Detalles
                              </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem>Editar</DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600 focus:text-red-600 focus:bg-red-50">Eliminar</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                : !loading && renderEmptyState()}
              {error && (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="h-24 text-center text-red-500"
                  >
                    Error al cargar los pacientes: {error.message}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
        {!loading && (patients?.length ?? 0) > 0 && (
          <CardFooter>
            <div className="text-xs text-muted-foreground">
              Mostrando <strong>{patients?.length || 0}</strong> de{' '}
              <strong>{patients?.length || 0}</strong> pacientes
            </div>
          </CardFooter>
        )}
      </Card>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Añadir Nuevo Paciente</DialogTitle>
          <DialogDescription>
            Complete el formulario para registrar un nuevo paciente.
          </DialogDescription>
        </DialogHeader>
        <AddPatientForm onSuccess={() => setDialogOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
