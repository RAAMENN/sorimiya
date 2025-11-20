import React, { useState } from 'react';
import { Wand2, Palette, Zap, Leaf, Mountain, Dices, Loader2, Box, Snowflake } from 'lucide-react';
import { PresetPrompt } from '../types';
import { generateCreativePrompt } from '../services/geminiService';

interface PromptInputProps {
  prompt: string;
  setPrompt: (value: string) => void;
  onGenerate: () => void;
  loading: boolean;
}

const PRESETS: PresetPrompt[] = [
  {
    id: 'cyberpunk',
    label: '赛博朋克',
    text: '赛博朋克城市夜景，雨后的霓虹灯招牌，孤独的机械武士，蓝紫色调，电影质感，广角镜头',
    icon: <Zap size={14} />
  },
  {
    id: 'ghibli',
    label: '吉卜力风',
    text: '吉卜力动画风格，夏日蓝天白云，绿色的草地，骑单车的少女，清新的色彩，手绘质感',
    icon: <Leaf size={14} />
  },
  {
    id: '3d',
    label: '3D 泡泡',
    text: '3D渲染，C4D风格，粉色和蓝色的软糖材质泡泡，悬浮在空中，柔和的演播室灯光，极简背景',
    icon: <Box size={14} />
  },
  {
    id: 'snow',
    label: '极简雪景',
    text: '极简主义摄影，大面积白色的雪地，一棵孤独的枯树，飞鸟，高对比度，留白构图',
    icon: <Snowflake size={14} />
  }
];

const PromptInput: React.FC<PromptInputProps> = ({ prompt, setPrompt, onGenerate, loading }) => {
  const [isLuckyLoading, setIsLuckyLoading] = useState(false);
  
  const handleLucky = async () => {
    if (isLuckyLoading || loading) return;
    
    setIsLuckyLoading(true);
    try {
      const creativePrompt = await generateCreativePrompt();
      setPrompt(creativePrompt);
    } catch (error) {
      // Fallback is handled in service, but just in case
      setPrompt("初雪覆盖的京都庭院，红色茶花，静谧，胶片质感");
    } finally {
      setIsLuckyLoading(false);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto space-y-5">
      <div className="relative group">
        {/* Subtle shadow instead of glow */}
        <div className="absolute inset-0 bg-zen-200/50 rounded-2xl transform translate-y-2 blur-md opacity-0 group-hover:opacity-100 transition duration-500"></div>
        
        <div className="relative bg-white border border-zen-200 rounded-2xl p-1.5 transition-all duration-300 focus-within:ring-1 focus-within:ring-zen-300 focus-within:border-zen-300 shadow-soft">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="输入任何中文描述，AI 将自动优化并生成壁纸..."
            className="w-full bg-transparent text-zen-800 placeholder-zen-400/70 p-4 outline-none resize-none text-base min-h-[110px] rounded-xl"
            disabled={loading}
            style={{ lineHeight: '1.6' }}
          />
          <div className="flex justify-between items-center px-2 pb-2 pt-1">
            <div className="flex items-center gap-3 pl-2">
              <button
                onClick={handleLucky}
                disabled={loading || isLuckyLoading}
                className="flex items-center gap-1.5 text-xs text-zen-500 hover:text-zen-800 transition-colors hover:bg-zen-100 px-3 py-1.5 rounded-full disabled:opacity-50 disabled:cursor-not-allowed"
                title="AI 随机生成灵感"
              >
                {isLuckyLoading ? (
                   <Loader2 size={14} className="animate-spin text-zen-600" />
                ) : (
                   <Dices size={14} className={loading ? "" : "text-zen-400 group-hover:text-zen-600 transition-colors"} />
                )}
                {isLuckyLoading ? "构思中..." : "随心"}
              </button>
            </div>

            <button
              onClick={onGenerate}
              disabled={loading || isLuckyLoading || !prompt.trim()}
              className={`
                flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm tracking-wide transition-all duration-500
                ${loading || isLuckyLoading || !prompt.trim() 
                  ? 'bg-zen-100 text-zen-400 cursor-not-allowed' 
                  : 'bg-zen-800 text-zen-50 hover:bg-zen-700 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 active:translate-y-0'}
              `}
            >
              {loading ? (
                <>
                  <div className="w-3 h-3 border border-zen-400 border-t-transparent rounded-full animate-spin" />
                  绘制中...
                </>
              ) : (
                <>
                  <Wand2 size={14} />
                  生成
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-3 pt-2">
        <div className="flex justify-center items-center gap-2">
            <div className="h-px w-8 bg-zen-200"></div>
            <p className="text-[10px] uppercase tracking-widest text-zen-400">多元风格</p>
            <div className="h-px w-8 bg-zen-200"></div>
        </div>
        
        <div className="flex flex-wrap justify-center gap-2">
          {PRESETS.map((preset) => (
            <button
              key={preset.id}
              onClick={() => setPrompt(preset.text)}
              disabled={loading || isLuckyLoading}
              className="group flex items-center gap-2 px-4 py-2 bg-white border border-zen-200 hover:border-zen-300 hover:bg-zen-50 rounded-full text-xs text-zen-600 transition-all duration-300"
            >
              <span className="opacity-50 group-hover:opacity-100 transition-opacity">{preset.icon}</span>
              {preset.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PromptInput;