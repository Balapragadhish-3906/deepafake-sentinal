'use server';
/**
 * @fileOverview Stores scan results for the user's history.
 *
 * - storeScanResultsForHistory - A function that stores the scan results.
 * - StoreScanResultsForHistoryInput - The input type for the storeScanResultsForHistory function.
 * - StoreScanResultsForHistoryOutput - The return type for the storeScanResultsForHistory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {Firestore} from 'firebase-admin/firestore';
import {getFirestore} from 'firebase-admin/firestore';
import {initializeApp, getApps} from 'firebase-admin/app';

const StoreScanResultsForHistoryInputSchema = z.object({
  userId: z.string().describe('The ID of the user performing the scan.'),
  result: z.string().describe('The result of the scan (Likely Real or Likely Deepfake).'),
  confidence: z.number().describe('The confidence score of the scan result (0-100).'),
  mediaType: z.string().describe('The type of media scanned (image, video, audio).'),
  scanDate: z.string().describe('The date and time of the scan.'),
  mediaUrl: z.string().describe('The URL of the media scanned in Firebase Storage.'),
});

export type StoreScanResultsForHistoryInput = z.infer<typeof StoreScanResultsForHistoryInputSchema>;

const StoreScanResultsForHistoryOutputSchema = z.object({
  success: z.boolean().describe('Indicates if the scan result was successfully stored.'),
  message: z.string().describe('A message indicating the status of the operation.'),
});

export type StoreScanResultsForHistoryOutput = z.infer<typeof StoreScanResultsForHistoryOutputSchema>;

export async function storeScanResultsForHistory(
  input: StoreScanResultsForHistoryInput
): Promise<StoreScanResultsForHistoryOutput> {
  return storeScanResultsForHistoryFlow(input);
}

const storeScanResultsForHistoryFlow = ai.defineFlow(
  {
    name: 'storeScanResultsForHistoryFlow',
    inputSchema: StoreScanResultsForHistoryInputSchema,
    outputSchema: StoreScanResultsForHistoryOutputSchema,
  },
  async input => {
    try {
      if (getApps().length === 0) {
        initializeApp();
      }
      const db: Firestore = getFirestore();
      const scansCollection = db.collection('scans');

      await scansCollection.add({
        userId: input.userId,
        result: input.result,
        confidence: input.confidence,
        mediaType: input.mediaType,
        scanDate: input.scanDate,
        mediaUrl: input.mediaUrl,
      });

      return {
        success: true,
        message: 'Scan result successfully stored in history.',
      };
    } catch (error: any) {
      console.error('Error storing scan result:', error);
      return {
        success: false,
        message: `Failed to store scan result: ${error.message}`,
      };
    }
  }
);
