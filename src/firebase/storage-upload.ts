import { ref, uploadBytesResumable, getDownloadURL, type StorageError } from 'firebase/storage';
import { storage } from '@/lib/firebase';

export interface UploadResult {
  downloadURL: string;
  fullPath: string;
  size: number;
  contentType?: string;
}

/**
 * Uploads a media file to Firebase Storage with progress tracking and robust error handling.
 */
export async function uploadMediaFile({
  file,
  uid,
  mediaType,
  onProgress
}: {
  file: File;
  uid: string;
  mediaType: 'image' | 'video' | 'audio';
  onProgress?: (progress: number) => void;
}): Promise<UploadResult> {
  const timestamp = Date.now();
  const safeFileName = file.name.replace(/[^a-z0-9.]/gi, '_').toLowerCase();
  const path = `uploads/${uid}/${mediaType}/${timestamp}_${safeFileName}`;
  const storageRef = ref(storage, path);

  const uploadTask = uploadBytesResumable(storageRef, file);

  return new Promise((resolve, reject) => {
    uploadTask.on(
      'state_changed',
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        if (onProgress) onProgress(progress);
      },
      (error: StorageError) => {
        console.error(`[Storage Upload Error] Path: ${path}, Bucket: ${storage.app.options.storageBucket}`, error);
        reject(error);
      },
      async () => {
        try {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          resolve({
            downloadURL,
            fullPath: uploadTask.snapshot.ref.fullPath,
            size: uploadTask.snapshot.totalBytes,
            contentType: uploadTask.snapshot.metadata?.contentType || file.type,
          });
        } catch (err) {
          reject(err);
        }
      }
    );
  });
}
