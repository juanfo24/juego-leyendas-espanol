
import React, { useState, useMemo } from 'react';
import { Player, Monster } from '../../types';
import { translateWord } from '../../services/gemini';

interface BattleProps {
  player: Player;
  monster: Monster;
  onComplete: (victory: boolean) => void;
  onUpdatePlayer: (updates: Partial<Player>) => void;
}

const Battle: React.FC<BattleProps> = ({ player, monster, onComplete, onUpdatePlayer }) => {
  const [phase, setPhase] = useState<'READING' | 'GRAMMAR' | 'RESULT'>('READING');
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [translatedWords, setTranslatedWords] = useState<Record<number, string>>({});
  const [isTranslating, setIsTranslating] = useState(false);
  const [wasCorrect, setWasCorrect] = useState(false);

  // Procesar el texto para que cada palabra sea clicable
  const words = useMemo(() => {
    return monster.story.split(/(\s+)/).map((part, index) => {
      // Solo las palabras (no espacios o puntuación sola) son clicables
      const isWord = /[a-zA-ZáéíóúÁÉÍÓÚñÑ]/.test(part);
      return { text: part, isWord, id: index };
    });
  }, [monster.story]);

  const handleWordClick = async (wordId: number, wordText: string) => {
    if (player.coins < 1 || isTranslating || translatedWords[wordId]) return;

    setIsTranslating(true);
    // Limpiar caracteres de puntuación para la traducción
    const cleanWord = wordText.replace(/[^\wáéíóúÁÉÍÓÚñÑ]/g, '');
    
    try {
      onUpdatePlayer({ coins: player.coins - 1 });
      const res = await translateWord(cleanWord);
      setTranslatedWords(prev => ({
        ...prev,
        [wordId]: res
      }));
    } catch (error) {
      console.error("Error traduciendo:", error);
    } finally {
      setIsTranslating(false);
    }
  };

  const currentQuestion = phase === 'READING' ? monster.readingQuestion : monster.grammarQuestion;

  const handleNext = () => {
    if (selectedOption === null) return;

    const isCorrect = selectedOption === currentQuestion.correctIndex;

    if (phase === 'READING') {
      if (isCorrect) {
        setWasCorrect(true);
        setPhase('RESULT');
      } else {
        setPhase('GRAMMAR');
        setSelectedOption(null);
      }
    } else {
      setWasCorrect(isCorrect);
      setPhase('RESULT');
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-4">
        <h2 className="text-5xl text-red-500 font-pirata">Combate: {monster.name}</h2>
        <div className="flex flex-col items-end">
           <div className="text-amber-500 text-xs uppercase tracking-tighter mb-1">
             <i className="fas fa-info-circle mr-1"></i> Clic para traducir (1 moneda)
           </div>
           <div className="bg-slate-900/80 px-4 py-2 rounded border border-amber-900/30 flex items-center gap-3">
              <i className="fas fa-coins text-yellow-500"></i>
              <span className="font-bold text-xl">{player.coins}</span>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-start">
        <div className="space-y-4">
          <div className="bg-slate-900 p-4 border-2 border-amber-900/30 rounded-lg shadow-2xl relative overflow-hidden group">
            <img 
              src={monster.image} 
              alt={monster.name} 
              className="w-full h-auto rounded shadow-xl grayscale contrast-125 brightness-75 group-hover:brightness-100 transition-all duration-1000" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          </div>
          
          <div className="parchment p-8 rounded-lg min-h-[400px] text-lg leading-relaxed shadow-inner border-2 border-amber-900/20 relative">
            <h4 className="font-bold border-b border-amber-900/30 mb-6 uppercase text-xs tracking-widest text-amber-900 flex justify-between">
              <span>Relato de la Leyenda</span>
              {isTranslating && <span className="animate-pulse text-red-800">Descifrando...</span>}
            </h4>
            <div className="max-h-[500px] overflow-y-auto pr-4 custom-scrollbar font-serif text-xl leading-loose">
              {words.map((item) => {
                const isTranslated = !!translatedWords[item.id];
                const displayText = isTranslated ? translatedWords[item.id] : item.text;
                
                return (
                  <span 
                    key={item.id}
                    onClick={() => item.isWord && handleWordClick(item.id, item.text)}
                    className={`inline-block transition-all duration-300 ${
                      item.isWord && !isTranslated ? 'cursor-pointer hover:bg-amber-900/10 hover:text-red-900 rounded px-0.5' : ''
                    } ${
                      isTranslated ? 'text-blue-800 font-bold decoration-blue-800/30 underline underline-offset-4' : ''
                    } ${isTranslating ? 'pointer-events-none opacity-80' : ''}`}
                  >
                    {displayText}
                  </span>
                );
              })}
            </div>
            <div className="mt-8 pt-4 border-t border-amber-900/10 text-[10px] text-amber-900/50 italic text-center uppercase tracking-widest">
              Las palabras en azul son traducciones reveladas
            </div>
          </div>
        </div>

        <div className="bg-slate-900/90 p-10 border-4 border-amber-900/50 rounded-xl shadow-2xl backdrop-blur-md sticky top-24">
          {phase !== 'RESULT' ? (
            <div className="space-y-8">
              <div className="space-y-2">
                <span className="text-amber-500 font-bold tracking-widest uppercase text-xs">
                  {phase === 'READING' ? 'Prueba de Comprensión' : 'Segunda Oportunidad: Gramática'}
                </span>
                <h3 className="text-3xl text-white font-bold font-pirata tracking-wide">{currentQuestion.text}</h3>
              </div>

              <div className="space-y-4">
                {currentQuestion.options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedOption(idx)}
                    className={`w-full p-6 text-left border-2 rounded-xl transition-all flex items-center group ${
                      selectedOption === idx 
                      ? 'bg-amber-900 border-amber-400 text-white translate-x-3 shadow-[0_0_20px_rgba(251,191,36,0.2)]' 
                      : 'border-slate-800 bg-slate-800/50 text-slate-400 hover:border-amber-900/50 hover:bg-slate-800'
                    }`}
                  >
                    <span className={`w-12 h-12 rounded-lg border-2 flex items-center justify-center mr-5 text-lg font-mono shrink-0 transition-colors ${
                      selectedOption === idx ? 'border-amber-400 text-amber-400' : 'border-slate-700 text-slate-600'
                    }`}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="text-xl">{option}</span>
                  </button>
                ))}
              </div>

              <button
                onClick={handleNext}
                disabled={selectedOption === null}
                className="w-full py-6 bg-red-950 text-white font-bold text-3xl font-pirata tracking-widest disabled:opacity-20 disabled:grayscale hover:bg-red-800 shadow-2xl transition-all active:scale-95 border-2 border-red-900"
              >
                {phase === 'READING' ? 'Confirmar Veredicto' : '¡Exorcizar!'}
              </button>
            </div>
          ) : (
            <div className="h-full py-16 flex flex-col items-center justify-center text-center space-y-12 animate-fade-in">
               {wasCorrect ? (
                 <>
                   <div className="w-40 h-40 bg-green-900/10 border-4 border-green-500/50 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(34,197,94,0.2)]">
                     <i className="fas fa-skull-crossbones text-7xl text-green-500 animate-bounce"></i>
                   </div>
                   <div className="space-y-3">
                     <h2 className="text-6xl text-green-500 font-pirata tracking-widest uppercase">¡Bestia Purificada!</h2>
                     <p className="text-2xl text-amber-100/80 font-serif italic">Has obtenido una reliquia ancestral:</p>
                     <div className="text-amber-400 font-bold text-3xl uppercase tracking-tighter bg-amber-900/20 py-2 px-6 rounded-lg border border-amber-500/30 inline-block shadow-inner">
                        {monster.relicName}
                     </div>
                   </div>
                   <button 
                    onClick={() => onComplete(true)}
                    className="px-16 py-5 bg-green-900 text-white font-bold text-2xl uppercase hover:bg-green-800 transition-all transform hover:scale-105 rounded-xl shadow-2xl font-pirata tracking-widest"
                   >
                     Continuar la Senda
                   </button>
                 </>
               ) : (
                 <>
                   <div className="w-40 h-40 bg-red-900/10 border-4 border-red-500/50 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(239,68,68,0.2)]">
                     <i className="fas fa-ghost text-7xl text-red-500 animate-pulse"></i>
                   </div>
                   <div className="space-y-3">
                     <h2 className="text-6xl text-red-600 font-pirata tracking-widest uppercase">¡Fuga Sombría!</h2>
                     <p className="text-2xl text-white/80 max-w-md font-serif italic mx-auto">La oscuridad te ha envuelto. Lograste escapar por poco, pero el monstruo se ha vuelto demasiado fuerte para un nuevo enfrentamiento.</p>
                   </div>
                   <button 
                    onClick={() => onComplete(false)}
                    className="px-16 py-5 bg-slate-900 text-red-500 font-bold text-2xl uppercase hover:bg-slate-800 transition-all rounded-xl shadow-2xl font-pirata tracking-widest border border-red-900/30"
                   >
                     Retirada Estratégica
                   </button>
                 </>
               )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Battle;
