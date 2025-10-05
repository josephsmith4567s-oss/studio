'use server';
/**
 * @fileOverview An AI agent that suggests diagnostic hypotheses based on clinical notes.
 *
 * - suggestDiagnosis - A function that suggests diagnoses based on notes.
 * - SuggestDiagnosisInput - The input type for the suggestDiagnosis function.
 * - SuggestDiagnosisOutput - The return type for the suggestDiagnosis function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SuggestDiagnosisInputSchema = z.object({
  notes: z.string().describe('Clinical notes from a patient consultation.'),
});
export type SuggestDiagnosisInput = z.infer<typeof SuggestDiagnosisInputSchema>;

const DiagnosisHypothesisSchema = z.object({
  disorderName: z
    .string()
    .describe('The name of the suspected psychological disorder.'),
  dsm5Code: z.string().describe('The corresponding code from the DSM-5.'),
  cie10Code: z.string().describe('The corresponding code from the CIE-10 (ICD-10).'),
  reasoning: z
    .string()
    .describe(
      'A brief clinical reasoning explaining why this diagnosis is being suggested, based on the notes provided.'
    ),
  criteriaMet: z
    .string()
    .describe(
      'A summary of the specific criteria from the notes that align with the DSM-5 criteria for this disorder.'
    ),
});
export type DiagnosisHypothesis = z.infer<typeof DiagnosisHypothesisSchema>;

const SuggestDiagnosisOutputSchema = z.object({
  hypotheses: z
    .array(DiagnosisHypothesisSchema)
    .describe(
      'An array of potential diagnostic hypotheses. Should be empty if no clear hypothesis can be formed.'
    ),
});
export type SuggestDiagnosisOutput = z.infer<typeof SuggestDiagnosisOutputSchema>;

export async function suggestDiagnosis(
  input: SuggestDiagnosisInput
): Promise<SuggestDiagnosisOutput> {
  return suggestDiagnosisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestDiagnosisPrompt',
  input: { schema: SuggestDiagnosisInputSchema },
  output: { schema: SuggestDiagnosisOutputSchema },
  prompt: `You are an expert clinical psychologist assistant specializing in differential diagnosis based on the DSM-5 and CIE-10 criteria.
Your analysis and output must be in Latin American Spanish (Mexico variant).
Analyze the following clinical notes from a patient session. Based on the information provided, generate between one and three potential diagnostic hypotheses.

For each hypothesis, you must provide:
1.  The name of the disorder (in Spanish).
2.  The corresponding DSM-5 code.
3.  The corresponding CIE-10 code.
4.  A concise clinical reasoning for your suggestion (in Spanish), linking symptoms from the notes to the diagnosis.
5.  A summary of the specific DSM-5 criteria that appear to be met according to the notes (in Spanish).

Structure your response as a JSON object containing a list of hypotheses. If the information is insufficient to form a clear hypothesis, return an empty list.

Clinical Notes:
---
{{{notes}}}
---
`,
});

const suggestDiagnosisFlow = ai.defineFlow(
  {
    name: 'suggestDiagnosisFlow',
    inputSchema: SuggestDiagnosisInputSchema,
    outputSchema: SuggestDiagnosisOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
