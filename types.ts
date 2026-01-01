
export interface Upgrade {
  id: string;
  name: string;
  description: string;
  baseCost: number;
  baseGps: number;
  baseGpc: number;
  icon: string;
}

export interface GameState {
  goals: number;
  totalGoalsLifetime: number;
  gps: number;
  gpc: number;
  inventory: Record<string, number>;
  lastCommentary: string;
  lastUpdate: number;
}
