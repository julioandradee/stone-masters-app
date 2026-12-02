import React, { useRef, useState } from 'react';
import { useGame } from '../../context/GameContext';
import { Download, Upload, RefreshCw, AlertTriangle } from 'lucide-react';
import { Modal } from '../common/Modal';

interface BackupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BackupModal: React.FC<BackupModalProps> = ({ isOpen, onClose }) => {
  const { trainer, team, lastSavedAt, exportBackup, importBackup, resetAll } = useGame();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const content = event.target?.result as string;
      if (content) {
        const success = await importBackup(content);
        if (success) {
          onClose();
        }
      }
    };
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const formattedDate = lastSavedAt
    ? new Date(lastSavedAt).toLocaleString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : 'Nunca';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Gerenciador de Saves"
      subtitle="Backup e restauração da sua jornada"
      maxWidth="max-w-md"
    >
      <div className="p-4 sm:p-5 space-y-4">
        {/* Status do Save Atual */}
        <div className="cfp-tech-card p-4 rounded-xl space-y-2.5">
          <div className="flex items-center justify-between text-xs text-slate-600">
            <span className="font-semibold">Treinador Atual:</span>
            <span className="font-title font-black uppercase text-stone-darkest">
              {trainer.name || 'Sem nome'}
            </span>
          </div>
          <div className="flex items-center justify-between text-xs text-slate-600">
            <span className="font-semibold">Monstros na Equipe:</span>
            <span className="cfp-skew inline-block bg-stone-darkest px-2.5 py-0.5 rounded-sm">
              <span className="cfp-unskew block font-mono font-bold text-stone-sky">
                {team.length} / 6 slots
              </span>
            </span>
          </div>
          <div className="flex items-center justify-between text-xs text-slate-600 pt-2 border-t border-slate-200">
            <span className="font-semibold">Última Gravação:</span>
            <span className="font-mono font-bold text-[11px] text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded border border-emerald-300">
              {formattedDate}
            </span>
          </div>
        </div>

        {/* Exportar Backup */}
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={exportBackup}
            className="w-full cfp-cta-skew flex items-center justify-center gap-2.5 px-4 py-3 btn-action-primary italic text-xs tracking-wider cursor-pointer"
          >
            <Download className="w-4 h-4 stroke-[2.5]" />
            <span>Baixar Arquivo de Save (.json)</span>
          </button>
          <p className="text-[11px] text-slate-600 text-center">
            Gera um arquivo com seu perfil e equipe para guardar no seu computador ou celular.
          </p>
        </div>

        {/* Importar Backup */}
        <div className="space-y-1.5 pt-3 border-t border-slate-300">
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
            className="w-full cfp-cta-skew flex items-center justify-center gap-2.5 px-4 py-3 bg-stone-darkest hover:bg-stone-royal text-white font-title font-black italic text-xs uppercase tracking-wider shadow-md transition-all cursor-pointer"
          >
            <Upload className="w-4 h-4 text-stone-orange stroke-[2.5]" />
            <span>Restaurar Save de Arquivo</span>
          </button>
          <p className="text-[11px] text-slate-600 text-center">
            Selecione um arquivo de save exportado anteriormente para recuperar toda a sua ficha.
          </p>
        </div>

        {/* Resetar Dados */}
        <div className="pt-2 border-t border-slate-300">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-rose-700 hover:text-rose-800 hover:bg-rose-100/80 text-xs font-title font-black uppercase tracking-wider transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Restaurar Padrões Iniciais</span>
            </button>
          ) : (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-300 space-y-2.5 shadow-sm">
              <div className="flex items-center gap-2 text-rose-800 text-xs font-semibold">
                <AlertTriangle className="w-4 h-4 shrink-0 text-rose-600" />
                <span>Deseja resetar todos os dados? O save atual será perdido.</span>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    resetAll();
                    setConfirmReset(false);
                    onClose();
                  }}
                  className="flex-1 py-2 cfp-skew rounded-sm bg-rose-600 hover:bg-rose-500 text-white text-xs font-title font-black uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <span className="cfp-unskew block">Sim, Resetar</span>
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="flex-1 py-2 cfp-skew rounded-sm bg-stone-darkest hover:bg-stone-surface text-white text-xs font-title font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <span className="cfp-unskew block">Cancelar</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};
