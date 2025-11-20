import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates a mobile wallpaper (9:16 aspect ratio) based on a text prompt.
 */
export const generateWallpaper = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: prompt,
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
      contents: `请构思一个**专为手机壁纸设计**的绘画提示词。

核心要求：
1. **构图必须留白**：为了不遮挡手机桌面图标，画面必须简洁、有呼吸感。。
2. **风格明确**：比如：治愈系宠物摄影、赛博朋克、极简主义摄影、浮世绘/水墨画、包豪斯几何。
3. **主体具体**：描述一个清晰的视觉主体（如：雨后的绣球花、奔跑的柴犬、复古游戏机、雾中的灯塔）。
4. **镜头与光影（关键）**：必须包含具体的镜头语言和光影描述。例如：“微距特写”、“F1.8大光圈虚化”、“广角视野”、“移轴摄影”、“丁达尔光效”、“侧逆光”、“柔光箱照明”。
5. **格式**：仅使用中文逗号分隔的关键词短语，不要加句号，不要加引号，不要解释。

示例（仅供参考格式，不要完全照抄）：
- 治愈系宠物摄影，一只在窗边打盹的橘猫，午后阳光，F1.8大光圈，背景虚化，极简米色背景，顶部留白，50mm焦段
- 极简主义摄影，一枝孤独的梅花，微距特写，雪景，锐利焦点，大量留白，禅意，高冷色调
- 赛博朋克，雨夜中的霓虹灯牌，广角镜头，地面倒影，黑色背景，底部构图，大面积留白，电影感色调
- 宫崎骏动漫风，草地上的柯基，蓝天白云，鱼眼镜头，色彩清新，主体居下，动态捕捉

请直接输出提示词：`,
    });

    return response.text || "治愈系摄影，一只在阳光下睡觉的猫，F1.8大光圈，米色背景，极简构图，顶部留白，高画质";
  } catch (error) {
    console.error("Error generating creative prompt:", error);
    // Fallback prompt if API fails
    return "极简主义摄影，初雪覆盖的松树，微距特写，大光圈虚化，冷灰色调，顶部留白，4k分辨率";
  }
};