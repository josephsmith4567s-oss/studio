import { addDays, subDays, subHours, subMinutes } from 'date-fns';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => PlaceHolderImages.find((img) => img.id === id)?.imageUrl || '';

export type Patient = {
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
