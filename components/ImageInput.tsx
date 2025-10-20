import React, { useState, useRef, useCallback } from 'react';
import { CameraIcon, UploadIcon } from './icons';
import { ImageData } from '../types';

interface ImageInputProps {
  onImageSelected: (imageData: ImageData) => void;
}

const base64ToImageData = (dataUrl: string): ImageData => {
    const parts = dataUrl.split(',');
    const mimeType = parts[0].match(/:(.*?);/)?.[1] || 'image/jpeg';
    const base64 = parts[1];
    return { base64, mimeType };
}

export const ImageInput: React.FC<ImageInputProps> = ({ onImageSelected }) => {
  const [isCapturing, setIsCapturing] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setIsCapturing(true);
    } catch (err) {
      console.error("Error accessing camera:", err);
      alert("Could not access camera. Please check permissions.");
    }
  };

  const stopCamera = useCallback(() => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setIsCapturing(false);
  }, []);

  const takePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        onImageSelected(base64ToImageData(dataUrl));
      }
      stopCamera();
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        onImageSelected(base64ToImageData(dataUrl));
      };
      reader.readAsDataURL(file);
    }
  };

  if (isCapturing) {
    return (
      <div className="flex flex-col items-center justify-center w-full h-full">
        <video ref={videoRef} autoPlay className="rounded-md w-full max-h-[80%] mb-4"></video>
        <div className="flex space-x-4">
          <button onClick={takePhoto} className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition-colors">Take Photo</button>
          <button onClick={stopCamera} className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white font-bold rounded-lg transition-colors">Cancel</button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-full">
      <h2 className="text-2xl font-bold mb-6 text-center">Start by Providing an Image</h2>
      <div className="flex flex-col space-y-4 w-64">
        <button
          onClick={startCamera}
          className="flex-1 flex items-center justify-center px-6 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition-colors text-lg"
        >
          <CameraIcon className="w-6 h-6 mr-2" />
          Use Webcam
        </button>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileUpload}
          accept="image/*"
          className="hidden"
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex-1 flex items-center justify-center px-6 py-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg transition-colors text-lg"
        >
          <UploadIcon className="w-6 h-6 mr-2" />
          Upload File
        </button>
      </div>
    </div>
  );
};