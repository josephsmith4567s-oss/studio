'use client';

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
import { patients } from '@/lib/data';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function ConsultationPage() {
  const router = useRouter();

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
            {patients.length > 0 ? (
              patients.map((patient) => (
                <TableRow
                  key={patient.id}
                  className="cursor-pointer"
                  onClick={() => handlePatientSelect(patient.id)}
                >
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
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={3} className="h-24 text-center">
                  No hay pacientes aún. Primero debe dar de alta a sus pacientes.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
