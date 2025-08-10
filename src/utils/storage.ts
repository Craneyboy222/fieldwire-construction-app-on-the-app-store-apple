import AWS from 'aws-sdk';
import { Logger } from './logger';

const s3 = new AWS.S3();

export function uploadFile(bucketName: string, key: string, body: Buffer | Uint8Array | Blob | string): Promise<AWS.S3.ManagedUpload.SendData> {
  const params = {
    Bucket: bucketName,
    Key: key,
    Body: body,
    ACL: 'private'
  };

  return s3.upload(params).promise().then((data) => {
    Logger.info(`File uploaded successfully: ${data.Location}`);
    return data;
  }).catch((error) => {
    Logger.error('File upload error:', error);
    throw error;
  });
}

export function deleteFile(bucketName: string, key: string): Promise<void> {
  const params = {
    Bucket: bucketName,
    Key: key
  };

  return s3.deleteObject(params).promise().then(() => {
    Logger.info(`File deleted successfully: ${key}`);
  }).catch((error) => {
    Logger.error('File deletion error:', error);
    throw error;
  });
}