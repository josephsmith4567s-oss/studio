'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-patient-history.ts';
import '@/ai/flows/suggest-diagnosis.ts';
import '@/ai/flows/generate-consent.ts';
import '@/ai/flows/generate-psicograma.ts';
import '@/ai/flows/generate-psychological-report.ts';
