
export enum GameLevel {
  LEVEL_1 = 'Español 1',
  LEVEL_2 = 'Español 2',
  LEVEL_3 = 'Español 3',
  LEVEL_4 = 'Español 4'
}

export enum GameState {
  START = 'START',
  CHARACTER_CREATION = 'CHARACTER_CREATION',
  MAP = 'MAP',
  BATTLE = 'BATTLE',
  SHOP = 'SHOP',
  FINAL_BOSS = 'FINAL_BOSS',
  VICTORY = 'VICTORY'
}

export interface Question {
  text: string;
  options: string[];
  correctIndex: number;
}

export interface Monster {
  id: string;
  name: string;
  region: string;
  image: string;
  story: string;
  readingQuestion: Question;
  grammarQuestion: Question;
  relicName: string;
}

export interface Weapon {
  id: string;
  name: string;
  relicCost: number;
  damage: number;
  description: string;
  image: string;
}

export interface Player {
  name: string;
  level: GameLevel;
  role: string;
  coins: number;
  relics: number;
  weapons: string[];
  defeatedMonsters: string[];
  failedMonsters: string[];
}
