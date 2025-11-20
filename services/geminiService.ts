import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Translates and optimizes a Chinese prompt into a detailed English prompt for image generation.
 */
const translateAndOptimizePrompt = async (userPrompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `你是一个专业的AI绘画提示词专家。请将用户的中文描述翻译并优化为用于文生图模型（Imagen 3）的英文提示词。

用户输入：${userPrompt}

要求：
1. **翻译准确**：将核心主体翻译为英文。
2. **细节补全**：根据语境补充必要的画面细节（如材质、光照、氛围），但不要改变原意。
3. **壁纸优化**：确保提示词包含适合手机壁纸的构图关键词（如 "minimalist composition", "high quality", "aesthetic", "negative space at the top"）。
4. **输出格式**：直接输出英文提示词字符串，不要包含任何解释或前缀。`,
    });
    return response.text || userPrompt;
  } catch (error) {
    console.error("Translation failed, using original prompt:", error);
    return userPrompt;
  }
};

/**
 * Generates a mobile wallpaper (9:16 aspect ratio) based on a text prompt.
 */
export const generateWallpaper = async (prompt: string): Promise<string> => {
  try {
    // Step 1: Translate/Optimize the prompt (Chinese -> English)
    const optimizedPrompt = await translateAndOptimizePrompt(prompt);
    console.log("Optimized Prompt:", optimizedPrompt);

    // Step 2: Generate Image
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: optimizedPrompt,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: '9:16',
      },
    });

    if (!response.generatedImages || response.generatedImages.length === 0) {
      throw new Error("No image was generated.");
    }

    const base64ImageBytes = response.generatedImages[0].image.imageBytes;
    return `data:image/jpeg;base64,${base64ImageBytes}`;
  } catch (error: any) {
    console.error("Error generating wallpaper:", error);
    throw new Error(error.message || "生成壁纸时遇到问题，请稍后再试。");
  }
};

/**
 * Generates a creative text prompt for a wallpaper using Gemini Flash.
 */
export const generateCreativePrompt = async (): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `请构思一条**专为手机壁纸设计**的绘画提示词。

核心要求：
1. **构图必须留白**：为了不遮挡手机桌面图标，画面必须简洁、有呼吸感。
2. **风格随机多样**：请从以下风格中随机选择一种：[赛博朋克、吉卜力动画风、极简主义摄影、3D渲染泡泡马特风、复古像素风、蒸汽波、未来主义建筑、治愈系风景]。
3. **主体具体**：描述一个清晰的视觉主体（如：雨后的绣球花、霓虹灯下的招财猫、漂浮的宇航员、云端的城堡）。
4. **镜头与光影**：包含具体的镜头语言（如"微距"、"移轴"、"广角"）和光影描述（如"丁达尔光"、"霓虹光"、"自然柔光"）。
5. **语言**：**必须使用中文输出**。
6. **格式**：仅使用中文逗号分隔的关键词短语。

请直接输出提示词：`,
    });

    return response.text || "赛博朋克风格，雨夜的霓虹街道，一只机械猫，蓝紫配色，景深虚化，电影质感";
  } catch (error) {
    console.error("Error generating creative prompt:", error);
    // Fallback prompt if API fails
    return "极简主义摄影，初雪覆盖的松树，微距特写，大光圈虚化，冷灰色调，顶部留白";
  }
};