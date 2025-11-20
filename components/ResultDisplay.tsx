import React, { useState } from 'react';
import { Download, Maximize2, X, Loader2 } from 'lucide-react';

interface ResultDisplayProps {
  imageUrl: string | null;
  loading: boolean;
  onClose: () => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ imageUrl, loading, onClose }) => {
  const [isFullScreen, setIsFullScreen] = useState(false);

  if (!imageUrl && !loading) return null;

  const handleDownload = () => {
    if (imageUrl) {
      const link = document.createElement('a');
      link.href = imageUrl;
      link.download = `dream-screen-zen-${Date.now()}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  if (loading) {
    return (
      <div className="mt-12 w-full max-w-[280px] aspect-[9/16] mx-auto rounded-[2rem] overflow-hidden bg-white border border-zen-100 relative shadow-soft">
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center z-10">
          <div className="w-12 h-12 mb-6 text-zen-400 animate-spin-slow">
             <Loader2 className="w-full h-full animate-spin" strokeWidth={1} />
          </div>
          <h3 className="text-base font-normal text-zen-700 mb-3 tracking-wide">静候佳作</h3>
          <p className="text-xs text-zen-400 font-light leading-relaxed">
            AI 正在为你调配色彩与光影<br/>请稍作休息...
          </p>
        </div>
        {/* Gentle shimmer */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-zen-100/40 to-transparent animate-pulse-slow"></div>
      </div>
    );
  }

  if (imageUrl) {
    return (
      <>
        <div className="mt-12 relative group w-full max-w-[280px] mx-auto animate-fade-in">
          {/* Minimalist Phone Frame */}
          <div className="relative rounded-[2.5rem] overflow-hidden border-[6px] border-zen-800 shadow-xl bg-zen-900 transition-transform duration-500 group-hover:scale-[1.01]">
            <img 
              src={imageUrl} 
              alt="Generated Wallpaper" 
              className="w-full aspect-[9/16] object-cover"
            />
            
            {/* Elegant Hover Overlay */}
            <div className="absolute inset-0 bg-zen-900/30 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center gap-4 backdrop-blur-[2px]">
              <button 
                onClick={handleDownload}
                className="flex items-center gap-2 px-6 py-2.5 bg-white text-zen-900 rounded-full text-sm font-medium tracking-wide transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 shadow-lg hover:bg-zen-50"
              >
                <Download size={16} />
                下载
              </button>
              <button 
                onClick={() => setIsFullScreen(true)}
                className="flex items-center gap-2 px-6 py-2.5 bg-zen-900/80 backdrop-blur-md text-white rounded-full text-sm font-medium tracking-wide transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-75 hover:bg-black"
              >
                <Maximize2 size={16} />
                预览
              </button>
            </div>
          </div>
          
          {/* Shadow reflection */}
          <div className="absolute -bottom-8 inset-x-8 h-8 bg-zen-800/5 blur-xl rounded-[50%]"></div>
        </div>

        {/* Clean Full Screen Modal */}
        {isFullScreen && (
          <div className="fixed inset-0 z-50 bg-zen-50/95 flex items-center justify-center p-6 backdrop-blur-xl animate-fade-in">
            <button 
              onClick={() => setIsFullScreen(false)}
              className="absolute top-6 right-6 p-3 text-zen-500 hover:text-zen-900 bg-white/50 hover:bg-white rounded-full transition-all shadow-sm"
            >
              <X size={24} strokeWidth={1.5} />
            </button>
            
            <div className="relative h-full max-h-[85vh] aspect-[9/16] shadow-2xl rounded-2xl overflow-hidden">
               <img 
                src={imageUrl} 
                alt="Full Screen Wallpaper" 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 p-8 bg-gradient-to-t from-black/60 to-transparent flex justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                  <button 
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-8 py-3 bg-white text-black rounded-full font-medium shadow-xl hover:scale-105 transition-transform"
                  >
                    <Download size={18} />
                    保存壁纸
                  </button>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

export default ResultDisplay;