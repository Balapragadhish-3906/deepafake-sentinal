'use server';

/**
 * @fileOverview Analyzes uploaded media (image, video, or audio) to determine if it's a deepfake.
 *
 * - analyzeUploadedMedia - A function that handles the media analysis process.
 * - AnalyzeUploadedMediaInput - The input type for the analyzeUploadedMedia function.
 * - AnalyzeUploadedMediaOutput - The return type for the analyzeUploadedMedia function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeUploadedMediaInputSchema = z.object({
  mediaDataUri: z
    .string()
    .describe(
      "A media file (image, video, or audio) as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  mediaType: z.enum(['image', 'video', 'audio']).describe('The type of the uploaded media.'),
});
export type AnalyzeUploadedMediaInput = z.infer<typeof AnalyzeUploadedMediaInputSchema>;

const AnalyzeUploadedMediaOutputSchema = z.object({
  isDeepfake: z.boolean().describe('Whether the media is likely a deepfake.'),
  confidence: z.number().describe('The confidence percentage of the deepfake detection.'),
});
export type AnalyzeUploadedMediaOutput = z.infer<typeof AnalyzeUploadedMediaOutputSchema>;

export async function analyzeUploadedMedia(input: AnalyzeUploadedMediaInput): Promise<AnalyzeUploadedMediaOutput> {
  return analyzeUploadedMediaFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeUploadedMediaPrompt',
  input: {schema: AnalyzeUploadedMediaInputSchema},
  output: {schema: AnalyzeUploadedMediaOutputSchema},
  prompt: `You are an AI expert in detecting deepfakes in media files.

You will analyze the provided media file to determine if it is a deepfake.

Analyze the following media and determine if it is a deepfake. Provide a confidence percentage for your determination.

Media Type: {{{mediaType}}}
Media: {{media url=mediaDataUri}}

Based on your analysis, determine if the media is a deepfake and provide a confidence percentage.
`,
});

const analyzeUploadedMediaFlow = ai.defineFlow(
  {
    name: 'analyzeUploadedMediaFlow',
    inputSchema: AnalyzeUploadedMediaInputSchema,
    outputSchema: AnalyzeUploadedMediaOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
