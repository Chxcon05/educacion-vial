import { createContext, useContext, useState, ReactNode } from 'react';

interface UserProgress {
  totalPoints: number;
  level: number;
  topicsCompleted: string[];
  topicsToImprove: string[];
  dailyStreak: number;
  quizzesTaken: number;
  signalsRecognized: number;
}

interface UserContextType {
  progress: UserProgress;
  updateProgress: (updates: Partial<UserProgress>) => void;
  addPoints: (points: number) => void;
  completeLesson: (topic: string) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<UserProgress>({
    totalPoints: 350,
    level: 3,
    topicsCompleted: ['Señales de tránsito', 'Prioridad de paso', 'Velocidades máximas'],
    topicsToImprove: ['Estacionamiento', 'Giros y cambios de carril'],
    dailyStreak: 5,
    quizzesTaken: 12,
    signalsRecognized: 45,
  });

  const updateProgress = (updates: Partial<UserProgress>) => {
    setProgress((prev) => ({ ...prev, ...updates }));
  };

  const addPoints = (points: number) => {
    setProgress((prev) => {
      const newPoints = prev.totalPoints + points;
      const newLevel = Math.floor(newPoints / 200) + 1;
      return { ...prev, totalPoints: newPoints, level: newLevel };
    });
  };

  const completeLesson = (topic: string) => {
    setProgress((prev) => {
      if (prev.topicsCompleted.includes(topic)) return prev;
      return {
        ...prev,
        topicsCompleted: [...prev.topicsCompleted, topic],
        topicsToImprove: prev.topicsToImprove.filter((t) => t !== topic),
      };
    });
  };

  return (
    <UserContext.Provider value={{ progress, updateProgress, addPoints, completeLesson }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within UserProvider');
  }
  return context;
}
