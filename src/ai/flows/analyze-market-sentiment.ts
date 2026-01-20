'use server';

/**
 * @fileOverview A market sentiment analysis AI agent.
 *
 * - analyzeMarketSentiment - A function that handles the market sentiment analysis process.
 * - AnalyzeMarketSentimentInput - The input type for the analyzeMarketSentiment function.
 * - AnalyzeMarketSentimentOutput - The return type for the analyzeMarketSentiment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeMarketSentimentInputSchema = z.object({
  companyName: z.string().describe('The name of the company to analyze.'),
  newsArticle: z.string().describe('News article content about the company.'),
});
export type AnalyzeMarketSentimentInput = z.infer<typeof AnalyzeMarketSentimentInputSchema>;

const AnalyzeMarketSentimentOutputSchema = z.object({
  sentimentScore: z.number().describe('A numerical score representing the overall sentiment (e.g., -1 to 1).'),
  sentimentLabel: z.string().describe('A descriptive label for the sentiment (e.g., positive, negative, neutral).'),
  summary: z.string().describe('A brief summary of the factors contributing to the sentiment.'),
});
export type AnalyzeMarketSentimentOutput = z.infer<typeof AnalyzeMarketSentimentOutputSchema>;

export async function analyzeMarketSentiment(input: AnalyzeMarketSentimentInput): Promise<AnalyzeMarketSentimentOutput> {
  return analyzeMarketSentimentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeMarketSentimentPrompt',
  input: {schema: AnalyzeMarketSentimentInputSchema},
  output: {schema: AnalyzeMarketSentimentOutputSchema},
  prompt: `You are a market sentiment analysis expert.

  Analyze the following news article about {{companyName}} and provide a sentiment score, label, and summary.

  News Article:
  {{newsArticle}}

  Provide the sentiment score as a number between -1 (very negative) and 1 (very positive).
  Provide a sentiment label as one of the following: positive, negative, or neutral.
  Provide a summary of the factors contributing to the sentiment.
  Be concise.

  The output should be in JSON format with sentimentScore, sentimentLabel and summary fields.
  `,
});

const analyzeMarketSentimentFlow = ai.defineFlow(
  {
    name: 'analyzeMarketSentimentFlow',
    inputSchema: AnalyzeMarketSentimentInputSchema,
    outputSchema: AnalyzeMarketSentimentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
