import React, { useState, useCallback } from 'react';
import { ImageInput } from './components/ImageInput';
import { ImagePreview } from './components/ImagePreview';
import { StyleSelector } from './components/StyleSelector';
import Spinner from './components/Spinner';
import { generateImage } from './services/geminiService';
import { ImageData, StyleOption } from './types';
import { UploadIcon } from './components/icons';

const App: React.FC = () => {
  const [sourceImage, setSourceImage] = useState<ImageData | null>(null);
  const [rotatedImage, setRotatedImage] = useState<string | null>(null);
  const [rotation, setRotation] = useState(0);
  const [selectedStyle, setSelectedStyle] = useState<StyleOption | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelected = useCallback((imageData: ImageData) => {
    const dataUrl = `data:${imageData.mimeType};base64,${imageData.base64}`;
    setSourceImage(imageData);
    setRotatedImage(dataUrl);
    setRotation(0);
    setGeneratedImage(null);
    setSelectedStyle(null);
    setError(null);
  }, []);

  const handleClearSourceImage = () => {
    setSourceImage(null);
    setRotatedImage(null);
    setRotation(0);
    setGeneratedImage(null);
    setSelectedStyle(null);
    setError(null);
  }

  const handleRotate = useCallback(() => {
    if (!sourceImage) return;

    const newRotation = (rotation + 90) % 360;
    setRotation(newRotation);

    const img = new Image();
    img.src = `data:${sourceImage.mimeType};base64,${sourceImage.base64}`;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      if (newRotation === 90 || newRotation === 270) {
        canvas.width = img.height;
        canvas.height = img.width;
      } else {
        canvas.width = img.width;
        canvas.height = img.height;
      }

      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate((newRotation * Math.PI) / 180);
      ctx.drawImage(img, -img.width / 2, -img.height / 2);

      const rotatedDataUrl = canvas.toDataURL(sourceImage.mimeType);
      setRotatedImage(rotatedDataUrl);
    };
  }, [rotation, sourceImage]);

  const handleGenerate = async () => {
    if (!rotatedImage || !selectedStyle) {
      setError("Please select an image and a style.");
      return;
    }
    
    const parts = rotatedImage.split(',');
    const mimeType = parts[0].match(/:(.*?);/)?.[1] || 'image/jpeg';
    const base64 = parts[1];
    const imageDataForApi: ImageData = { base64, mimeType };

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const resultBase64 = await generateImage(selectedStyle.prompt, imageDataForApi);
      setGeneratedImage(`data:image/png;base64,${resultBase64}`);
    } catch (err) {
      setError(err as string);
    } finally {
      setIsLoading(false);
    }
  };

  const downloadImage = (base64Image: string, filename: string) => {
    const link = document.createElement('a');
    link.href = base64Image;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-gray-900 to-indigo-900/50 text-gray-200 font-sans">
      <header className="text-center py-4 border-b border-gray-700/50">
        <h1 className="text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">
          AI Image Styler
        </h1>
      </header>

      <main className="flex-1 flex gap-6 p-6 overflow-hidden">
        {/* Left Panel: Generated Image */}
        <div className="flex-1 flex flex-col items-center justify-center bg-gray-800/40 border border-gray-700 rounded-2xl shadow-2xl relative transition-all duration-300 p-4">
          {isLoading && (
            <div className="absolute inset-0 bg-gray-900/80 backdrop-blur-sm flex flex-col items-center justify-center z-10 rounded-2xl">
              <Spinner />
              <p className="mt-4 text-lg text-indigo-300 animate-pulse">AI is creating magic...</p>
            </div>
          )}

          {error && (
            <div className="absolute inset-0 bg-red-900/80 backdrop-blur-sm flex flex-col items-center justify-center z-10 rounded-2xl p-4">
                <p className="font-bold text-lg text-red-200">An error occurred:</p>
                <p className="text-red-300 text-center">{error}</p>
            </div>
          )}

          {generatedImage ? (
             <ImagePreview
                title="Generated Masterpiece"
                src={generatedImage}
                onDownload={() => downloadImage(generatedImage, 'generated_image.png')}
            />
          ) : (
             <div className="text-center text-gray-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-24 w-24" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                <h3 className="mt-2 text-xl font-medium">Your creation will appear here</h3>
                <p className="mt-1 text-sm">Select an image and a style to begin.</p>
             </div>
          )}
        </div>

        {/* Right Panel: Source Image */}
        <div className="flex-1 flex flex-col items-center justify-center bg-gray-800/40 border border-gray-700 rounded-2xl shadow-2xl p-4">
          {!rotatedImage ? (
            <ImageInput onImageSelected={handleImageSelected} />
          ) : (
            <ImagePreview
              title="Your Image"
              src={rotatedImage}
              onDownload={() => downloadImage(rotatedImage, 'source_image.jpg')}
              onRotate={handleRotate}
              onClear={handleClearSourceImage}
            />
          )}
        </div>
      </main>

      {rotatedImage && (
        <footer className="bg-gray-900/40 border-t border-gray-700 p-4">
          <div className="max-w-7xl mx-auto flex flex-col gap-4 items-center">
            <StyleSelector
                selectedStyleId={selectedStyle?.id || null}
                onSelectStyle={setSelectedStyle}
            />
            <button
                onClick={handleGenerate}
                disabled={!selectedStyle || isLoading}
                className="w-full max-w-md py-3 px-6 text-lg font-bold text-white bg-gradient-to-r from-green-500 to-teal-500 rounded-lg shadow-lg hover:from-green-600 hover:to-teal-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 disabled:scale-100"
            >
                {isLoading ? 'Generating...' : '✨ Generate Image'}
            </button>
          </div>
        </footer>
      )}
    </div>
  );
};

export default App;