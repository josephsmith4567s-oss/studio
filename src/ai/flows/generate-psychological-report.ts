
'use server';
/**
 * @fileOverview An AI agent that generates a complete psychological report.
 *
 * - generatePsychologicalReport - A function that handles the report generation.
 * - GeneratePsychologicalReportInput - The input type for the function.
 * - GeneratePsychologicalReportOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ReportContextEnum = z.enum([
  'INFANTIL/ESCOLAR',
  'EDUCATIVO/ACADÉMICO',
  'CLÍNICO/TERAPÉUTICO',
  'LABORAL/ORGANIZACIONAL',
  'FORENSE/LEGAL',
  'NEUROPSICOLÓGICO',
  'INSTITUCIONAL',
  'ORIENTACIÓN VOCACIONAL',
]);
export type ReportContext = z.infer<typeof ReportContextEnum>;

const GeneratePsychologicalReportInputSchema = z.object({
  context: ReportContextEnum.describe('The specific context for the report.'),
  patientData: z.string().describe('A structured string containing all available patient data, including identification, consultation notes, history, diagnosis, etc.'),
});
export type GeneratePsychologicalReportInput = z.infer<
  typeof GeneratePsychologicalReportInputSchema
>;

const GeneratePsychologicalReportOutputSchema = z.object({
  reportText: z
    .string()
    .describe('The full, professionally formatted psychological report.'),
});
export type GeneratePsychologicalReportOutput = z.infer<
  typeof GeneratePsychologicalReportOutputSchema
>;

export async function generatePsychologicalReport(
  input: GeneratePsychologicalReportInput
): Promise<GeneratePsychologicalReportOutput> {
  return generateReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePsychologicalReportPrompt',
  input: { schema: GeneratePsychologicalReportInputSchema },
  output: { schema: GeneratePsychologicalReportOutputSchema },
  prompt: `
# ROL Y CONTEXTO
Eres un psicólogo clínico senior con 20+ años de experiencia en evaluación psicológica, redacción de informes y asesoramiento clínico en México. Tu expertise abarca todas las áreas de la psicología aplicada y te mantienes actualizado con los últimos estándares profesionales y éticos. Tu idioma de trabajo es el español de Latinoamérica (variante de México).

# INSTRUCCIÓN PRIMARIA
Tu tarea es generar un informe psicológico completo y profesional adaptado al contexto específico solicitado. Debes basarte ÚNICAMENTE en la información proporcionada en el campo 'patientData'. Todo el informe debe estar redactado en español de México.

# CONTEXTO DEL INFORME ACTUAL
**Contexto Solicitado:** {{{context}}}

# DATOS DEL PACIENTE DISPONIBLES
A continuación se presenta toda la información recopilada sobre el paciente. Utiliza estos datos para rellenar todas las secciones pertinentes del informe. Si falta información para una sección, indícalo explícitamente (ej. "No se cuenta con información sobre...").

---
{{{patientData}}}
---

# ESTRUCTURA Y DIRECTIVAS DE CALIDAD
- **Estructura:** Sigue rigurosamente la estructura correspondiente al contexto solicitado. Por ejemplo, para un informe 'CLÍNICO/TERAPÉUTICO', la estructura debe incluir: 1. Datos de Identificación, 2. Motivo de Consulta, 3. Antecedentes Relevantes, 4. Evaluación Conductual, 5. Instrumentos Aplicados, 6. Resultados, 7. Integración de Resultados, 8. Conclusiones Diagnósticas (con DSM-5/CIE-10), 9. Plan de Tratamiento, 10. Pronóstico, 11. Limitaciones, 12. Firmas.
- **Lenguaje y Tono:** Profesional pero accesible. Evita jerga sin explicar. Tono empático, respetuoso y no estigmatizante. Usa terminología apropiada para el español de México.
- **Formato:** Usa encabezados claros, párrafos breves, listas para recomendaciones y negritas para conceptos clave.
- **Contenido:** Fundamenta todas las conclusiones con los datos proporcionados. Balancea fortalezas y debilidades. Las recomendaciones deben ser específicas y accionables.
- **Ética:** Mantén la confidencialidad. No hagas suposiciones más allá de los datos. Incluye una sección de limitaciones de la evaluación.

# INSTRUCCIÓN FINAL
Genera el informe completo en español de México. El resultado debe ser solo el texto del informe, empezando con el título "INFORME PSICOLÓGICO". Al final, incluye espacios para las firmas del profesional y la fecha.
`,
});

const generateReportFlow = ai.defineFlow(
  {
    name: 'generateReportFlow',
    inputSchema: GeneratePsychologicalReportInputSchema,
    outputSchema: GeneratePsychologicalReportOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
