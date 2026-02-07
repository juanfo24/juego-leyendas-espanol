
import React from 'react';
import { Player, Monster } from '../../types';
import { MONSTERS, LEVEL_REGIONS } from '../../constants';

interface WorldMapProps {
  player: Player;
  onSelectMonster: (monster: Monster) => void;
  onFinalBoss: () => void;
}

const WorldMap: React.FC<WorldMapProps> = ({ player, onSelectMonster, onFinalBoss }) => {
  const monsters = MONSTERS[player.level] || [];
  const region = LEVEL_REGIONS[player.level];
  
  const allDefeated = monsters.every(m => 
    player.defeatedMonsters.includes(m.id) || player.failedMonsters.includes(m.id)
  );

  return (
    <div className="relative min-h-[600px] bg-slate-950 p-10 rounded-xl overflow-hidden shadow-2xl border-4 border-amber-900/10">
      <div className="absolute inset-0 opacity-10 pointer-events-none grayscale blur-sm">
        <img src="https://images.unsplash.com/photo-1501446529957-6226bd447c46?auto=format&fit=crop&w=1920&h=1080&q=80" alt="Map" className="w-full h-full object-cover" />
      </div>

      <div className="relative z-10 text-center mb-16">
        <h2 className="text-7xl text-amber-500 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] mb-2 font-pirata tracking-widest">Región: {region}</h2>
        <div className="h-1 w-32 bg-amber-900/50 mx-auto rounded-full mb-4"></div>
        <p className="text-xl text-amber-200/60 font-serif italic">Desentraña las leyendas para obtener las reliquias necesarias</p>
      </div>

      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {monsters.map((monster) => {
          const isDefeated = player.defeatedMonsters.includes(monster.id);
          const isFailed = player.failedMonsters.includes(monster.id);

          return (
            <div 
              key={monster.id}
              className={`group p-5 bg-slate-900/90 border-2 rounded-xl transition-all transform hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] ${
                isDefeated ? 'border-green-600 grayscale opacity-80' : 
                isFailed ? 'border-red-900 grayscale opacity-30 cursor-not-allowed' : 
                'border-amber-900 hover:border-amber-400 cursor-pointer shadow-xl'
              }`}
              onClick={() => (!isDefeated && !isFailed) && onSelectMonster(monster)}
            >
              <div className="relative h-48 mb-4 overflow-hidden rounded-lg border border-white/5 shadow-inner">
                 <img 
                  src={monster.image} 
                  alt={monster.name} 
                  className="w-full h-full object-cover grayscale contrast-125 group-hover:scale-110 transition-transform duration-700" 
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                 {isDefeated && (
                   <div className="absolute inset-0 bg-green-900/40 flex flex-col items-center justify-center animate-fade-in">
                     <i className="fas fa-check-circle text-5xl text-white mb-2 shadow-lg"></i>
                     <span className="text-[10px] font-bold text-white uppercase tracking-widest">Saturado</span>
                   </div>
                 )}
                 {isFailed && (
                   <div className="absolute inset-0 bg-red-950/60 flex flex-col items-center justify-center">
                     <i className="fas fa-times-circle text-5xl text-white mb-2"></i>
                     <span className="text-[10px] font-bold text-white uppercase tracking-widest">Perdido</span>
                   </div>
                 )}
              </div>
              <h3 className="text-2xl text-white mb-2 leading-tight font-pirata tracking-wider">{monster.name}</h3>
              
              {isDefeated ? (
                <div className="text-[10px] text-green-400 font-bold uppercase mt-2 bg-green-900/20 p-2 rounded border border-green-900/30 flex items-center justify-center gap-2">
                  <i className="fas fa-gem"></i> {monster.relicName}
                </div>
              ) : isFailed ? (
                <div className="text-[10px] text-red-500 font-bold uppercase mt-2 text-center italic">Escapó a las sombras</div>
              ) : (
                <button className="w-full mt-2 py-3 bg-amber-950 text-white text-xs font-bold hover:bg-amber-800 transition-colors uppercase tracking-[0.2em] font-pirata border border-amber-900/50">Investigar</button>
              )}
            </div>
          );
        })}

        {allDefeated && (
          <div className="col-span-full mt-16 p-10 bg-black/95 border-4 border-red-900 rounded-2xl text-center space-y-8 shadow-[0_0_50px_rgba(220,38,38,0.2)] animate-fade-in">
            <h3 className="text-6xl text-red-600 animate-pulse font-pirata tracking-[0.2em]">EL ABISMO SE ABRE</h3>
            <p className="text-xl text-amber-100 max-w-3xl mx-auto font-serif leading-relaxed italic">
              Has confrontado las sombras de {region}. Pero el mal absoluto se manifiesta ante ti. Tus manos desnudas no bastarán para herir a la deidad caída. 
              <span className="block mt-4 font-bold text-yellow-500 uppercase underline tracking-widest bg-yellow-900/10 p-4 rounded-lg border border-yellow-900/20 shadow-inner">
                ¡Advertencia! Sin armas ancestrales de la tienda, serás consumido por la oscuridad.
              </span>
            </p>
            <div className="flex justify-center gap-8">
              <button 
                onClick={onFinalBoss}
                className="px-16 py-5 bg-red-900 text-white font-bold text-3xl hover:bg-red-700 transition-all transform hover:scale-105 uppercase tracking-widest font-pirata shadow-[0_10px_40px_rgba(153,27,27,0.4)] border-2 border-red-600"
              >
                Cruzar el Umbral
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WorldMap;
