'use server';
/**
 * @fileOverview An AI agent that structures a narrative about a patient's living situation into a psicograma table.
 *
 * - generatePsicograma - A function that handles the psicograma generation process.
 * - GeneratePsicogramaInput - The input type for the function.
 * - GeneratePsicogramaOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GeneratePsicogramaInputSchema = z.object({
  narrative: z
    .string()
    .describe(
      'A free-text narrative describing the people the patient lives with.'
    ),
});
export type GeneratePsicogramaInput = z.infer<
  typeof GeneratePsicogramaInputSchema
>;

const GeneratePsicogramaOutputSchema = z.object({
  psicogramaText: z
    .string()
    .describe(
      'A markdown-formatted table representing the psicograma, with columns for Nombre, Parentesco, Edad, Ocupación, Escolaridad, Carácter, Sentimiento, and Relación.'
    ),
});
export type GeneratePsicogramaOutput = z.infer<
  typeof GeneratePsicogramaOutputSchema
>;

export async function generatePsicograma(
  input: GeneratePsicogramaInput
): Promise<GeneratePsicogramaOutput> {
  return generatePsicogramaFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePsicogramaPrompt',
  input: { schema: GeneratePsicogramaInputSchema },
  output: { schema: GeneratePsicogramaOutputSchema },
  prompt: `You are an expert psychologist assistant. Your task is to analyze a narrative text about a patient's living situation and structure it into a Markdown table format for a "Psicograma".

The table must have the following columns in this exact order: **Nombre, Parentesco, Edad, Ocupación, Escolaridad, Carácter, Sentimiento, Relación**.

Analyze the following narrative and extract the information for each person mentioned. Infer the data for each column based on the text. If a piece of information for a specific column is not mentioned, leave that cell blank.
All text in the output table must be in Latin American Spanish (Mexico variant).

The output should be ONLY the Markdown table text. Do not include any other text, titles, or explanations.

**Narrative:**
---
{{{narrative}}}
---

**Example Output Format:**
| Nombre | Parentesco | Edad | Ocupación | Escolaridad | Carácter | Sentimiento | Relación |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Ana García | Madre | 52 | Ama de casa | Preparatoria | Ansiosa, sobreprotectora | Preocupación | Distante |
| Luis Pérez | Hermano | 25 | Estudiante | Universidad | Apoyador, tranquilo | Cariño | Cercana |
`,
});

const generatePsicogramaFlow = ai.defineFlow(
  {
    name: 'generatePsicogramaFlow',
    inputSchema: GeneratePsicogramaInputSchema,
    outputSchema: GeneratePsicogramaOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
