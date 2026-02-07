
import React from 'react';
import { Player } from '../../types';
import { WEAPONS } from '../../constants';

interface ShopProps {
  player: Player;
  onBack: () => void;
  onPurchase: (type: 'weapon' | 'coin', itemId: string, cost: number) => void;
}

const Shop: React.FC<ShopProps> = ({ player, onBack, onPurchase }) => {
  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-20 animate-fade-in">
      <div className="flex justify-between items-center border-b border-amber-900/30 pb-6">
        <h1 className="text-7xl text-amber-500 font-pirata tracking-widest">La Guarida del Mercader</h1>
        <button 
          onClick={onBack}
          className="px-8 py-3 bg-slate-800 border border-slate-600 hover:bg-slate-700 hover:border-amber-700 transition-all rounded-lg uppercase font-bold tracking-widest flex items-center shadow-lg"
        >
          <i className="fas fa-arrow-left mr-3"></i>Volver al Mapa
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="space-y-8">
          <h2 className="text-4xl text-white font-pirata border-b border-amber-900/20 pb-2 tracking-wider uppercase">Armas Ancestrales</h2>
          <div className="space-y-6">
            {WEAPONS.map((weapon) => {
              const alreadyOwned = player.weapons.includes(weapon.id);
              const canAfford = player.relics >= weapon.relicCost;

              return (
                <div key={weapon.id} className="bg-slate-900/90 p-8 border-2 border-amber-900/30 flex gap-8 items-center rounded-2xl relative overflow-hidden group hover:border-amber-500 transition-all shadow-xl backdrop-blur-sm">
                  <div className="absolute top-0 right-0 bg-red-900/90 px-6 py-2 text-xs font-bold text-white uppercase tracking-[0.2em] font-pirata shadow-lg rounded-bl-xl border-l border-b border-red-700">
                    Daño: {weapon.damage}
                  </div>
                  <div className="shrink-0 w-32 h-32 rounded-xl overflow-hidden border-2 border-amber-900/50 shadow-inner">
                    <img 
                      src={weapon.image} 
                      alt={weapon.name} 
                      className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:scale-125" 
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-3xl text-amber-100 font-pirata tracking-wide mb-1">{weapon.name}</h3>
                    <p className="text-base text-amber-100/60 mb-5 italic font-serif leading-relaxed">{weapon.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-blue-400 font-bold bg-blue-900/10 px-3 py-1 rounded-full border border-blue-900/20">
                        <i className="fas fa-gem mr-2"></i>Coste: {weapon.relicCost}
                      </div>
                      {alreadyOwned ? (
                        <span className="flex items-center text-green-500 font-bold uppercase tracking-widest text-sm">
                          <i className="fas fa-check-circle mr-2"></i>Adquirido
                        </span>
                      ) : (
                        <button 
                          onClick={() => onPurchase('weapon', weapon.id, weapon.relicCost)}
                          disabled={!canAfford}
                          className="px-8 py-3 bg-amber-900 text-white disabled:opacity-30 disabled:grayscale rounded-xl hover:bg-amber-700 transition-all transform hover:scale-105 active:scale-95 uppercase font-bold tracking-widest font-pirata shadow-xl border border-amber-600"
                        >
                          Comprar
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-8">
          <h2 className="text-4xl text-white font-pirata border-b border-amber-900/20 pb-2 tracking-wider uppercase">Cambio de Divisas</h2>
          <div className="bg-slate-900/80 p-12 border-2 border-amber-900/30 rounded-2xl text-center space-y-10 shadow-2xl backdrop-blur-sm">
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-yellow-500/10 blur-2xl rounded-full"></div>
              <i className="fas fa-exchange-alt text-7xl text-yellow-600 relative drop-shadow-glow"></i>
            </div>
            <div className="space-y-4">
              <h3 className="text-4xl text-white font-pirata uppercase tracking-widest">Bolsa de Monedas de Oro</h3>
              <p className="text-amber-100/70 font-serif italic text-lg leading-relaxed max-w-sm mx-auto">¿Necesitas traducir los antiguos dialectos? Canjea una de tus reliquias por el brillo del oro.</p>
            </div>
            <div className="flex flex-col items-center gap-8">
              <div className="flex items-center gap-6 text-3xl font-bold bg-black/40 p-6 rounded-2xl border border-amber-900/20 shadow-inner">
                <span className="text-blue-400 flex items-center"><i className="fas fa-gem mr-3"></i>1</span>
                <i className="fas fa-arrow-right text-amber-900/50"></i>
                <span className="text-yellow-500 flex items-center"><i className="fas fa-coins mr-3"></i>5</span>
              </div>
              <button 
                onClick={() => onPurchase('coin', 'gold', 1)}
                disabled={player.relics < 1}
                className="w-full py-6 bg-yellow-900 text-white disabled:opacity-30 disabled:grayscale font-bold uppercase tracking-[0.2em] font-pirata hover:bg-yellow-800 transition-all transform hover:scale-105 active:scale-95 text-2xl shadow-2xl border-2 border-yellow-700"
              >
                Efectuar Canje
              </button>
            </div>
            <p className="text-[10px] text-amber-500/40 uppercase tracking-widest">El mercader no acepta devoluciones</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
