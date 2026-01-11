import React, { useState, useEffect } from 'react';
import { BananaLogo } from './components/BananaLogo';
import { Controls } from './components/Controls';
import { LoadingBanana } from './components/LoadingBanana';
import { generateImage } from './services/geminiService';
import { AspectRatio, ArtisticStyle } from './types';

function App() {
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState<ArtisticStyle>(ArtisticStyle.None);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(AspectRatio.Square);
  // Replaced single referenceImage with two separate states
  const [referenceImage1, setReferenceImage1] = useState<string | null>(null);
  const [referenceImage2, setReferenceImage2] = useState<string | null>(null);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Initialize dark mode state (checking system preference could be added here)
  const [darkMode, setDarkMode] = useState(false);

  // Apply dark class to document element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  const handleGenerate = async () => {
    // Check if we have prompt or at least one image
    if (!prompt && !referenceImage1 && !referenceImage2) return;

    setLoading(true);
    setError(null);
    setImageSrc(null);

    // Collect valid images into an array
    const images: string[] = [];
    if (referenceImage1) images.push(referenceImage1);
    if (referenceImage2) images.push(referenceImage2);

    try {
      // Pass the array of images to the service
      const resultUrl = await generateImage(prompt, style, aspectRatio, images);
      setImageSrc(resultUrl);
    } catch (err: any) {
      setError(err.message || "Something went wrong while generating the image.");
    } finally {
      setLoading(false);
    }
  };

  // Determine container aspect ratio class for preview
  const getAspectRatioClass = (ratio: AspectRatio) => {
    switch (ratio) {
      case AspectRatio.Square: return 'aspect-square';
      case AspectRatio.Landscape: return 'aspect-video';
      case AspectRatio.Portrait: return 'aspect-[9/16]';
      case AspectRatio.StandardLandscape: return 'aspect-[4/3]';
      case AspectRatio.StandardPortrait: return 'aspect-[3/4]';
      default: return 'aspect-square';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-banana-50 to-white dark:from-gray-900 dark:to-gray-950 selection:bg-banana-200 dark:selection:bg-banana-900 transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-banana-100 dark:border-gray-800 transition-colors duration-300">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-banana-100 dark:bg-gray-800 p-2 rounded-lg transition-colors">
              <BananaLogo className="w-6 h-6 text-banana-600 dark:text-banana-400" />
            </div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">
              Banana <span className="text-banana-500 dark:text-banana-400">Q</span>
            </h1>
          </div>
          
          <div className="flex items-center space-x-4">
             {/* Theme Toggle */}
             <button 
              onClick={toggleTheme}
              className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-banana-400"
              aria-label="Toggle Dark Mode"
            >
              {darkMode ? (
                // Sun Icon
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                // Moon Icon
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>

            <div className="text-xs font-medium text-banana-600 dark:text-banana-300 bg-banana-50 dark:bg-gray-800 px-3 py-1 rounded-full border border-banana-200 dark:border-gray-700 transition-colors hidden sm:block">
              Powered by Gemini Nano
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Controls */}
          <div className="space-y-6">
            <div className="prose prose-sm text-gray-500 dark:text-gray-400 mb-4 transition-colors">
              <p>Create stunning visuals in seconds. Upload up to two reference images, choose your style, and let the banana do the magic.</p>
            </div>
            <Controls 
              prompt={prompt}
              setPrompt={setPrompt}
              aspectRatio={aspectRatio}
              setAspectRatio={setAspectRatio}
              style={style}
              setStyle={setStyle}
              referenceImage1={referenceImage1}
              setReferenceImage1={setReferenceImage1}
              referenceImage2={referenceImage2}
              setReferenceImage2={setReferenceImage2}
              onGenerate={handleGenerate}
              isGenerating={loading}
            />
          </div>

          {/* Right Column: Preview / Result */}
          <div className="lg:sticky lg:top-24 space-y-4">
             <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide transition-colors">Result</h2>
            
            <div className={`
              relative w-full rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800 border-2 border-dashed border-gray-300 dark:border-gray-700 flex items-center justify-center transition-all duration-300
              ${imageSrc ? 'border-none shadow-2xl ring-4 ring-banana-100 dark:ring-gray-700' : 'min-h-[400px]'}
            `}>
              
              {loading && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm transition-colors">
                  <LoadingBanana />
                </div>
              )}

              {error && (
                <div className="p-8 text-center max-w-sm">
                  <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 text-red-500 dark:text-red-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <h3 className="text-gray-900 dark:text-gray-100 font-medium mb-2">Generation Failed</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">{error}</p>
                </div>
              )}

              {!loading && !imageSrc && !error && (
                <div className="text-center text-gray-400 dark:text-gray-500 p-8 transition-colors">
                  <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-2xl mx-auto mb-4 flex items-center justify-center transition-colors">
                    <BananaLogo className="w-8 h-8 text-gray-400 dark:text-gray-500 opacity-50" />
                  </div>
                  <p className="text-sm font-medium">Your masterpiece will appear here</p>
                </div>
              )}

              {imageSrc && (
                <img 
                  src={imageSrc} 
                  alt={prompt} 
                  className={`w-full h-auto object-cover ${getAspectRatioClass(aspectRatio)}`}
                />
              )}
            </div>

            {imageSrc && (
              <div className="flex justify-end">
                <a 
                  href={imageSrc} 
                  download={`banana-q-${Date.now()}.png`}
                  className="inline-flex items-center space-x-2 text-sm font-medium text-banana-600 dark:text-banana-400 hover:text-banana-700 dark:hover:text-banana-300 transition-colors bg-banana-50 dark:bg-gray-800 border border-transparent dark:border-gray-700 px-4 py-2 rounded-lg"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  <span>Download Image</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;