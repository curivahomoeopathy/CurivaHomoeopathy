import React, { createContext, useContext, useEffect, useState } from 'react';
import { getPreferenceStorage, readStoredChoice, writeStoredChoice } from '../utils/safePreferences';

export type FontSize = 'sm' | 'md' | 'lg' | 'xl';
export type ReadingWidth = 'narrow' | 'medium' | 'wide';
export type LineSpacing = 'compact' | 'normal' | 'relaxed';
export type ReaderTheme = 'default' | 'sepia' | 'dark-contrast';

interface ReadingContextType {
  fontSize: FontSize;
  setFontSize: (size: FontSize) => void;
  readingWidth: ReadingWidth;
  setReadingWidth: (width: ReadingWidth) => void;
  lineSpacing: LineSpacing;
  setLineSpacing: (spacing: LineSpacing) => void;
  readerTheme: ReaderTheme;
  setReaderTheme: (theme: ReaderTheme) => void;
}

const ReadingContext = createContext<ReadingContextType | undefined>(undefined);

export const ReadingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [fontSize, setFontSize] = useState<FontSize>(() =>
    readStoredChoice(getPreferenceStorage(), 'reading_font_size', ['sm', 'md', 'lg', 'xl'] as const, 'md')
  );
  const [readingWidth, setReadingWidth] = useState<ReadingWidth>(() =>
    readStoredChoice(getPreferenceStorage(), 'reading_width', ['narrow', 'medium', 'wide'] as const, 'medium')
  );
  const [lineSpacing, setLineSpacing] = useState<LineSpacing>(() =>
    readStoredChoice(getPreferenceStorage(), 'reading_line_spacing', ['compact', 'normal', 'relaxed'] as const, 'normal')
  );
  const [readerTheme, setReaderTheme] = useState<ReaderTheme>(() =>
    readStoredChoice(getPreferenceStorage(), 'reading_theme', ['default', 'sepia', 'dark-contrast'] as const, 'default')
  );

  useEffect(() => {
    writeStoredChoice(getPreferenceStorage(), 'reading_font_size', fontSize);
  }, [fontSize]);
  useEffect(() => {
    writeStoredChoice(getPreferenceStorage(), 'reading_width', readingWidth);
  }, [readingWidth]);
  useEffect(() => {
    writeStoredChoice(getPreferenceStorage(), 'reading_line_spacing', lineSpacing);
  }, [lineSpacing]);
  useEffect(() => {
    writeStoredChoice(getPreferenceStorage(), 'reading_theme', readerTheme);
  }, [readerTheme]);

  return (
    <ReadingContext.Provider value={{
      fontSize, setFontSize, readingWidth, setReadingWidth,
      lineSpacing, setLineSpacing, readerTheme, setReaderTheme,
    }}>
      {children}
    </ReadingContext.Provider>
  );
};

export const useReading = () => {
  const context = useContext(ReadingContext);
  if (context === undefined) {
    throw new Error('useReading must be used within a ReadingProvider');
  }
  return context;
};
