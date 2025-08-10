import fs from 'fs';
import path from 'path';

export const uploadFile = (file, uploadPath) => {
  const filePath = path.join(uploadPath, file.name);
  return new Promise((resolve, reject) => {
    file.mv(filePath, (err) => {
      if (err) reject(err);
      else resolve(filePath);
    });
  });
};

export const deleteFile = (filePath) => {
  return new Promise((resolve, reject) => {
    fs.unlink(filePath, (err) => {
      if (err) reject(err);
      else resolve();
    });
  });
};
