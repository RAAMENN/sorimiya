import React, { useState } from 'react';
import Header from './components/Header';
import PromptInput from './components/PromptInput';
import ResultDisplay from './components/ResultDisplay';
import { generateWallpaper } from './services/geminiService';
import { AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setError(null);
    setImageUrl(null); 

    try {
      const result = await generateWallpaper(prompt);
      setImageUrl(result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center relative overflow-hidden">
      {/* Zen Background Subtle Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-zen-100/50 via-transparent to-transparent pointer-events-none" />
      
      <div className="w-full max-w-4xl flex flex-col items-center z-10 pb-12 px-4 md:px-0">
        <Header />
        
        <main className="w-full flex flex-col items-center mt-8 space-y-10 animate-fade-in">
          <div className="text-center space-y-3 mb-2">
            <h2 className="text-3xl md:text-4xl font-light text-zen-800 tracking-wide">
              心念所至，
              <span className="font-normal text-zen-600">皆为风景</span>
            </h2>
            <p className="text-zen-500 max-w-md mx-auto text-sm md:text-base font-light tracking-wide">
              用文字描绘意境，让 AI 为你编织静谧的手机壁纸。
            </p>
          </div>

          <PromptInput 
            prompt={prompt} 
            setPrompt={setPrompt} 
            onGenerate={handleGenerate}
            loading={loading}
          />

          {error && (
            <div className="w-full max-w-lg p-4 bg-red-50 border border-red-100 rounded-xl flex items-start gap-3 animate-fade-in">
              <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
              <div className="flex flex-col">
                <h4 className="text-sm font-medium text-red-800">生成遇到阻碍</h4>
                <p className="text-sm text-red-600/80">{error}</p>
              </div>
            </div>
          )}

          <ResultDisplay 
            imageUrl={imageUrl} 
            loading={loading}
            onClose={() => setImageUrl(null)}
          />
        </main>
      </div>

      {/* Footer */}
      <footer className="mt-auto py-8 text-center text-xs text-zen-400 w-full border-t border-zen-200/50">
        <p className="tracking-widest uppercase opacity-70">Powered by Gemini Imagen 3.0</p>
      </footer>
    </div>
  );
};

export default App;