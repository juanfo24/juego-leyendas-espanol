
import React from 'react';
import { Player } from '../../types';

interface HeaderProps {
  player: Player;
  time: string;
  onOpenShop: () => void;
  onOpenInstructions: () => void;
}

const Header: React.FC<HeaderProps> = ({ player, time, onOpenShop, onOpenInstructions }) => {
  return (
    <header className="sticky top-0 z-50 bg-slate-900/90 border-b border-amber-900/50 backdrop-blur-md px-6 py-4 flex justify-between items-center">
      <div className="flex items-center space-x-6">
        <div className="text-left">
          <p className="text-xs text-amber-500 uppercase tracking-widest">{player.role}</p>
          <h2 className="text-xl text-white">{player.name}</h2>
        </div>
        <div className="text-center bg-slate-800/50 px-4 py-1 rounded-full border border-amber-700/30">
          <span className="text-amber-200 text-sm font-mono"><i className="fas fa-clock mr-2"></i>{time}</span>
        </div>
      </div>

      <div className="flex items-center space-x-8">
        <div className="flex space-x-6 items-center">
          <div className="flex items-center group cursor-help" title="Monedas: Úsalas para traducir palabras">
             <i className="fas fa-coins text-yellow-500 mr-2 drop-shadow-glow animate-pulse"></i>
             <span className="text-xl font-bold">{player.coins}</span>
          </div>
          <div className="flex items-center group cursor-help" title="Reliquias: Cámbialas por armas en la tienda">
             <i className="fas fa-gem text-blue-400 mr-2 drop-shadow-glow"></i>
             <span className="text-xl font-bold">{player.relics}</span>
          </div>
        </div>
        
        <div className="flex space-x-2">
          <button 
            onClick={onOpenShop}
            className="p-2 px-4 bg-amber-900/30 hover:bg-amber-900/60 border border-amber-700 transition-all rounded"
          >
            <i className="fas fa-shopping-bag mr-2"></i>TIENDA
          </button>
          <button 
            onClick={onOpenInstructions}
            className="p-2 px-4 bg-blue-900/30 hover:bg-blue-900/60 border border-blue-700 transition-all rounded"
          >
            <i className="fas fa-question-circle"></i>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
