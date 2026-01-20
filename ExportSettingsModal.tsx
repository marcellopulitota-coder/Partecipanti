
import React, { useState } from 'react';
import { X, Download, CheckCircle2 } from 'lucide-react';
import { Corsista, CorsistaField } from '../types';

interface ExportSettingsModalProps {
  onClose: () => void;
  onConfirm: (fields: CorsistaField[]) => void;
}

const ExportSettingsModal: React.FC<ExportSettingsModalProps> = ({ onClose, onConfirm }) => {
  const availableFields: { key: CorsistaField; label: string }[] = [
    { key: 'cognomeNome', label: 'Cognome e Nome' },
    { key: 'dataNascita', label: 'Data di Nascita' },
    { key: 'email', label: 'Indirizzo Mail' },
    { key: 'cellulare', label: 'N.ro Cellulare' },
    { key: 'luogoProvenienza', label: 'Luogo di Provenienza' },
    { key: 'titolo', label: 'Titolo' },
    { key: 'userName', label: 'User Name' },
    { key: 'password', label: 'Password' },
    { key: 'nroCorso', label: 'N.ro Corso' },
    { key: 'note', label: 'Note' },
  ];

  const [selectedFields, setSelectedFields] = useState<CorsistaField[]>(
    availableFields.map(f => f.key)
  );

  const toggleField = (field: CorsistaField) => {
    setSelectedFields(prev => 
      prev.includes(field) ? prev.filter(f => f !== field) : [...prev, field]
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl flex flex-col">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-800">Esporta in Excel</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>
        <div className="p-6">
          <p className="text-sm text-slate-500 mb-4">
            Seleziona i campi che vuoi includere nel file Excel.
          </p>
          <div className="grid grid-cols-2 gap-3 max-h-60 overflow-y-auto pr-2">
            {availableFields.map((field) => (
              <button
                key={field.key}
                onClick={() => toggleField(field.key)}
                className={`flex items-center gap-2 p-3 rounded-xl border transition-all text-left text-sm font-medium ${
                  selectedFields.includes(field.key)
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                <div className={`w-5 h-5 rounded-md flex items-center justify-center ${
                  selectedFields.includes(field.key) ? 'bg-emerald-500 text-white' : 'bg-slate-200'
                }`}>
                  {selectedFields.includes(field.key) && <CheckCircle2 className="w-4 h-4" />}
                </div>
                {field.label}
              </button>
            ))}
          </div>
        </div>
        <div className="p-6 border-t border-slate-100 flex gap-3">
          <button 
            onClick={() => onConfirm(selectedFields)}
            disabled={selectedFields.length === 0}
            className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl shadow-lg transition-all"
          >
            <Download className="w-5 h-5" />
            Genera Excel
          </button>
          <button 
            onClick={onClose}
            className="px-6 py-3 border border-slate-200 text-slate-600 font-semibold rounded-xl hover:bg-slate-50 transition-all"
          >
            Annulla
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExportSettingsModal;
