'use server';
/**
 * @fileOverview A Genkit flow for verifying sustainable farming task completions.
 *
 * - verifyTaskCompletion - A function that handles the task completion verification process.
 * - VerifyTaskCompletionInput - The input type for the verifyTaskCompletion function.
 * - VerifyTaskCompletionOutput - The return type for the verifyTaskCompletion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const VerifyTaskCompletionInputSchema = z.object({
  description: z
    .string()
    .describe('A detailed description of the completed sustainable farming task.'),
  photoDataUri: z
    .string()
    .describe(
      "A photo providing evidence of the completed task, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type VerifyTaskCompletionInput = z.infer<
  typeof VerifyTaskCompletionInputSchema
>;

const VerifyTaskCompletionOutputSchema = z.object({
  isVerified: z
    .boolean()
    .describe(
      'True if the task completion report is likely truthful based on the evidence, false otherwise.'
    ),
  reason: z
    .string()
    .describe(
      "A detailed explanation of the verification decision, including observations from the photo and description."
    ),
});
export type VerifyTaskCompletionOutput = z.infer<
  typeof VerifyTaskCompletionOutputSchema
>;

export async function verifyTaskCompletion(
  input: VerifyTaskCompletionInput
): Promise<VerifyTaskCompletionOutput> {
  return verifyTaskCompletionFlow(input);
}

const verifyTaskCompletionPrompt = ai.definePrompt({
  name: 'verifyTaskCompletionPrompt',
  input: {schema: VerifyTaskCompletionInputSchema},
  output: {schema: VerifyTaskCompletionOutputSchema},
  prompt: `You are an expert in sustainable farming practices and a meticulous verifier of task completion reports.

Analyze the provided description and photographic evidence to determine the likely truthfulness of the user's report regarding a sustainable farming task.

Provide a clear 'isVerified' status and a detailed 'reason' for your decision, explaining what you observed in the photo and description.

Description: {{{description}}}
Photo: {{media url=photoDataUri}}`,
});

const verifyTaskCompletionFlow = ai.defineFlow(
  {
    name: 'verifyTaskCompletionFlow',
    inputSchema: VerifyTaskCompletionInputSchema,
    outputSchema: VerifyTaskCompletionOutputSchema,
  },
  async (input) => {
    const {output} = await verifyTaskCompletionPrompt(input);
    if (!output) {
      throw new Error('Failed to get output from the prompt.');
    }
    return output;
  }
);
