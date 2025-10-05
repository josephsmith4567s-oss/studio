import { addDays, subDays, subHours, subMinutes } from 'date-fns';
import { PlaceHolderImages } from './placeholder-images';
import { DocumentData, QueryDocumentSnapshot } from 'firebase/firestore';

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
  toFirestore: (patient: Patient): DocumentData => {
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


export const patients: Patient[] = [];

export type Appointment = {
  id: string;
  patient: Pick<Patient, 'name' | 'avatar'>;
  startTime: Date;
  endTime: Date;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
  type: 'Routine' | 'Follow-up' | 'New Patient' | 'Telehealth';
};

export const appointments: Appointment[] = [];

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
    patient: Pick<Patient, 'name' | 'avatar'>;
    messages: Message[];
    lastMessage: string;
    lastMessageTime: string;
    unreadCount: number;
};

export const conversations: Conversation[] = [];
