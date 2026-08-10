import React from 'react';
import { 
  Wheat, Home, Trees, ShieldAlert, Sparkles, 
  HeartHandshake, Feather, Sun, Crown, Compass, 
  Sprout, Search, Trophy, ChevronRight, RefreshCw, 
  CheckCircle2, Flame, Award, BookOpen, Share2
} from 'lucide-react';

const iconMap = {
  Wheat,
  Home,
  Trees,
  ShieldAlert,
  Sparkles,
  HeartHandshake,
  Feather,
  Sun,
  Crown,
  Compass,
  Sprout,
  Search,
  Trophy,
  Flame,
  Award,
  BookOpen
};

export default function IconRenderer({ name, className = "w-6 h-6", size }) {
  const IconComponent = iconMap[name] || BookOpen;
  return <IconComponent className={className} size={size} />;
}
