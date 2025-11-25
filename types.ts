
export type SystemPhase = 'boot-splash' | 'boot-progress' | 'login' | 'desktop';

export interface AppConfig {
  id: string;
  name: string;
  icon: React.ReactNode;
  isOpen: boolean;
  isMinimized: boolean;
  pinned: boolean; // Controls if app stays in dock when closed
  component?: React.ReactNode;
  width?: number;
  height?: number;
}

export interface WeatherData {
  temp: number;
  city: string;
  condition: string;
  forecast: { time: string; icon: string; temp: number }[];
}

export interface ReminderItem {
  id: string;
  text: string;
  completed: boolean;
}
