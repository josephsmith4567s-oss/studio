import { DocumentData, QueryDocumentSnapshot } from 'firebase/firestore';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => PlaceHolderImages.find((img) => img.id === id)?.imageUrl || '';

export interface Patient {
  id: string;
  name: string;
  email: string;
  avatar: string;
  lastVisit: Date;
  gender: 'Male' | 'Female';
  age: number;
  phone: string;
  address: string;
  medicalHistory: string;
  psychologistId?: string; // Foreign key to the psychologist
}

export const patientConverter = {
  toFirestore: (patient: Omit<Patient, 'id'>): DocumentData => {
    return {
      name: patient.name,
      email: patient.email,
      avatar: patient.avatar,
      lastVisit: patient.lastVisit,
      gender: patient.gender,
      age: patient.age,
      phone: patient.phone,
      address: patient.address,
      medicalHistory: patient.medicalHistory,
      psychologistId: patient.psychologistId,
    };
  },
  fromFirestore: (snapshot: QueryDocumentSnapshot, options: any): Patient => {
    const data = snapshot.data(options);
    return {
      id: snapshot.id,
      name: data.name,
      email: data.email,
      avatar: data.avatar,
      lastVisit: data.lastVisit.toDate(),
      gender: data.gender,
      age: data.age,
      phone: data.phone,
      address: data.address,
      medicalHistory: data.medicalHistory,
      psychologistId: data.psychologistId,
    };
  }
};


export const patients: Patient[] = [
  {
    id: '1',
    name: 'Ana Pérez',
    email: 'ana.perez@example.com',
    avatar: 'https://i.pravatar.cc/150?img=1',
    lastVisit: new Date('2024-05-10'),
    gender: 'Female',
    age: 28,
    phone: '+1 234 567 890',
    address: '123 Main St, Anytown, USA',
    medicalHistory: 'Ansiedad y estrés laboral.',
  },
  {
    id: '2',
    name: 'Carlos García',
    email: 'carlos.garcia@example.com',
    avatar: 'https://i.pravatar.cc/150?img=2',
    lastVisit: new Date('2024-05-12'),
    gender: 'Male',
    age: 45,
    phone: '+1 987 654 321',
    address: '456 Oak Ave, Anytown, USA',
    medicalHistory: 'Depresión leve.',
  },
];


export type Appointment = {
  id: string;
  patient: Pick<Patient, 'id' | 'name' | 'avatar'>;
  startTime: Date;
  endTime: Date;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
  type: 'Routine' | 'Follow-up' | 'New Patient' | 'Telehealth';
};

export const appointments: Appointment[] = [
    {
    id: 'appt-1',
    patient: patients[0],
    startTime: new Date(new Date().setHours(10, 0, 0, 0)),
    endTime: new Date(new Date().setHours(10, 50, 0, 0)),
    status: 'Scheduled',
    type: 'Telehealth',
  },
  {
    id: 'appt-2',
    patient: patients[1],
    startTime: new Date(new Date().setHours(11, 0, 0, 0)),
    endTime: new Date(new Date().setHours(11, 50, 0, 0)),
    status: 'Scheduled',
    type: 'Routine',
  },
   {
    id: 'appt-3',
    patient: patients[0],
    startTime: new Date(new Date(new Date().setDate(new Date().getDate() -1)).setHours(14, 0, 0, 0)),
    endTime: new Date(new Date(new Date().setDate(new Date().getDate() -1)).setHours(14, 50, 0, 0)),
    status: 'Completed',
    type: 'Follow-up',
  },
];


export type Invoice = {
  id: string;
  patientName: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Overdue';
  date: Date;
};

export const invoices: Invoice[] = [];

export type Message = {
    text: string;
    timestamp: Date;
    isSender: boolean;
};

export type Conversation = {
    id: string;
    patient: Pick<Patient, 'id' | 'name' | 'avatar'>;
    messages: Message[];
    lastMessage: string;
    lastMessageTime: string;
    unreadCount: number;
};

export const conversations: Conversation[] = [
    {
        id: 'convo-1',
        patient: patients[0],
        messages: [
            { text: 'Hola, ¿cómo has estado desde la última sesión?', timestamp: new Date(new Date().setDate(new Date().getDate() -1)), isSender: true },
            { text: 'Hola, Dr. He estado un poco mejor, gracias por preguntar.', timestamp: new Date(), isSender: false },
        ],
        lastMessage: 'Hola, Dr. He estado un poco mejor...',
        lastMessageTime: 'Ayer',
        unreadCount: 1,
    },
    {
        id: 'convo-2',
        patient: patients[1],
        messages: [
             { text: 'Solo para confirmar nuestra cita de mañana.', timestamp: new Date(new Date().setDate(new Date().getDate() -2)), isSender: true },
        ],
        lastMessage: 'Solo para confirmar nuestra cita...',
        lastMessageTime: 'Hace 2 días',
        unreadCount: 0,
    }
];
