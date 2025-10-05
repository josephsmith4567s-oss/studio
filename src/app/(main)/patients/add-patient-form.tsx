'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { addDoc, collection, doc, setDoc } from 'firebase/firestore';
import { db, useAuth } from '@/firebase';
import { patientConverter, type Patient } from '@/lib/data';
import { useEffect, useState } from 'react';

const formSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres.'),
  email: z.string().email('Por favor, ingrese un email válido.'),
  phone: z.string().min(8, 'El teléfono debe tener al menos 8 dígitos.'),
  address: z.string().min(5, 'La dirección debe tener al menos 5 caracteres.'),
  age: z.coerce.number().min(1, 'La edad debe ser mayor a 0.'),
  gender: z.enum(['Male', 'Female']),
  medicalHistory: z.string().min(10, 'El historial debe tener al menos 10 caracteres.'),
});

interface AddPatientFormProps {
  onSuccess?: () => void;
  patient?: Patient | null;
}

export function AddPatientForm({ onSuccess, patient }: AddPatientFormProps) {
  const { toast } = useToast();
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      address: '',
      age: undefined,
      gender: 'Male',
      medicalHistory: '',
    },
  });

  useEffect(() => {
    if (patient) {
      form.reset(patient);
    } else {
        form.reset({
            name: '',
            email: '',
            phone: '',
            address: '',
            age: undefined,
            gender: 'Male',
            medicalHistory: '',
        });
    }
  }, [patient, form]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!user) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Debes iniciar sesión para gestionar pacientes.',
      });
      return;
    }
    
    setIsSubmitting(true);

    try {
      if (patient) {
        // Update existing patient
        const patientRef = doc(db, 'patients', patient.id).withConverter(patientConverter);
        await setDoc(patientRef, { ...patient, ...values }, { merge: true });
        toast({
          title: 'Paciente Actualizado',
          description: `${values.name} ha sido actualizado exitosamente.`,
        });
      } else {
        // Add new patient
        const patientsCollection = collection(db, 'patients').withConverter(patientConverter);
        await addDoc(patientsCollection, {
          ...values,
          psychologistId: user.uid,
          lastVisit: new Date(),
          avatar: `https://picsum.photos/seed/${Math.random()}/200`,
        });
        toast({
          title: 'Paciente Añadido',
          description: `${values.name} ha sido registrado exitosamente.`,
        });
      }
      
      form.reset();
      onSuccess?.();
    } catch (error) {
      console.error('Error saving patient: ', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'No se pudo guardar el paciente. Por favor, inténtelo de nuevo.',
      });
    } finally {
        setIsSubmitting(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nombre Completo</FormLabel>
              <FormControl>
                <Input placeholder="John Doe" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-2 gap-4">
            <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                    <Input placeholder="john.doe@example.com" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Teléfono</FormLabel>
                <FormControl>
                    <Input placeholder="+1 234 567 890" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>
        <FormField
          control={form.control}
          name="address"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Dirección</FormLabel>
              <FormControl>
                <Input placeholder="123 Main St, Anytown, USA" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="age"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Edad</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="30" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="gender"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Género</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  value={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccione un género" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="Male">Masculino</SelectItem>
                    <SelectItem value="Female">Femenino</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="medicalHistory"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Historial Médico (Motivo de consulta)</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Describa brevemente el motivo de la consulta o el historial relevante."
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Guardando...' : (patient ? 'Guardar Cambios' : 'Guardar Paciente')}
        </Button>
      </form>
    </Form>
  );
}
