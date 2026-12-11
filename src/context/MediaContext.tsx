import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  deleteLocalImage,
  loadAllLocalImages,
  readFileAsDataUrl,
  saveLocalImage,
} from '../utils/mediaStorage';

interface MediaContextValue {
  images: Record<string, string>;
  isLoaded: boolean;
  uploadSlotImage: (slotId: string, file: File) => Promise<void>;
  removeSlotImage: (slotId: string) => Promise<void>;
}

const MediaContext = createContext<MediaContextValue | null>(null);

export function MediaProvider({ children }: { children: React.ReactNode }) {
  const [images, setImages] = useState<Record<string, string>>({});
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    loadAllLocalImages()
      .then((stored) => {
        if (active) {
          setImages(stored);
          setIsLoaded(true);
        }
      })
      .catch(() => {
        if (active) setIsLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const uploadSlotImage = useCallback(async (slotId: string, file: File) => {
    if (!file.type.startsWith('image/')) return;
    const dataUrl = await readFileAsDataUrl(file);
    await saveLocalImage(slotId, dataUrl);
    setImages((prev) => ({ ...prev, [slotId]: dataUrl }));
  }, []);

  const removeSlotImage = useCallback(async (slotId: string) => {
    await deleteLocalImage(slotId);
    setImages((prev) => {
      const next = { ...prev };
      delete next[slotId];
      return next;
    });
  }, []);

  return (
    <MediaContext.Provider value={{ images, isLoaded, uploadSlotImage, removeSlotImage }}>
      {children}
    </MediaContext.Provider>
  );
}

export function useMedia() {
  const ctx = useContext(MediaContext);
  if (!ctx) {
    throw new Error('useMedia must be used within MediaProvider');
  }
  return ctx;
}
