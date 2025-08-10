import { writeFileSync } from 'fs';
import { format } from 'date-fns';

export const logSecurityEvent = (event: string) => {
  const timestamp = format(new Date(), 'yyyy-MM-dd HH:mm:ss');
  const logMessage = `[${timestamp}] ${event}\n`;
  writeFileSync('audit.log', logMessage, { flag: 'a' });
};