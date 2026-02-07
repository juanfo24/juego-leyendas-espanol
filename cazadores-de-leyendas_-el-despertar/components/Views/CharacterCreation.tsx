
import React from 'react';
import { GameLevel } from '../../types';
import { LEVEL_ROLES } from '../../constants';

interface CharacterCreationProps {
  level: GameLevel;
  onSelect: (role: string) => void;
}

const CharacterCreation: React.FC<CharacterCreationProps> = ({ level, onSelect }) => {
  const role = LEVEL_ROLES[level];
  
  const descriptions: Record<GameLevel, string> = {
    [GameLevel.LEVEL_1]: "Un joven entusiasta que busca aprender los secretos de las leyendas básicas. Especialista en reconocimiento.",
    [GameLevel.LEVEL_2]: "Silencioso y observador. Entrenado para ver lo que otros ignoran en los bosques de Centroamérica.",
    [GameLevel.LEVEL_3]: "Experto en mitología andina y amazónica. Su misión es proteger los artefactos antiguos.",
    [GameLevel.LEVEL_4]: "Aquel que ha dominado todas las historias y conoce los hechizos de los rincones más profundos."
  };

  return (
    <div className="max-w-4xl mx-auto text-center space-y-12 py-10">
      <h1 className="text-5xl text-amber-400">Selección de Rol</h1>
      <p className="text-xl text-amber-100/80">Para el nivel {level}, tu destino es ser:</p>

      <div className="bg-slate-900 p-8 medieval-border max-w-lg mx-auto transform hover:scale-105 transition-transform">
        <div className="w-32 h-32 mx-auto bg-amber-900/30 rounded-full flex items-center justify-center border-4 border-amber-700 mb-6">
          <i className={`fas ${level === GameLevel.LEVEL_1 ? 'fa-user-ninja' : 'fa-skull'} text-5xl text-amber-500`}></i>
        </div>
        <h2 className="text-4xl text-white mb-4">{role}</h2>
        <p className="text-amber-100/70 italic mb-8">{descriptions[level]}</p>
        
        <button 
          onClick={() => onSelect(role)}
          className="w-full py-4 bg-red-900 hover:bg-red-800 text-white font-bold text-xl uppercase tracking-widest transition-colors"
        >
          Aceptar Destino
        </button>
      </div>
    </div>
  );
};

export default CharacterCreation;
