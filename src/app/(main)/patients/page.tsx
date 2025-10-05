'use client';

import Image from 'next/image';
import Link from 'next/link';
import { MoreHorizontal, PlusCircle, Users, Trash2, FileEdit } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { collection, query, where, deleteDoc, doc } from 'firebase/firestore';
import { useMemo, useState } from 'react';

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
  DropdownMenuSeparator,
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
import { patientConverter, type Patient } from '@/lib/data';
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
import { useToast } from '@/hooks/use-toast';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { useSearch } from '@/hooks/use-search';

export default function PatientsPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null);
  const [deletingPatient, setDeletingPatient] = useState<Patient | null>(null);
  const { searchTerm } = useSearch();

  const patientsQuery = useMemo(() => {
    if (!user) return undefined;
    return query(
      collection(db, 'patients').withConverter(patientConverter),
      where('psychologistId', '==', user.uid)
    );
  }, [user]);

  const [patientsSnapshot, loading, error] = useCollection(patientsQuery);
  const allPatients = useMemo(() => patientsSnapshot?.docs.map((doc) => doc.data()) || [], [patientsSnapshot]);

  const filteredPatients = useMemo(() => {
    if (!searchTerm) return allPatients;
    return allPatients.filter(patient => 
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [allPatients, searchTerm]);

  const handleEdit = (patient: Patient) => {
    setEditingPatient(patient);
    setDialogOpen(true);
  }

  const handleDelete = async () => {
    if (!deletingPatient) return;
    try {
      await deleteDoc(doc(db, 'patients', deletingPatient.id));
      toast({
        title: "Paciente eliminado",
        description: `${deletingPatient.name} ha sido eliminado correctamente.`
      });
      setDeletingPatient(null);
    } catch (e) {
      console.error(e);
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudo eliminar el paciente."
      });
    }
  }
  
  const closeDialog = () => {
      setDialogOpen(false);
      setEditingPatient(null);
  }

  const renderEmptyState = () => (
    <TableRow>
      <TableCell colSpan={5} className="h-96 text-center">
        <div className="flex flex-col items-center gap-4">
            <Users className="h-16 w-16 text-muted-foreground" />
            <h3 className="text-xl font-semibold">Aún no tienes pacientes</h3>
            <p className="text-muted-foreground">Empieza por añadir tu primer paciente para gestionar sus registros.</p>
            <Button size="lg" className="mt-4 gap-1" onClick={() => { setEditingPatient(null); setDialogOpen(true); }}>
              <PlusCircle className="h-5 w-5" />
              Añadir Primer Paciente
            </Button>
        </div>
      </TableCell>
    </TableRow>
  );
  
  const renderNoResultsState = () => (
     <TableRow>
      <TableCell colSpan={5} className="h-96 text-center">
        <div className="flex flex-col items-center gap-4">
            <h3 className="text-xl font-semibold">No se encontraron pacientes</h3>
            <p className="text-muted-foreground">Prueba con otro término de búsqueda.</p>
        </div>
      </TableCell>
    </TableRow>
  )

  return (
     <Dialog open={dialogOpen} onOpenChange={(isOpen) => {
        if (!isOpen) closeDialog();
        else setDialogOpen(true);
     }}>
        <AlertDialog open={!!deletingPatient} onOpenChange={(isOpen) => !isOpen && setDeletingPatient(null)}>
            <Card>
                <CardHeader>
                <div className="flex items-center justify-between">
                    <div>
                    <CardTitle>Pacientes</CardTitle>
                    <CardDescription>
                        Administre sus pacientes y vea sus registros de salud.
                    </CardDescription>
                    </div>
                    <Button size="sm" className="gap-1" onClick={() => { setEditingPatient(null); setDialogOpen(true); }}>
                        <PlusCircle className="h-4 w-4" />
                        Añadir Paciente
                    </Button>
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
                    {!loading && allPatients.length > 0 && filteredPatients.length > 0
                        ? filteredPatients.map((patient) => (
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
                                    <DropdownMenuItem onClick={() => handleEdit(patient)}>Editar</DropdownMenuItem>
                                    <DropdownMenuSeparator/>
                                    <DropdownMenuItem className="text-red-600 focus:text-red-600 focus:bg-red-50" onClick={() => setDeletingPatient(patient)}>Eliminar</DropdownMenuItem>
                                </DropdownMenuContent>
                                </DropdownMenu>
                            </TableCell>
                            </TableRow>
                        ))
                        : !loading && allPatients.length === 0 && renderEmptyState()
                    }
                    { !loading && allPatients.length > 0 && filteredPatients.length === 0 && renderNoResultsState()}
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
                {!loading && (filteredPatients?.length ?? 0) > 0 && (
                <CardFooter>
                    <div className="text-xs text-muted-foreground">
                    Mostrando <strong>{filteredPatients?.length || 0}</strong> de{' '}
                    <strong>{allPatients?.length || 0}</strong> pacientes
                    </div>
                </CardFooter>
                )}
            </Card>
            
            <DialogContent className="sm:max-w-xl">
                <DialogHeader>
                    <DialogTitle>{editingPatient ? 'Editar Paciente' : 'Añadir Nuevo Paciente'}</DialogTitle>
                    <DialogDescription>
                        {editingPatient ? 'Actualice la información del paciente.' : 'Complete el formulario para registrar un nuevo paciente.'}
                    </DialogDescription>
                </DialogHeader>
                <AddPatientForm patient={editingPatient} onSuccess={closeDialog} />
            </DialogContent>

             <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>¿Está seguro que desea eliminar a este paciente?</AlertDialogTitle>
                    <AlertDialogDescription>
                        Esta acción no se puede deshacer. Esto eliminará permanentemente al paciente <span className='font-semibold'>{deletingPatient?.name}</span> y todos sus datos asociados.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel onClick={() => setDeletingPatient(null)}>Cancelar</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Eliminar</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    </Dialog>
  );
}
