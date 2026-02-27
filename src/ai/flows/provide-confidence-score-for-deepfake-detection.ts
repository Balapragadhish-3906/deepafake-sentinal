'use server';
/**
 * @fileOverview Determines if a given media file is a deepfake and provides a confidence score.
 *
 * - provideConfidenceScoreForDeepfakeDetection - A function that takes media data and returns a deepfake detection result with a confidence score.
 * - DeepfakeDetectionInput - The input type for the provideConfidenceScoreForDeepfakeDetection function.
 * - DeepfakeDetectionOutput - The return type for the provideConfidenceScoreForDeepfakeDetection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DeepfakeDetectionInputSchema = z.object({
  mediaDataUri: z
    .string()
    .describe(
      "A media file (image, video, or audio) as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  mediaType: z.enum(['image', 'video', 'audio']).describe('The type of the media file.'),
});
export type DeepfakeDetectionInput = z.infer<typeof DeepfakeDetectionInputSchema>;

const DeepfakeDetectionOutputSchema = z.object({
  isDeepfake: z.boolean().describe('Whether the media is likely a deepfake.'),
  confidence: z.number().describe('The confidence score (0-1) of the deepfake detection.'),
});
export type DeepfakeDetectionOutput = z.infer<typeof DeepfakeDetectionOutputSchema>;

export async function provideConfidenceScoreForDeepfakeDetection(
  input: DeepfakeDetectionInput
): Promise<DeepfakeDetectionOutput> {
  return provideConfidenceScoreForDeepfakeDetectionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'deepfakeDetectionPrompt',
  input: {schema: DeepfakeDetectionInputSchema},
  output: {schema: DeepfakeDetectionOutputSchema},
  prompt: `You are an AI expert in detecting deepfakes in media files.
  Analyze the provided media and determine if it is a deepfake.
  Return a confidence score between 0 and 1, where 1 means you are absolutely certain it is a deepfake, and 0 means you are certain it is not a deepfake.
  Make sure the isDeepfake boolean corresponds to your confidence score (above 0.5 should be true, otherwise false).

  Media Type: {{{mediaType}}}
  Media Data: {{media url=mediaDataUri}}
  `,
});

const provideConfidenceScoreForDeepfakeDetectionFlow = ai.defineFlow(
  {
    name: 'provideConfidenceScoreForDeepfakeDetectionFlow',
    inputSchema: DeepfakeDetectionInputSchema,
    outputSchema: DeepfakeDetectionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
