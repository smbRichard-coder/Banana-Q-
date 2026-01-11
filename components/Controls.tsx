import React, { useRef } from 'react';
import { AspectRatio, ArtisticStyle } from '../types';

interface ControlsProps {
  prompt: string;
  setPrompt: (value: string) => void;
  aspectRatio: AspectRatio;
  setAspectRatio: (value: AspectRatio) => void;
  style: ArtisticStyle;
  setStyle: (value: ArtisticStyle) => void;
  referenceImage1: string | null;
  setReferenceImage1: (value: string | null) => void;
  referenceImage2: string | null;
  setReferenceImage2: (value: string | null) => void;
  onGenerate: () => void;
  isGenerating: boolean;
}

// Internal reusable component for an image upload box
const ImageUploader: React.FC<{
  label: string;
  image: string | null;
  setImage: (val: string | null) => void;
  disabled: boolean;
}> = ({ label, image, setImage, disabled }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 transition-colors">
        {label}
      </label>
      <div 
        onClick={() => !disabled && fileInputRef.current?.click()}
        className={`relative group cursor-pointer w-full h-32 rounded-xl border-2 border-dashed transition-all duration-200 overflow-hidden flex items-center justify-center
          ${image 
            ? 'border-banana-400 bg-gray-50 dark:bg-gray-900' 
            : 'border-gray-300 dark:border-gray-600 hover:border-banana-400 dark:hover:border-banana-500 bg-gray-50 dark:bg-gray-700'
          }
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        <input 
          ref={fileInputRef}
          type="file" 
          accept="image/*" 
          className="hidden" 
          onChange={handleFileChange}
          disabled={disabled}
        />

        {image ? (
          <>
            <img 
              src={image} 
              alt="Reference" 
              className="h-full w-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
            />
            <button
              onClick={handleRemoveImage}
              className="absolute top-2 right-2 p-1.5 bg-red-500/80 hover:bg-red-600 text-white rounded-full backdrop-blur-sm transition-colors shadow-sm"
              title="Remove image"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center text-gray-400 dark:text-gray-500 space-y-2">
             <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
             </svg>
             <span className="text-xs font-medium">Click to upload</span>
          </div>
        )}
      </div>
    </div>
  );
};

export const Controls: React.FC<ControlsProps> = ({
  prompt,
  setPrompt,
  aspectRatio,
  setAspectRatio,
  style,
  setStyle,
  referenceImage1,
  setReferenceImage1,
  referenceImage2,
  setReferenceImage2,
  onGenerate,
  isGenerating
}) => {
  
  const hasReference = referenceImage1 || referenceImage2;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl dark:shadow-none p-6 md:p-8 space-y-6 border border-banana-100 dark:border-gray-700 transition-colors duration-300">
      
      {/* Reference Images Grid */}
      <div className="grid grid-cols-2 gap-4">
        <ImageUploader 
          label="Reference Image 1"
          image={referenceImage1} 
          setImage={setReferenceImage1} 
          disabled={isGenerating} 
        />
        <ImageUploader 
          label="Reference Image 2"
          image={referenceImage2} 
          setImage={setReferenceImage2} 
          disabled={isGenerating} 
        />
      </div>

      {/* Prompt Input */}
      <div className="space-y-2">
        <label htmlFor="prompt" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 transition-colors">
          {hasReference ? "Editing Instructions" : "Describe your imagination"}
        </label>
        <textarea
          id="prompt"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={hasReference ? "Make the objects blue and add rain..." : "A futuristic banana city floating in the sky..."}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-400 focus:border-banana-400 focus:ring focus:ring-banana-200 dark:focus:ring-banana-900 focus:ring-opacity-50 transition-all resize-none h-32"
          disabled={isGenerating}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Style Selection */}
        <div className="space-y-2">
          <label htmlFor="style" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 transition-colors">
            Artistic Style
          </label>
          <div className="relative">
            <select
              id="style"
              value={style}
              onChange={(e) => setStyle(e.target.value as ArtisticStyle)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-100 focus:bg-white dark:focus:bg-gray-600 focus:border-banana-400 focus:ring focus:ring-banana-200 dark:focus:ring-banana-900 focus:ring-opacity-50 appearance-none cursor-pointer transition-colors"
              disabled={isGenerating}
            >
              {Object.values(ArtisticStyle).map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-gray-500 dark:text-gray-400">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Aspect Ratio Selection */}
        <div className="space-y-2">
          <label htmlFor="ratio" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 transition-colors">
            Aspect Ratio
          </label>
           <div className="relative">
            <select
              id="ratio"
              value={aspectRatio}
              onChange={(e) => setAspectRatio(e.target.value as AspectRatio)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-100 focus:bg-white dark:focus:bg-gray-600 focus:border-banana-400 focus:ring focus:ring-banana-200 dark:focus:ring-banana-900 focus:ring-opacity-50 appearance-none cursor-pointer transition-colors"
              disabled={isGenerating}
            >
              <option value={AspectRatio.Square}>Square (1:1)</option>
              <option value={AspectRatio.Landscape}>Landscape (16:9)</option>
              <option value={AspectRatio.Portrait}>Portrait (9:16)</option>
              <option value={AspectRatio.StandardLandscape}>Standard (4:3)</option>
              <option value={AspectRatio.StandardPortrait}>Standard (3:4)</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-gray-500 dark:text-gray-400">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Generate Button */}
      <button
        onClick={onGenerate}
        disabled={isGenerating || (!prompt.trim() && !hasReference)}
        className={`w-full py-4 px-6 rounded-xl font-bold text-white shadow-lg transition-all transform hover:scale-[1.02] active:scale-[0.98] ${
          isGenerating || (!prompt.trim() && !hasReference)
            ? 'bg-gray-300 dark:bg-gray-700 cursor-not-allowed shadow-none'
            : 'bg-gradient-to-r from-banana-400 to-banana-600 hover:shadow-banana-300/50 dark:hover:shadow-banana-900/50'
        }`}
      >
        {isGenerating ? 'Generating...' : 'Generate Image'}
      </button>
    </div>
  );
};