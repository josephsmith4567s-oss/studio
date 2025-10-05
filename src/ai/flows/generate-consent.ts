'use server';
/**
 * @fileOverview An AI agent that generates an informed consent document for a psychology patient.
 *
 * - generateInformedConsent - Generates the consent form text.
 * - GenerateConsentInput - The input type for the function.
 * - GenerateConsentOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateConsentInputSchema = z.object({
  patientName: z.string().describe('The full name of the patient.'),
  psychologistName: z.string().describe('The full name of the psychologist.'),
  consultationDate: z.string().describe('The date of the consultation (e.g., "dd de MMMM de yyyy").'),
});
export type GenerateConsentInput = z.infer<typeof GenerateConsentInputSchema>;

const GenerateConsentOutputSchema = z.object({
  consentText: z
    .string()
    .describe('The full text of the informed consent document.'),
});
export type GenerateConsentOutput = z.infer<typeof GenerateConsentOutputSchema>;

export async function generateInformedConsent(
  input: GenerateConsentInput
): Promise<GenerateConsentOutput> {
  return generateConsentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateConsentPrompt',
  input: { schema: GenerateConsentInputSchema },
  output: { schema: GenerateConsentOutputSchema },
  prompt: `You are an expert legal assistant for clinical psychologists. Your task is to generate a comprehensive informed consent document in Latin American Spanish (Mexico variant).

The document should be professional, clear, and cover all necessary legal and ethical aspects for psychotherapy. Personalize the document with the following information:
- Patient's Name: {{{patientName}}}
- Psychologist's Name: {{{psychologistName}}}
- Date: {{{consultationDate}}}

The document must include at least the following sections:
1.  **Introducción y Naturaleza de la Terapia:** Explain the voluntary nature of the therapy and the collaborative approach.
2.  **Confidencialidad:** Clearly state the limits of confidentiality, including risk of harm to self or others, child abuse, and court orders.
3.  **Riesgos y Beneficios:** Describe potential benefits (e.g., improved well-being) and risks (e.g., experiencing uncomfortable feelings).
4.  **Estructura de las Sesiones:** Mention session duration, frequency, and cancellation policies (e.g., 24-hour notice).
5.  **Honorarios y Pago:** (Use a placeholder text, as we don't have this data). State that fees will be discussed and agreed upon separately.
6.  **Derechos del Paciente:** Include the right to ask questions, refuse treatment, and terminate therapy at any time.
7.  **Consentimiento para el Tratamiento:** A final declaration where the patient confirms they have read, understood, and agree to the terms.

Generate only the text of the document, starting with the title "Consentimiento Informado para Psicoterapia". At the end, include signature lines for the patient and the psychologist.
`,
});

const generateConsentFlow = ai.defineFlow(
  {
    name: 'generateConsentFlow',
    inputSchema: GenerateConsentInputSchema,
    outputSchema: GenerateConsentOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
