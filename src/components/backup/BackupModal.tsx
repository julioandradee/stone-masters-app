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
      <div className="p-5 space-y-4">
        {/* Status do Save Atual */}
        <div className="p-4 rounded-xl border bg-stone-surface border-stone-border space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>Treinador Atual:</span>
            <span className="font-semibold text-white">{trainer.name || 'Sem nome'}</span>
          </div>
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>Monstros na Equipe:</span>
            <span className="font-semibold text-stone-sky">{team.length} de 6 slots</span>
          </div>
          <div className="flex items-center justify-between text-xs text-slate-300 pt-2 border-t border-stone-border">
            <span>Última Gravação:</span>
            <span className="font-mono text-[11px] text-emerald-400">{formattedDate}</span>
          </div>
        </div>

        {/* Exportar Backup */}
        <div className="space-y-1.5">
          <button
            onClick={exportBackup}
            className="w-full flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl btn-action-primary text-xs"
          >
            <Download className="w-4 h-4 stroke-[2.5]" />
            <span>Baixar Arquivo de Save (.json)</span>
          </button>
          <p className="text-[11px] text-slate-400 text-center">
            Gera um arquivo com seu perfil e equipe para guardar no seu computador ou celular.
          </p>
        </div>

        {/* Importar Backup */}
        <div className="space-y-1.5 pt-2 border-t border-stone-border">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept=".json"
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-full flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl bg-stone-surface hover:bg-stone-elevated border border-stone-border hover:border-stone-sky text-white font-title font-bold text-xs uppercase tracking-wider transition-all active:scale-[0.99] smooth-interactive"
          >
            <Upload className="w-4 h-4 text-stone-sky stroke-[2.5]" />
            <span>Restaurar Save de Arquivo</span>
          </button>
          <p className="text-[11px] text-slate-400 text-center">
            Selecione um arquivo de save exportado anteriormente para recuperar toda a sua ficha.
          </p>
        </div>

        {/* Resetar Dados */}
        <div className="pt-2 border-t border-stone-border">
          {!confirmReset ? (
            <button
              onClick={() => setConfirmReset(true)}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-rose-950/30 text-xs font-title font-bold uppercase tracking-wider transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Restaurar Padrões Iniciais</span>
            </button>
          ) : (
            <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-800/60 space-y-2">
              <div className="flex items-center gap-2 text-rose-300 text-xs font-semibold">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>Deseja resetar todos os dados? O save atual será perdido.</span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    resetAll();
                    setConfirmReset(false);
                    onClose();
                  }}
                  className="flex-1 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-colors"
                >
                  Sim, Resetar
                </button>
                <button
                  onClick={() => setConfirmReset(false)}
                  className="flex-1 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs font-medium transition-colors"
                >
                  Cancelar
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};
