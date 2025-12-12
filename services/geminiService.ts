import { GoogleGenAI, Modality, Type } from "@google/genai";
import { WordData } from "../types";

// Helper to get today's date YYYY-MM-DD
export const getTodayString = () => new Date().toISOString().split('T')[0];

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// --- Content Generation ---

export const generateWordDetails = async (word: string): Promise<WordData | null> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate a B2-level English learning card for the word "${word}".
      I need a JSON response with:
      - definition (Simple English definition suitable for B2 learners)
      - phonetic (IPA)
      - exampleSentence (A colloquial, TV-show style dialogue line using the word. Like Friends, Suits, or Modern Family)
      - exampleTranslation (Chinese translation of the sentence)
      - contextParams (Context in Chinese, e.g., "老友记风格 - 瑞秋对罗斯说")
      - usageNotes (A tip on how native speakers actually use this word, explained in Chinese)
      - roots (Etymology/prefix/suffix help, explained in Chinese)
      - imagePrompt (A detailed English description of a cinematic TV scene that visually represents this word, suitable for an AI image generator. e.g. "cinematic shot of a nervous person hesitating to sign a contract, warm lighting")
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            definition: { type: Type.STRING },
            phonetic: { type: Type.STRING },
            exampleSentence: { type: Type.STRING },
            exampleTranslation: { type: Type.STRING },
            contextParams: { type: Type.STRING },
            usageNotes: { type: Type.STRING },
            roots: { type: Type.STRING },
            imagePrompt: { type: Type.STRING },
          },
        },
      },
    });

    const data = JSON.parse(response.text || '{}');
    return {
      id: word.toLowerCase(),
      term: word,
      ...data
    };
  } catch (error) {
    console.error("Error generating word details:", error);
    return null;
  }
};

export const generateScenarioFeedback = async (task: string, userInput: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Task: "${task}".
      User Input: "${userInput}".
      
      Act as a Hollywood script doctor / English Coach. 
      1. Rate the user's sentence (1-5 stars).
      2. Provide a "Native Polish" version that sounds like a line from a high-budget American TV drama.
      3. Explain briefly why the polished version is better (focus on tone/collocation) in Chinese.
      
      Return JSON.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            rating: { type: Type.INTEGER },
            polishedVersion: { type: Type.STRING },
            explanation: { type: Type.STRING },
          },
        },
      },
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Error generating feedback:", error);
    return { rating: 0, polishedVersion: "Error", explanation: "无法生成反馈，请重试。" };
  }
};

export const generateRandomScenario = async (): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Generate a short, realistic daily life task for an English learner living abroad. Output ONLY the task description in Chinese. (e.g., '在星巴克点一杯燕麦拿铁', '去药店咨询感冒药').",
    });
    return response.text?.trim() || "在咖啡店点一杯美式咖啡。";
  } catch (e) {
    return "向路人询问最近的地铁站在哪里。";
  }
};

// --- Audio (TTS) ---

const decode = (base64: string) => {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
};

const decodeAudioData = async (
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number
): Promise<AudioBuffer> => {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
};

export const playTTS = async (text: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Fenrir' }, // Deep, dramatic voice suitable for "TV lines"
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) throw new Error("No audio data received");

    // Sample rate for gemini-2.5-flash-preview-tts is typically 24000
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({sampleRate: 24000});
    const bytes = decode(base64Audio);
    const audioBuffer = await decodeAudioData(bytes, audioContext, 24000, 1);
    
    const source = audioContext.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(audioContext.destination);
    source.start();
    
    return true;
  } catch (error) {
    console.error("TTS Error:", error);
    return false;
  }
};