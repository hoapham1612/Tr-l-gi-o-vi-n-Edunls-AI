import fs from 'fs';
import path from 'path';
import { Storage } from '@google-cloud/storage';

const bucketName = process.env.GCS_BUCKET_NAME || process.env.GOOGLE_CLOUD_STORAGE_BUCKET || '';
let storageInstance: Storage | null = null;

if (bucketName) {
  try {
    const keyPath = process.env.GOOGLE_APPLICATION_CREDENTIALS;
    if (keyPath && fs.existsSync(keyPath)) {
      storageInstance = new Storage({ keyFilename: keyPath });
    } else {
      // Default Application Credentials (ADC) on Google Cloud Run
      storageInstance = new Storage();
    }
  } catch (err: any) {
    console.warn('⚠️ Lỗi khởi tạo Google Cloud Storage:', err.message);
  }
}

export function isGcsConfigured(): boolean {
  return Boolean(bucketName && storageInstance);
}

export function getGcsBucketName(): string {
  return bucketName;
}

export async function uploadFileToGcs(
  localFilePath: string,
  destinationFileName: string
): Promise<{ success: boolean; storageKey?: string; publicUrl?: string; error?: string }> {
  if (!isGcsConfigured() || !storageInstance) {
    return {
      success: false,
      error: 'Google Cloud Storage Bucket chưa được cấu hình. (Thiếu GCS_BUCKET_NAME hoặc quyền truy cập)',
    };
  }

  try {
    const bucket = storageInstance.bucket(bucketName);
    const destinationKey = `textbooks/${destinationFileName}`;

    await bucket.upload(localFilePath, {
      destination: destinationKey,
      resumable: true,
      metadata: {
        cacheControl: 'public, max-age=31536000',
      },
    });

    const publicUrl = `https://storage.googleapis.com/${bucketName}/${destinationKey}`;
    return {
      success: true,
      storageKey: destinationKey,
      publicUrl,
    };
  } catch (err: any) {
    console.error('Lỗi upload file lên GCS:', err);
    return {
      success: false,
      error: err.message || 'Lỗi kết nối Google Cloud Storage',
    };
  }
}

export async function downloadFileFromGcs(
  storageKey: string,
  localDestinationPath: string
): Promise<boolean> {
  if (!isGcsConfigured() || !storageInstance) return false;
  try {
    const bucket = storageInstance.bucket(bucketName);
    await bucket.file(storageKey).download({ destination: localDestinationPath });
    return fs.existsSync(localDestinationPath);
  } catch (err: any) {
    console.error('Lỗi tải file từ GCS:', err);
    return false;
  }
}
