export const BACKUP_CONFIG = {
  frequency: 'daily',
  time: '02:00',
  retentionPeriod: 30, // days
  storageLocation: 's3://enterprise-app-backups',
  encryption: {
    enabled: true,
    algorithm: 'AES-256'
  }
};