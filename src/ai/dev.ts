import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-uploaded-media-for-deepfake.ts';
import '@/ai/flows/provide-confidence-score-for-deepfake-detection.ts';
import '@/ai/flows/store-scan-results-for-history.ts';