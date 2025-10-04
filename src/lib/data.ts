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

export const patients: Patient[] = [
  {
    id: '1',
    name: 'Olivia Martin',
    email: 'olivia.martin@email.com',
    avatar: findImage('patient-3'),
    lastVisit: subDays(new Date(), 3),
    gender: 'Female',
    age: 28,
    phone: '+1 (555) 123-4567',
    address: '123 Main St, Anytown, USA',
    medicalHistory: 'Patient has a history of seasonal allergies and mild asthma. No major surgeries. Currently taking antihistamines as needed. Reports occasional shortness of breath during high-pollen seasons. Family history includes hypertension on the paternal side. Non-smoker, consumes alcohol socially.'
  },
  {
    id: '2',
    name: 'Jackson Lee',
    email: 'jackson.lee@email.com',
    avatar: findImage('patient-2'),
    lastVisit: subDays(new Date(), 5),
    gender: 'Male',
    age: 45,
    phone: '+1 (555) 987-6543',
    address: '456 Oak Ave, Anytown, USA',
    medicalHistory: 'History of type 2 diabetes, managed with diet and metformin. Previous appendectomy in 2010. Patient is compliant with medication and lifestyle recommendations. Reports stable blood sugar levels. Regular check-ups are recommended.'
  },
  {
    id: '3',
    name: 'Isabella Nguyen',
    email: 'isabella.nguyen@email.com',
    avatar: findImage('patient-6'),
    lastVisit: subDays(new Date(), 10),
    gender: 'Female',
    age: 32,
    phone: '+1 (555) 234-5678',
    address: '789 Pine Rd, Anytown, USA',
    medicalHistory: 'Patient presents with chronic migraines. Has tried various treatments with limited success. Currently exploring alternative therapies. No other significant medical history. Family history is non-contributory. Works a high-stress job which may be a trigger.'
  },
  {
    id: '4',
    name: 'William Kim',
    email: 'will@email.com',
    avatar: findImage('patient-4'),
    lastVisit: subDays(new Date(), 15),
    gender: 'Male',
    age: 51,
    phone: '+1 (555) 345-6789',
    address: '321 Elm St, Anytown, USA',
    medicalHistory: 'Patient has hypertension, managed with lisinopril. History of a knee injury from a sports accident in his 20s, with occasional pain. Generally active and maintains a healthy diet. Reports good medication adherence.'
  },
  {
    id: '5',
    name: 'Sofia Davis',
    email: 'sofia.davis@email.com',
    avatar: findImage('patient-5'),
    lastVisit: subDays(new Date(), 20),
    gender: 'Female',
    age: 22,
    phone: '+1 (555) 456-7890',
    address: '654 Maple Ln, Anytown, USA',
    medicalHistory: 'Young adult patient with no significant past medical history. Presents for a routine annual check-up. All vaccinations are up to date. Reports a healthy and active lifestyle. No current complaints.'
  },
];

export type Appointment = {
  id: string;
  patient: Pick<Patient, 'name' | 'avatar'>;
  startTime: Date;
  endTime: Date;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
  type: 'Routine' | 'Follow-up' | 'New Patient' | 'Telehealth';
};

export const appointments: Appointment[] = [
  {
    id: '1',
    patient: { name: 'Olivia Martin', avatar: findImage('patient-3') },
    startTime: new Date(),
    endTime: addDays(new Date(), 1),
    status: 'Scheduled',
    type: 'Telehealth',
  },
  {
    id: '2',
    patient: { name: 'Jackson Lee', avatar: findImage('patient-2') },
    startTime: subHours(new Date(), 2),
    endTime: subHours(new Date(), 1),
    status: 'Completed',
    type: 'Follow-up',
  },
  {
    id: '3',
    patient: { name: 'Isabella Nguyen', avatar: findImage('patient-6') },
    startTime: addDays(new Date(), 1),
    endTime: addDays(new Date(), 1),
    status: 'Scheduled',
    type: 'Routine',
  },
];

export type Invoice = {
  id: string;
  patientName: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Overdue';
  date: Date;
};

export const invoices: Invoice[] = [
  { id: 'INV-001', patientName: 'Olivia Martin', amount: 150.0, status: 'Paid', date: subDays(new Date(), 5) },
  { id: 'INV-002', patientName: 'Jackson Lee', amount: 200.0, status: 'Pending', date: subDays(new Date(), 3) },
  { id: 'INV-003', patientName: 'Isabella Nguyen', amount: 75.0, status: 'Overdue', date: subDays(new Date(), 12) },
  { id: 'INV-004', patientName: 'William Kim', amount: 300.0, status: 'Paid', date: subDays(new Date(), 18) },
  { id: 'INV-005', patientName: 'Sofia Davis', amount: 120.0, status: 'Pending', date: subDays(new Date(), 1) },
];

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

export const conversations: Conversation[] = [
  {
    id: '1',
    patient: { name: 'Olivia Martin', avatar: findImage('patient-3') },
    messages: [
      { text: "Hi Dr. Smith, just wanted to confirm my appointment tomorrow.", timestamp: subHours(new Date(), 2), isSender: false },
      { text: "Hello Olivia, yes, it's confirmed. See you then!", timestamp: subHours(new Date(), 1), isSender: true },
    ],
    lastMessage: "Hello Olivia, yes, it's confirmed. See you then!",
    lastMessageTime: '1h ago',
    unreadCount: 0,
  },
  {
    id: '2',
    patient: { name: 'Jackson Lee', avatar: findImage('patient-2') },
    messages: [
      { text: "Should I continue with the same dosage?", timestamp: subDays(new Date(), 1), isSender: false },
    ],
    lastMessage: 'Should I continue with the same dosage?',
    lastMessageTime: '1d ago',
    unreadCount: 1,
  },
   {
    id: '3',
    patient: { name: 'Isabella Nguyen', avatar: findImage('patient-6') },
    messages: [
      { text: "The new medication is working great, thanks!", timestamp: subMinutes(new Date(), 10), isSender: false },
      { text: "That's wonderful to hear, Isabella!", timestamp: subMinutes(new Date(), 5), isSender: true },
    ],
    lastMessage: "That's wonderful to hear, Isabella!",
    lastMessageTime: '5m ago',
    unreadCount: 0,
  },
];
