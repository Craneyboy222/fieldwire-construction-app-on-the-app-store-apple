import AWS from 'aws-sdk';
import { logger } from '../utils/logger';

const s3 = new AWS.S3();

class FileService {
    async uploadFile(file: Express.Multer.File) {
        try {
            const params = {
                Bucket: process.env.S3_BUCKET_NAME!,
                Key: file.originalname,
                Body: file.buffer,
            };
            const data = await s3.upload(params).promise();
            return data.Location;
        } catch (error) {
            logger.error('Error uploading file', error);
            throw error;
        }
    }
}

export const fileService = new FileService();