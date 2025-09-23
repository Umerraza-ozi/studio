'use server';
/**
 * @fileOverview AI-Guided Booth Discovery Flow.
 *
 * This file defines a Genkit flow that leverages AI to analyze user profiles,
 * calendar data, and the company directory to suggest relevant booths to users.
 *
 * @exports {
 *   aiGuidedBoothDiscovery,
 *   AIGuidedBoothDiscoveryInput,
 *   AIGuidedBoothDiscoveryOutput,
 * }
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIGuidedBoothDiscoveryInputSchema = z.object({
  userProfile: z
    .string()
    .describe('The user profile data, including interests and preferences.'),
  calendarData: z
    .string()
    .describe('The user calendar data, including scheduled meetings and events.'),
  companyDirectory: z
    .string()
    .describe('The company directory data, including company descriptions and booth locations.'),
});
export type AIGuidedBoothDiscoveryInput = z.infer<
  typeof AIGuidedBoothDiscoveryInputSchema
>;

const AIGuidedBoothDiscoveryOutputSchema = z.object({
  suggestedBooths: z
    .array(z.string())
    .describe('A list of suggested booth IDs based on the analysis.'),
});
export type AIGuidedBoothDiscoveryOutput = z.infer<
  typeof AIGuidedBoothDiscoveryOutputSchema
>;

export async function aiGuidedBoothDiscovery(
  input: AIGuidedBoothDiscoveryInput
): Promise<AIGuidedBoothDiscoveryOutput> {
  return aiGuidedBoothDiscoveryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiGuidedBoothDiscoveryPrompt',
  input: {schema: AIGuidedBoothDiscoveryInputSchema},
  output: {schema: AIGuidedBoothDiscoveryOutputSchema},
  prompt: `You are an AI assistant designed to help users discover relevant booths at a virtual expo.

  Analyze the user's profile, calendar data, and the company directory to suggest the most relevant booths for them to visit.

  Consider the user's interests, scheduled meetings, and the company descriptions to determine booth relevance.

  Return a list of suggested booth IDs.

  User Profile:
  {{userProfile}}

  Calendar Data:
  {{calendarData}}

  Company Directory:
  {{companyDirectory}}`,
});

const aiGuidedBoothDiscoveryFlow = ai.defineFlow(
  {
    name: 'aiGuidedBoothDiscoveryFlow',
    inputSchema: AIGuidedBoothDiscoveryInputSchema,
    outputSchema: AIGuidedBoothDiscoveryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
