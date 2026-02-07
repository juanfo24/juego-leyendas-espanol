
import React from 'react';

const Instructions: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="parchment max-w-2xl w-full p-10 rounded-lg max-h-[90vh] overflow-y-auto border-8 border-amber-900/40 relative shadow-2xl">
        <button onClick={onClose} className="absolute top-4 right-4 text-4xl hover:text-red-900 transition-colors">&times;</button>
        
        <h2 className="text-4xl text-center mb-6">Guía del Cazador / Hunter's Guide</h2>

        <div className="space-y-8 divide-y divide-amber-900/20">
          <section className="space-y-2">
            <h3 className="font-bold text-xl">Objetivo / Goal</h3>
            <p><strong>ES:</strong> Explora las leyendas hispanas, derrota a los monstruos respondiendo preguntas y obtén reliquias para enfrentar al jefe final.</p>
            <p><strong>EN:</strong> Explore Hispanic legends, defeat monsters by answering questions, and collect relics to face the final boss.</p>
          </section>

          <section className="space-y-2 pt-4">
            <h3 className="font-bold text-xl">Combate / Battle</h3>
            <p><strong>ES:</strong> Primero lee el relato y responde la pregunta de comprensión. Si fallas, tendrás una segunda oportunidad con gramática. Si fallas ambas, el monstruo escapará.</p>
            <p><strong>EN:</strong> First read the story and answer the comprehension question. If you fail, you get a second chance with grammar. If you fail both, the monster escapes.</p>
          </section>

          <section className="space-y-2 pt-4">
            <h3 className="font-bold text-xl">Recursos / Resources</h3>
            <p><strong>ES:</strong> Las <strong>reliquias</strong> sirven para comprar armas poderosas en la tienda. Las <strong>monedas</strong> te permiten traducir palabras difíciles durante el combate.</p>
            <p><strong>EN:</strong> <strong>Relics</strong> are used to buy powerful weapons in the shop. <strong>Coins</strong> allow you to translate difficult words during battle.</p>
          </section>

          <section className="space-y-2 pt-4">
            <h3 className="font-bold text-xl">Jefe Final / Final Boss</h3>
            <p><strong>ES:</strong> Necesitarás todas las armas para hacer el daño máximo. Si no las tienes, tendrás que esforzarte más corrigiendo frases.</p>
            <p><strong>EN:</strong> You'll need all weapons to deal maximum damage. If you don't have them, you'll have to work harder by correcting sentences.</p>
          </section>
        </div>

        <button 
          onClick={onClose}
          className="w-full mt-10 py-4 bg-amber-950 text-white font-bold hover:bg-amber-900 transition-colors uppercase"
        >
          ¡He Entendido! / I Understand!
        </button>
      </div>
    </div>
  );
};

export default Instructions;
