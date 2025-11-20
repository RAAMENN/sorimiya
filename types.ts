// Fix: Import React to provide the namespace for React.ReactNode
import React from 'react';

export interface WallpaperState {
  loading: boolean;
  imageUrl: string | null;
  error: string | null;
  prompt: string;
}

export interface PresetPrompt {
  id: string;
  label: string;
  text: string;
  icon: React.ReactNode;
}