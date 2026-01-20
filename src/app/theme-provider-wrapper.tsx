'use client';

import { ThemeProvider as NextThemesProvider } from '@/context/theme-context';

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  return <NextThemesProvider>{children}</NextThemesProvider>;
}