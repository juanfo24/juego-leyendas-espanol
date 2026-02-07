
import React, { useState, useEffect, useCallback } from 'react';
import { GameState, GameLevel, Player, Monster } from './types';
import { MONSTERS, FINAL_BOSSES, LEVEL_ROLES } from './constants';
import StartScreen from './components/Views/StartScreen';
import CharacterCreation from './components/Views/CharacterCreation';
import WorldMap from './components/Views/WorldMap';
import Battle from './components/Views/Battle';
import Shop from './components/Views/Shop';
import FinalBoss from './components/Views/FinalBoss';
import Header from './components/UI/Header';
import Instructions from './components/UI/Instructions';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.START);
  const [player, setPlayer] = useState<Player | null>(null);
  const [activeMonster, setActiveMonster] = useState<Monster | null>(null);
  const [timer, setTimer] = useState<number>(0);
  const [showInstructions, setShowInstructions] = useState<boolean>(false);

  // Timer logic
  useEffect(() => {
    let interval: any;
    if (gameState !== GameState.START && gameState !== GameState.VICTORY) {
      interval = setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [gameState]);

  const handleStart = (name: string, level: GameLevel) => {
    setPlayer({
      name,
      level,
      role: '',
      coins: 3,
      relics: 0,
      weapons: [],
      defeatedMonsters: [],
      failedMonsters: []
    });
    setGameState(GameState.CHARACTER_CREATION);
  };

  const handleRoleSelect = (role: string) => {
    if (player) {
      setPlayer({ ...player, role });
      setGameState(GameState.MAP);
    }
  };

  const startBattle = (monster: Monster) => {
    setActiveMonster(monster);
    setGameState(GameState.BATTLE);
  };

  const handleBattleResult = (victory: boolean, monsterId: string) => {
    if (player) {
      if (victory) {
        setPlayer({
          ...player,
          relics: player.relics + 1,
          defeatedMonsters: [...player.defeatedMonsters, monsterId]
        });
      } else {
        setPlayer({
          ...player,
          failedMonsters: [...player.failedMonsters, monsterId]
        });
      }
    }
    setGameState(GameState.MAP);
  };

  const handlePurchase = (itemType: 'weapon' | 'coin', itemId: string, cost: number) => {
    if (player) {
      if (itemType === 'weapon') {
        setPlayer({
          ...player,
          relics: player.relics - cost,
          weapons: [...player.weapons, itemId]
        });
      } else {
        setPlayer({
          ...player,
          relics: player.relics - 1,
          coins: player.coins + 5
        });
      }
    }
  };

  const advanceLevel = () => {
    if (!player) return;
    const levels = Object.values(GameLevel);
    const currentIndex = levels.indexOf(player.level);
    if (currentIndex < levels.length - 1) {
      const nextLevel = levels[currentIndex + 1];
      setPlayer({
        ...player,
        level: nextLevel,
        role: '', // Reset role for the new level
        defeatedMonsters: [],
        failedMonsters: [],
        // Player keeps coins, relics, and weapons as rewards
      });
      setGameState(GameState.CHARACTER_CREATION);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getNextLevel = () => {
    if (!player) return null;
    const levels = Object.values(GameLevel);
    const currentIndex = levels.indexOf(player.level);
    return currentIndex < levels.length - 1 ? levels[currentIndex + 1] : null;
  };

  return (
    <div className="min-h-screen somber-gradient selection:bg-red-900 selection:text-white">
      {player && gameState !== GameState.START && (
        <Header 
          player={player} 
          time={formatTime(timer)} 
          onOpenShop={() => setGameState(GameState.SHOP)}
          onOpenInstructions={() => setShowInstructions(true)}
        />
      )}

      <main className="container mx-auto px-4 py-8">
        {gameState === GameState.START && (
          <StartScreen onStart={handleStart} />
        )}

        {gameState === GameState.CHARACTER_CREATION && player && (
          <CharacterCreation level={player.level} onSelect={handleRoleSelect} />
        )}

        {gameState === GameState.MAP && player && (
          <WorldMap 
            player={player} 
            onSelectMonster={startBattle} 
            onFinalBoss={() => setGameState(GameState.FINAL_BOSS)}
          />
        )}

        {gameState === GameState.BATTLE && player && activeMonster && (
          <Battle 
            player={player}
            monster={activeMonster} 
            onComplete={(victory) => handleBattleResult(victory, activeMonster.id)}
            onUpdatePlayer={(updates) => setPlayer({...player, ...updates})}
          />
        )}

        {gameState === GameState.SHOP && player && (
          <Shop 
            player={player} 
            onBack={() => setGameState(GameState.MAP)} 
            onPurchase={handlePurchase}
          />
        )}

        {gameState === GameState.FINAL_BOSS && player && (
          <FinalBoss 
            player={player} 
            boss={FINAL_BOSSES[player.level]}
            onVictory={() => setGameState(GameState.VICTORY)}
          />
        )}

        {gameState === GameState.VICTORY && player && (
          <div className="max-w-4xl mx-auto flex flex-col items-center justify-center space-y-12 py-20 animate-fade-in">
             <div className="text-center space-y-4">
                <h1 className="text-8xl text-yellow-500 drop-shadow-[0_0_20px_rgba(234,179,8,0.4)] font-pirata">¡VICTORIA ABSOLUTA!</h1>
                <p className="text-3xl text-amber-100/80">Has liberado a {player.level} de sus pesadillas.</p>
                <p className="text-xl font-mono text-amber-500/60 tracking-widest">TIEMPO FINAL: {formatTime(timer)}</p>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-3xl">
                <div className="bg-slate-900/50 p-8 border-4 border-amber-900/30 rounded-xl text-center flex flex-col justify-between">
                   <h3 className="text-2xl text-white mb-4">¿Terminar Aventura?</h3>
                   <p className="text-amber-100/60 mb-8 italic">Has cumplido tu deber como {player.role}.</p>
                   <button 
                    onClick={() => window.location.reload()}
                    className="w-full py-4 bg-slate-800 text-white hover:bg-slate-700 transition-colors rounded uppercase font-bold"
                   >
                     SALIR / REINICIAR
                   </button>
                </div>

                {getNextLevel() && (
                  <div className="bg-amber-900/20 p-8 border-4 border-amber-600 rounded-xl text-center flex flex-col justify-between animate-pulse-slow">
                     <h3 className="text-2xl text-yellow-500 mb-4 font-bold">PRÓXIMO DESTINO</h3>
                     <div className="space-y-1 mb-6">
                        <p className="text-amber-100 text-xl font-bold uppercase">{LEVEL_ROLES[getNextLevel()!]}</p>
                        <p className="text-amber-100/50 text-sm italic">({getNextLevel()})</p>
                     </div>
                     <button 
                      onClick={advanceLevel}
                      className="w-full py-4 bg-amber-600 text-white hover:bg-amber-500 transition-all transform hover:scale-105 uppercase font-bold shadow-lg"
                     >
                       AVANZAR AL SIGUIENTE NIVEL
                     </button>
                  </div>
                )}
             </div>
          </div>
        )}
      </main>

      {showInstructions && (
        <Instructions onClose={() => setShowInstructions(false)} />
      )}
    </div>
  );
};

export default App;
