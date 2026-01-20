
import React from 'react';
import { Edit2, Mail, Phone, Calendar, User, Key } from 'lucide-react';
import { Corsista } from '../types';

interface ParticipantTableProps {
  data: Corsista[];
  onEdit: (c: Corsista) => void;
  onDelete: (id: string) => void;
}

const ParticipantTable: React.FC<ParticipantTableProps> = ({ data, onEdit, onDelete }) => {
  // Funzione per formattare la data nel formato Giorno/Mese/Anno
  const formatDate = (dateStr: string) => {
    if (!dateStr || dateStr === '00/00/0000' || dateStr === '*') return dateStr;
    
    // Se la data è nel formato YYYY-MM-DD (standard HTML5 date input)
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }
    
    // Altrimenti prova a interpretarla come data generica
    try {
      const d = new Date(dateStr);
      if (!isNaN(d.getTime())) {
        return d.toLocaleDateString('it-IT', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric'
        });
      }
    } catch (e) {
      return dateStr;
    }
    
    return dateStr;
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead className="bg-slate-50 border-b border-slate-200">
          <tr>
            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Anagrafica</th>
            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider hidden md:table-cell">Contatti</th>
            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider hidden lg:table-cell">Dettagli Corso</th>
            <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Azioni</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {data.map((item) => (
            <tr key={item.id} className="hover:bg-slate-50 transition-colors group">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">
                    {item.cognomeNome.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-blue-700">{item.cognomeNome}</div>
                    <div className="flex flex-col gap-0.5 mt-0.5">
                      <div className="text-[11px] text-slate-500 flex items-center gap-1 font-medium">
                        <User className="w-3 h-3" /> {item.userName}
                      </div>
                      <div className="text-[11px] text-blue-500 flex items-center gap-1 font-mono bg-blue-50/50 px-1 rounded">
                        <Key className="w-3 h-3" /> {item.password}
                      </div>
                    </div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap hidden md:table-cell">
                <div className="flex flex-col gap-1">
                  <div className="text-sm text-blue-600 flex items-center gap-2 font-medium">
                    <Mail className="w-3 h-3 text-slate-400" /> {item.email}
                  </div>
                  <div className="text-sm text-blue-600 flex items-center gap-2 font-medium">
                    <Phone className="w-3 h-3 text-slate-400" /> {item.cellulare}
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap hidden lg:table-cell">
                <div className="flex flex-col gap-1">
                  <div className="text-sm font-medium text-slate-700">Corso: <span className="text-blue-600 font-bold">#{item.nroCorso}</span></div>
                  <div className="text-xs text-slate-500 flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> Nascita: {formatDate(item.dataNascita)}
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right">
                <div className="flex items-center justify-end gap-2">
                  <button 
                    onClick={() => onEdit(item)}
                    className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all flex items-center gap-1"
                    title="Modifica"
                  >
                    <Edit2 className="w-4 h-4" />
                    <span className="text-xs font-semibold">Modifica</span>
                  </button>
                  {/* Il simbolo del cestino è stato rimosso come richiesto */}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ParticipantTable;
