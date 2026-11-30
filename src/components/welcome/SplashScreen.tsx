import React, { useRef, useState, useEffect } from 'react';
import { useGame } from '../../context/GameContext';
import { FolderUp, Play, Sparkles, Scroll, ArrowRight } from 'lucide-react';

interface SplashScreenProps {
  onStart: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onStart }) => {
  const { trainer, team, importBackup, startCleanGame } = useGame();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showOptions, setShowOptions] = useState(false);

  // Exibe as opções logo após a animação de entrada do logo (fade-up de ~600ms)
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
    <div className="fixed inset-0 z-50 bg-[#050C1E] flex flex-col justify-between overflow-y-auto selection:bg-[#20B0E0] selection:text-slate-950">
      {/* Background ambient lighting com textura de papel envelhecido em marca d'água */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10 pointer-events-none"
        style={{ backgroundImage: "url('./bg-papel.jpg')" }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,_var(--tw-gradient-stops))] from-blue-900/35 via-transparent to-transparent pointer-events-none" />

      {/* Top Bar Status */}
      <div className="relative z-10 p-4 sm:p-6 flex justify-between items-center text-xs text-slate-400">
        <span className="font-title font-black tracking-wider text-stone-sky uppercase flex items-center gap-1.5">
          <Scroll className="w-3.5 h-3.5 text-stone-sky" />
          Região de Joia
        </span>
        <span className="font-mono text-stone-sky/70 text-xs">v0.1</span>
      </div>

      {/* Hero Center com Logo Animado em Fade-Up e Opções */}
      <div className="relative z-10 max-w-md mx-auto w-full px-6 py-8 flex flex-col items-center text-center my-auto">
        {/* Logo Stone Masters com Animação Fade-Up */}
        <div className="relative mb-5 animate-fade-up">
          <img
            src="./logo-stone.png"
            alt="Stone Masters"
            className="w-72 sm:w-84 md:w-96 max-w-full h-auto object-contain filter drop-shadow-[0_16px_32px_rgba(0,0,0,0.7)] hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Badge do Bestiário */}
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-stone-surface border border-stone-border text-stone-sky text-xs font-title font-black tracking-widest uppercase shadow-lg shadow-stone-darkest/60 mb-3 animate-fade-up">
          <Sparkles className="w-3.5 h-3.5 text-stone-sky" />
          Bestiário & Atlas de Aventura
        </div>

        <p className="text-xs sm:text-sm text-slate-300 max-w-xs leading-relaxed font-sans mb-2">
          Explore os biomas ancestrais, monte sua equipe e descubra os segredos dos monstros da <span className="text-stone-sky font-bold">Região de Joia</span>.
        </p>

        {/* Opções exibidas logo após a animação do logo */}
        {showOptions ? (
          <div className="w-full max-w-xs sm:max-w-sm space-y-3 pt-4 animate-fade-up">
            {/* Opção 1: Iniciar (Perfil do Treinador e Equipe limpos) - Tom Laranja do Logo */}
            <button
              onClick={handleStartClean}
              className="w-full flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-2xl btn-action-primary text-white font-title font-black text-sm uppercase tracking-wider shadow-xl shadow-stone-darkest/70 hover:scale-[1.02] transition-all active:scale-[0.98]"
            >
              <Play className="w-4 h-4 fill-white stroke-[2.5]" />
              <span>Iniciar</span>
            </button>

            {/* Input escondido para upload de save .json */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept=".json"
              className="hidden"
            />

            {/* Opção 2: Carregar save */}
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-2xl bg-stone-surface hover:bg-stone-elevated border border-stone-border hover:border-stone-sky text-white font-title font-black uppercase tracking-wider text-xs shadow-lg hover:scale-[1.01] transition-all active:scale-[0.98]"
            >
              <FolderUp className="w-4 h-4 text-stone-sky" />
              <span>Carregar Save (.json)</span>
            </button>

            {/* Opção rápida de continuar caso já haja um save ativo no navegador */}
            {trainer.name && (
              <button
                onClick={onStart}
                className="pt-2 text-xs text-stone-sky/80 hover:text-stone-sky transition-colors flex items-center justify-center gap-1 mx-auto group"
              >
                <span>Continuar save de <strong>{trainer.name}</strong> ({team.length} monstros)</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            )}
          </div>
        ) : (
          <div className="h-32 flex items-center justify-center text-xs text-slate-500 font-mono">
            Carregando opções...
          </div>
        )}
      </div>

      {/* Bottom Footer Info */}
      <div className="relative z-10 p-4 text-center text-[11px] text-slate-500 font-mono">
        Stone Masters App • Gerenciador RPG de Equipes & Catálogo
      </div>
    </div>
  );
};
