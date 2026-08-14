export interface HeaderProps {
  title: string;
  subtitle: string;
  badge?: string; // Optional: e.g., "1971 - Present" or "Hardware Architecture"
}
export interface MilestoneProps {
  id: number;
  year: number;
  chipName: string;
  manufacturer: string;
  transistorCount: string;
  processNode: string; // e.g., "10 µm" or "3 nm"
  description: string;
}
export interface CalculationResult {
  startYear: number;
  targetYear: number;
  initialTransistors: number;
  estimatedTransistors: number;
  growthFactor: number;
}