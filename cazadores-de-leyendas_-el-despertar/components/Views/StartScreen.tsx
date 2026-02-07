
import React, { useState } from 'react';
import { GameLevel } from '../../types';
import { LEVEL_ROLES } from '../../constants';

interface StartScreenProps {
  onStart: (name: string, level: GameLevel) => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  const [name, setName] = useState('');
  const [level, setLevel] = useState<GameLevel>(GameLevel.LEVEL_1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onStart(name, level);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-12 p-8 parchment rounded-lg border-8 border-amber-900/30">
      <h1 className="text-6xl text-center mb-4">Cazadores de Leyendas</h1>
      <p className="text-center italic mb-8 text-amber-900">El despertar de los mitos hispanos</p>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="space-y-2">
          <label className="block text-xl font-bold">Nombre del Cazador:</label>
          <input 
            type="text" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-4 bg-amber-50 border-2 border-amber-900 rounded focus:outline-none focus:ring-2 focus:ring-amber-700"
            placeholder="Introduce tu nombre..."
            required
          />
        </div>

        <div className="space-y-4">
          <label className="block text-xl font-bold">Selecciona tu Rol y Nivel:</label>
          <div className="grid grid-cols-1 gap-3">
            {Object.values(GameLevel).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevel(lvl)}
                className={`p-4 border-2 transition-all font-bold text-left flex justify-between items-center ${
                  level === lvl 
                  ? 'bg-amber-900 text-white border-amber-900 scale-102 shadow-lg' 
                  : 'bg-amber-100 text-amber-900 border-amber-700/30 hover:bg-amber-200'
                }`}
              >
                <span className="text-xl">{LEVEL_ROLES[lvl]}</span>
                <span className="text-sm italic">({lvl})</span>
              </button>
            ))}
          </div>
        </div>

        <button 
          type="submit"
          className="w-full py-4 bg-amber-950 text-amber-100 text-2xl font-bold hover:bg-amber-900 transition-colors medieval-border uppercase"
        >
          Iniciar Aventura
        </button>
      </form>
    </div>
  );
};

export default StartScreen;
