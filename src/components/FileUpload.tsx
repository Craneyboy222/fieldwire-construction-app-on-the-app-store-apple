import React, { useRef } from 'react';

interface FileUploadProps {
  onUpload: (files: FileList | null) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onUpload }) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onUpload(event.target.files);
  };

  return (
    <div>
      <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" aria-label="File upload input" />
      <button onClick={() => fileInputRef.current?.click()} className="bg-blue-500 text-white px-4 py-2 rounded" aria-label="Upload file button">
        Upload File
      </button>
    </div>
  );
};

export default FileUpload;
