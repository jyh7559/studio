'use server';
/**
 * @fileOverview Summarizes key insights about a company using available datasets.
 *
 * - summarizeCompanyInsights - A function that handles the company insights summarization process.
 * - SummarizeCompanyInsightsInput - The input type for the summarizeCompanyInsights function.
 * - SummarizeCompanyInsightsOutput - The return type for the summarizeCompanyInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeCompanyInsightsInputSchema = z.object({
  companyName: z.string().describe('The name of the company to summarize.'),
});
export type SummarizeCompanyInsightsInput = z.infer<typeof SummarizeCompanyInsightsInputSchema>;

const SummarizeCompanyInsightsOutputSchema = z.object({
  summary: z.string().describe('A summary of key insights about the company.'),
});
export type SummarizeCompanyInsightsOutput = z.infer<typeof SummarizeCompanyInsightsOutputSchema>;

export async function summarizeCompanyInsights(input: SummarizeCompanyInsightsInput): Promise<SummarizeCompanyInsightsOutput> {
  return summarizeCompanyInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeCompanyInsightsPrompt',
  input: {schema: SummarizeCompanyInsightsInputSchema},
  output: {schema: SummarizeCompanyInsightsOutputSchema},
  prompt: `You are an AI assistant helping investment associates quickly understand key insights about companies.

  Summarize key insights about {{companyName}} based on available datasets.
  The output should be a concise summary of the company, suitable for investment evaluation purposes.`,
});

const summarizeCompanyInsightsFlow = ai.defineFlow(
  {
    name: 'summarizeCompanyInsightsFlow',
    inputSchema: SummarizeCompanyInsightsInputSchema,
    outputSchema: SummarizeCompanyInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
