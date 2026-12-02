import React, { useRef, useState, useEffect } from 'react';
import { useGame } from '../../context/GameContext';
import { FolderUp, Play, Sparkles, Compass, ArrowRight } from 'lucide-react';
import guacheTexture from '../../../assets/guache-texture.jpg';

interface SplashScreenProps {
  onStart: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onStart }) => {
  const { trainer, team, importBackup, startCleanGame } = useGame();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showOptions, setShowOptions] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowOptions(true);
    }, 550);
    return () => clearTimeout(timer);
  }, []);

  const handleStartClean = () => {
    startCleanGame();
    onStart();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const content = event.target?.result as string;
      if (content) {
        const success = await importBackup(content);
        if (success) {
          onStart();
        }
      }
    };
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="fixed inset-0 z-50 cfp-hero-dark flex flex-col justify-between overflow-y-auto selection:bg-stone-orange selection:text-white">
      {/* Overlay de textura de guache em escala de cinza */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center grayscale contrast-125 opacity-35 mix-blend-overlay pointer-events-none"
        style={{ backgroundImage: `url(${guacheTexture})` }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-10 pointer-events-none"
      // style={{ backgroundImage: "url('./Grid.png')", backgroundSize: '360px' }}
      />

      {/* Top Bar Status */}
      <div className="relative z-10 p-4 sm:p-6 flex justify-between items-center text-xs text-slate-300">
        <span className="cfp-skew inline-flex items-center gap-1.5 bg-stone-surface/90 border border-stone-border px-3 py-1 rounded-sm">
          <span className="cfp-unskew flex items-center gap-1.5 font-title font-black tracking-wider text-blue-100 uppercase">
            <Compass className="w-3.5 h-3.5 text-stone-orange" />
            <span>Região de Joia</span>
          </span>
        </span>
        <span className="cfp-skew bg-stone-orange px-2.5 py-0.5 rounded-sm font-mono font-black text-white text-xs">
          <span className="cfp-unskew block">v0.1</span>
        </span>
      </div>

      {/* Hero Center com Logo Animado */}
      <div className="relative z-10 max-w-md mx-auto w-full px-6 py-8 flex flex-col items-center text-center my-auto">
        <div className="relative mb-5 animate-fade-up">
          <img
            src="./logo-stone.png"
            alt="Stone Masters"
            className="w-72 sm:w-84 md:w-96 max-w-full h-auto object-contain contrast-125 filter drop-shadow-[0_16px_32px_rgba(0,0,0,0.75)] hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Badge do Bestiário */}
        <div className="inline-flex items-center px-4 py-1.5 rounded-sm border-stone-borderLight text-sky-50 text-xs font-title font-black tracking-widest uppercase mb-3 animate-fade-up">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-stone-orange" />
            <span>Bestiário & Atlas de Aventura</span>
          </span>
        </div>

        <p className="text-xs sm:text-sm text-slate-300 max-w-xs leading-relaxed font-sans mb-2">
          Explore os biomas ancestrais, monte sua equipe e descubra os segredos dos monstros da{' '}
          <span className="text-stone-sky font-bold">Região de Joia</span>.
        </p>

        {showOptions ? (
          <div className="w-full max-w-xs sm:max-w-sm space-y-3 pt-4 animate-fade-up">
            <button
              type="button"
              onClick={handleStartClean}
              className="w-full cfp-cta-skew flex items-center justify-center gap-2.5 py-3.5 px-6 btn-action-primary italic text-white font-title font-black text-sm uppercase tracking-widest shadow-xl hover:scale-[1.02] transition-all active:scale-[0.98] cursor-pointer"
            >
              <Play className="w-4 h-4 fill-white stroke-[2.5]" />
              <span>Iniciar</span>
            </button>

            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept=".json"
              className="hidden"
            />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full cfp-cta-skew flex items-center justify-center gap-2.5 py-3.5 px-6 bg-stone-surface hover:bg-stone-elevated border border-stone-border hover:border-stone-sky text-white font-title font-black uppercase tracking-wider text-xs shadow-lg hover:scale-[1.01] transition-all active:scale-[0.98] cursor-pointer"
            >
              <FolderUp className="w-4 h-4 text-stone-sky" />
              <span>Carregar Save (.json)</span>
            </button>

            {trainer.name && (
              <button
                type="button"
                onClick={onStart}
                className="pt-2 text-xs text-stone-sky/85 hover:text-stone-sky transition-colors flex items-center justify-center gap-1 mx-auto group cursor-pointer"
              >
                <span>
                  Continuar save de <strong>{trainer.name}</strong> ({team.length} monstros)
                </span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            )}
          </div>
        ) : (
          <div className="h-32 flex items-center justify-center text-xs text-slate-400 font-mono">
            Carregando opções...
          </div>
        )}
      </div>

      {/* Bottom Footer Info */}
      <div className="relative z-10 p-4 text-center text-[11px] text-slate-400 font-mono">
        Stone Masters App • Gerenciador RPG de Equipes & Catálogo
      </div>
    </div>
  );
};
