'use server';

/**
 * @fileOverview AI-powered financial tool to suggest personalized saving or spending targets for students.
 *
 * - getPersonalizedSpendingAdvice - A function that generates personalized spending advice based on learning modules and transaction history.
 * - PersonalizedSpendingAdviceInput - The input type for the getPersonalizedSpendingAdvice function.
 * - PersonalizedSpendingAdviceOutput - The return type for the getPersonalizedSpendingAdvice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedSpendingAdviceInputSchema = z.object({
  completedModules: z
    .array(z.string())
    .describe('List of completed learning module names.'),
  transactionHistory: z.string().describe('JSON string of user transaction history.'),
  currentBalance: z.number().describe('The current VSD token balance of the user.'),
});
export type PersonalizedSpendingAdviceInput = z.infer<
  typeof PersonalizedSpendingAdviceInputSchema
>;

const PersonalizedSpendingAdviceOutputSchema = z.object({
  spendingAdvice: z.string().describe('Personalized advice on saving or spending.'),
  targetAmount: z
    .number()
    .optional()
    .describe('Recommended saving or spending target amount in VSD tokens.'),
  reasoning: z.string().describe('The reasoning behind the spending advice.'),
});
export type PersonalizedSpendingAdviceOutput = z.infer<
  typeof PersonalizedSpendingAdviceOutputSchema
>;

export async function getPersonalizedSpendingAdvice(
  input: PersonalizedSpendingAdviceInput
): Promise<PersonalizedSpendingAdviceOutput> {
  return personalizedSpendingAdviceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedSpendingAdvicePrompt',
  input: {schema: PersonalizedSpendingAdviceInputSchema},
  output: {schema: PersonalizedSpendingAdviceOutputSchema},
  prompt: `You are a financial advisor for students. Based on their completed
learning modules and transaction history, provide personalized advice on saving or
spending their VSD tokens.

Completed Learning Modules: {{completedModules}}
Transaction History: {{transactionHistory}}
Current Balance: {{currentBalance}}

Analyze the provided data and suggest personalized spending advice. Include a
recommended target amount for saving or spending, and provide clear reasoning for
your advice.

Ensure the output is well-formatted and easy for a student to understand. Do not make up information about the student, only generate financial advice for them.
`,
});

const personalizedSpendingAdviceFlow = ai.defineFlow(
  {
    name: 'personalizedSpendingAdviceFlow',
    inputSchema: PersonalizedSpendingAdviceInputSchema,
    outputSchema: PersonalizedSpendingAdviceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
