export type ThemeName = 'cyber-neon' | 'road-safety-orange' | 'government-blue' | 'ai-purple-glass' | 'eco-green' | 'midnight-dark' | 'sunrise-gold';

export interface Theme {
  id: ThemeName;
  name: string;
  description: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    hover: string;
    gradient: string;
  };
}

export const themes: Record<ThemeName, Theme> = {
  'cyber-neon': {
    id: 'cyber-neon',
    name: 'Cyber Road Neon',
    description: 'Futuristic neon aesthetics with vibrant colors',
    colors: {
      primary: '#00f0ff',
      secondary: '#ff00ff',
      accent: '#ffff00',
      background: '#0a0e27',
      surface: '#1a1f3a',
      text: '#e0e7ff',
      textSecondary: '#94a3b8',
      border: '#2d3748',
      hover: '#2d4a7c',
      gradient: 'linear-gradient(135deg, #00f0ff 0%, #ff00ff 100%)',
    },
  },
  'road-safety-orange': {
    id: 'road-safety-orange',
    name: 'Road Safety Orange',
    description: 'Bold orange theme inspired by traffic safety',
    colors: {
      primary: '#ff6b35',
      secondary: '#f7931e',
      accent: '#ffc845',
      background: '#1a1a1a',
      surface: '#2d2d2d',
      text: '#ffffff',
      textSecondary: '#b0b0b0',
      border: '#404040',
      hover: '#ff8555',
      gradient: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
    },
  },
  'government-blue': {
    id: 'government-blue',
    name: 'Government Blue',
    description: 'Professional blue theme with official look',
    colors: {
      primary: '#0066cc',
      secondary: '#004c99',
      accent: '#3399ff',
      background: '#f5f7fa',
      surface: '#ffffff',
      text: '#1a202c',
      textSecondary: '#4a5568',
      border: '#cbd5e0',
      hover: '#0052a3',
      gradient: 'linear-gradient(135deg, #0066cc 0%, #004c99 100%)',
    },
  },
  'ai-purple-glass': {
    id: 'ai-purple-glass',
    name: 'AI Purple Glass',
    description: 'Glassmorphic design with purple AI aesthetics',
    colors: {
      primary: '#8b5cf6',
      secondary: '#6d28d9',
      accent: '#a78bfa',
      background: '#0f0a1e',
      surface: 'rgba(139, 92, 246, 0.1)',
      text: '#e9d5ff',
      textSecondary: '#c4b5fd',
      border: 'rgba(139, 92, 246, 0.3)',
      hover: '#7c3aed',
      gradient: 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)',
    },
  },
  'eco-green': {
    id: 'eco-green',
    name: 'Eco Green',
    description: 'Environmentally conscious green theme',
    colors: {
      primary: '#10b981',
      secondary: '#059669',
      accent: '#34d399',
      background: '#042f2e',
      surface: '#064e3b',
      text: '#ecfdf5',
      textSecondary: '#a7f3d0',
      border: '#065f46',
      hover: '#0d9668',
      gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    },
  },
  'midnight-dark': {
    id: 'midnight-dark',
    name: 'Midnight Dark',
    description: 'Deep dark theme with subtle accents',
    colors: {
      primary: '#60a5fa',
      secondary: '#3b82f6',
      accent: '#93c5fd',
      background: '#030712',
      surface: '#111827',
      text: '#f9fafb',
      textSecondary: '#9ca3af',
      border: '#1f2937',
      hover: '#4b91f7',
      gradient: 'linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)',
    },
  },
  'sunrise-gold': {
    id: 'sunrise-gold',
    name: 'Sunrise Gold',
    description: 'Warm golden theme with sunrise vibes',
    colors: {
      primary: '#f59e0b',
      secondary: '#d97706',
      accent: '#fbbf24',
      background: '#1c1917',
      surface: '#292524',
      text: '#fef3c7',
      textSecondary: '#fde68a',
      border: '#44403c',
      hover: '#f5a524',
      gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    },
  },
};

export function getTheme(themeName: ThemeName): Theme {
  return themes[themeName] || themes['cyber-neon'];
}

export function applyTheme(themeName: ThemeName) {
  const theme = getTheme(themeName);
  const root = document.documentElement;

  Object.entries(theme.colors).forEach(([key, value]) => {
    root.style.setProperty(`--color-${key}`, value);
  });
}
