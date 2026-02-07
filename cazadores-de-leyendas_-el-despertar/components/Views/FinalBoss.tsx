
import React, { useState, useEffect, useMemo } from 'react';
import { Player, Monster, Weapon, GameLevel } from '../../types';
import { WEAPONS } from '../../constants';

interface FinalBossProps {
  player: Player;
  boss: Monster;
  onVictory: () => void;
}

const FinalBoss: React.FC<FinalBossProps> = ({ player, boss, onVictory }) => {
  const [health, setHealth] = useState(100);
  const [currentChallengeIdx, setCurrentChallengeIdx] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [message, setMessage] = useState('La bestia final te acecha. ¡Usa tus armas ancestrales!');
  const [isRecharging, setIsRecharging] = useState(false);
  const [spentWeapons, setSpentWeapons] = useState<string[]>([]);

  const challengesByLevel: Record<GameLevel, any[]> = useMemo(() => ({
    [GameLevel.LEVEL_1]: [
      { type: 'REORDER', sentence: 'mañana / iré / al / bosque', correct: 'mañana iré al bosque', hint: 'Presente y Futuro Simple' },
      { type: 'CORRECT', sentence: 'Yo tiene mucha hambre', correct: 'Yo tengo mucha hambre', hint: 'Conjugación Básica' },
      { type: 'REORDER', sentence: 'es / el / monstruo / grande', correct: 'el monstruo es grande', hint: 'Adjetivos' }
    ],
    [GameLevel.LEVEL_2]: [
      { type: 'CORRECT', sentence: 'Ayer yo ir al mercado', correct: 'Ayer yo fui al mercado', hint: 'Pretérito Indefinido' },
      { type: 'REORDER', sentence: 'estaba / cuando / llegué / durmiendo', correct: 'cuando llegué estaba durmiendo', hint: 'Imperfecto + Gerundio' },
      { type: 'CORRECT', sentence: 'Ella me lo dio ayer a yo', correct: 'Ella me lo dio ayer a mí', hint: 'Pronombres de Objeto' }
    ],
    [GameLevel.LEVEL_3]: [
      { type: 'CORRECT', sentence: 'Espero que él viene pronto', correct: 'Espero que él venga pronto', hint: 'Presente de Subjuntivo' },
      { type: 'REORDER', sentence: 'hubiera / si / sabido / yo / ido / habría', correct: 'si hubiera sabido habría ido', hint: 'Condicional Compuesto' },
      { type: 'CORRECT', sentence: 'Le dije que me lo diera a él', correct: 'Le dije que se lo diera a él', hint: 'Pronombres Combinados' }
    ],
    [GameLevel.LEVEL_4]: [
      { type: 'CORRECT', sentence: 'No creo que haya sido verdad si no lo vería', correct: 'No creo que haya sido verdad si no lo hubiera visto', hint: 'Pluscuamperfecto de Subjuntivo' },
      { type: 'REORDER', sentence: 'puesto / que / se / ha / demostrado / inútil / es', correct: 'puesto que se ha demostrado es inútil', hint: 'Conectores Lógicos' },
      { type: 'CORRECT', sentence: 'Habiendo llegado tarde, el tren se fue', correct: 'Habiendo llegado tarde, perdí el tren', hint: 'Estructuras con Participio/Gerundio' }
    ]
  }), []);

  const challenges = challengesByLevel[player.level];

  const playerWeaponsData = WEAPONS.filter(w => player.weapons.includes(w.id));
  const hasNoWeapons = playerWeaponsData.length === 0;

  const handleWeaponAttack = (weapon: Weapon) => {
    if (isRecharging) return;

    const damage = weapon.damage;
    setHealth(prev => Math.max(0, prev - damage));
    
    const newSpent = [...spentWeapons, weapon.id];
    setSpentWeapons(newSpent);

    if (newSpent.length === playerWeaponsData.length) {
      setMessage(`¡Has agotado tu arsenal! Debes superar un reto de ${player.level} para recargar.`);
      setIsRecharging(true);
    } else {
      setMessage(`¡Golpe directo con ${weapon.name}! La bestia ruge de dolor.`);
    }
  };

  const handleChallengeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const current = challenges[currentChallengeIdx];
    
    if (userInput.toLowerCase().trim() === current.correct.toLowerCase()) {
      if (hasNoWeapons) {
        setHealth(prev => Math.max(0, prev - 2)); // Reduced damage without weapons to keep balance (Max weapon is now 20)
        setMessage('¡Tu conocimiento hiere a la bestia!');
      } else {
        setMessage('¡Armas recargadas con el poder del lenguaje!');
        setSpentWeapons([]); 
        setIsRecharging(false);
      }
      setUserInput('');
      setCurrentChallengeIdx(prev => (prev + 1) % challenges.length);
    } else {
      setMessage('La bestia se fortalece con tu error. ¡Inténtalo de nuevo!');
    }
  };

  useEffect(() => {
    if (health <= 0) {
      setTimeout(() => onVictory(), 1000);
    }
  }, [health, onVictory]);

  useEffect(() => {
    if (hasNoWeapons) {
      setIsRecharging(true);
      setMessage('¡Sin armas! Deberás invocar conjuros de nivel ' + player.level + ' para atacar.');
    }
  }, [hasNoWeapons, player.level]);

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <div className="text-center">
        <h1 className="text-7xl text-red-600 drop-shadow-[0_0_15px_rgba(220,38,38,0.8)] mb-2 animate-pulse font-pirata uppercase tracking-widest">
          {boss.name}
        </h1>
        <p className="text-2xl text-amber-200/60 uppercase tracking-[0.4em] font-pirata">{boss.region}</p>
      </div>

      <div className="relative max-w-2xl mx-auto">
        <div className="w-full h-10 bg-slate-900 border-2 border-slate-700 rounded-full overflow-hidden shadow-[0_0_20px_rgba(0,0,0,0.5)]">
          <div 
            className="h-full bg-gradient-to-r from-red-900 via-red-600 to-red-400 transition-all duration-700 ease-out shadow-[0_0_15px_rgba(239,68,68,0.5)]"
            style={{ width: `${health}%` }}
          />
        </div>
        <div className="absolute -top-12 right-0 text-red-500 font-bold font-mono text-3xl drop-shadow-lg">
          ESTADO: {health}%
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="relative group bg-slate-950 p-4 rounded-xl border-4 border-red-900/40 shadow-inner">
          <div className="relative overflow-hidden rounded-lg shadow-2xl grayscale contrast-125 hover:grayscale-0 transition-all duration-1000">
            <img 
              src={boss.image} 
              alt={boss.name} 
              className={`w-full h-[550px] object-cover transition-all duration-1000 ${health < 30 ? 'animate-vibrate scale-105' : ''}`} 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80"></div>
            <div className="absolute bottom-10 left-10 right-10">
              <h3 className="text-4xl text-red-500 font-bold mb-3 uppercase tracking-tighter drop-shadow-[0_2px_4px_rgba(0,0,0,1)] font-pirata">{boss.name}</h3>
              <p className="text-amber-100/90 text-lg italic leading-relaxed bg-black/80 p-6 rounded-lg border border-red-900/40 backdrop-blur-md font-serif">
                {boss.story}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900/95 p-10 border-4 border-amber-900/40 rounded-xl shadow-2xl backdrop-blur-lg">
            <div className="text-center mb-10 p-6 bg-black/60 border border-red-900/30 rounded-xl min-h-[100px] flex items-center justify-center shadow-inner">
              <p className="text-2xl text-amber-100 italic font-serif">"{message}"</p>
            </div>

            {isRecharging || hasNoWeapons ? (
              <div className="space-y-8 animate-fade-in">
                <div className="flex justify-between items-center">
                  <span className="text-amber-500 font-bold uppercase text-sm tracking-widest border-b border-amber-500/30 pb-1">{challenges[currentChallengeIdx].hint}</span>
                  {hasNoWeapons && <span className="px-2 py-1 bg-red-900/40 text-red-400 text-[10px] font-bold uppercase rounded border border-red-900/30">Poder de la Mente</span>}
                </div>
                
                <div className="p-10 bg-black border-2 border-amber-900 text-3xl text-center font-bold tracking-widest rounded-xl text-white font-mono shadow-inner border-double">
                  {challenges[currentChallengeIdx].sentence}
                </div>

                <form onSubmit={handleChallengeSubmit} className="space-y-6">
                  <input 
                    type="text"
                    autoFocus
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    className="w-full p-6 bg-slate-950 border-2 border-amber-900/50 rounded-xl focus:border-amber-400 focus:outline-none text-2xl text-center text-amber-100 font-serif placeholder:text-slate-800"
                    placeholder="Traduce o corrige la frase..."
                  />
                  <button 
                    type="submit"
                    className="w-full py-6 bg-red-900 hover:bg-red-700 text-white font-bold text-3xl transition-all shadow-[0_10px_20px_rgba(0,0,0,0.5)] uppercase tracking-[0.2em] font-pirata active:scale-95"
                  >
                    {hasNoWeapons ? '¡ATAQUE MENTAL!' : '¡CANALIZAR ENERGÍA!'}
                  </button>
                </form>
              </div>
            ) : (
              <div className="space-y-8">
                <h3 className="text-amber-500 font-bold uppercase tracking-[0.3em] text-center mb-6 text-xl border-b border-amber-900/20 pb-2">Armas Ancestrales</h3>
                <div className="grid grid-cols-2 gap-8">
                  {playerWeaponsData.map(weapon => {
                    const isSpent = spentWeapons.includes(weapon.id);
                    return (
                      <button
                        key={weapon.id}
                        onClick={() => handleWeaponAttack(weapon)}
                        disabled={isSpent}
                        className={`group relative p-6 border-2 rounded-2xl transition-all flex flex-col items-center space-y-4 shadow-xl ${
                          isSpent 
                          ? 'border-slate-800 bg-slate-950 grayscale opacity-30 cursor-not-allowed scale-95' 
                          : 'border-amber-900 bg-amber-950/20 hover:border-red-500 hover:bg-red-950/20 hover:-translate-y-2'
                        }`}
                      >
                        <div className="w-24 h-24 rounded-full border-2 border-amber-900/50 overflow-hidden bg-black shadow-inner">
                          <img src={weapon.image} alt={weapon.name} className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700 grayscale" />
                        </div>
                        <span className="text-white font-bold uppercase text-xs tracking-widest text-center font-pirata">{weapon.name}</span>
                        {!isSpent && <div className="text-red-500 text-xs font-bold tracking-tighter">POTENCIA: {weapon.damage}</div>}
                        {isSpent && <div className="text-slate-600 text-[10px] font-bold uppercase">Agotada</div>}
                      </button>
                    );
                  })}
                </div>
                <div className="text-center text-slate-500 text-xs italic bg-black/20 p-3 rounded-lg border border-slate-800/50">
                  <i className="fas fa-info-circle mr-2"></i>
                  Las armas requieren energía lingüística para volver a manifestarse tras su uso.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinalBoss;
