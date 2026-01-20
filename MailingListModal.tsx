
import React from 'react';
import { X, Copy, Check } from 'lucide-react';

interface MailingListModalProps {
  emails: string[];
  onClose: () => void;
}

const MailingListModal: React.FC<MailingListModalProps> = ({ emails, onClose }) => {
  const [copied, setCopied] = React.useState(false);
  const emailList = emails.join(', ');

  const handleCopy = () => {
    navigator.clipboard.writeText(emailList);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl flex flex-col">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-800">Mailing List</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>
        <div className="p-6">
          <p className="text-sm text-slate-500 mb-4">
            Copia l'elenco degli indirizzi email separati da virgola per inviare circolari o comunicazioni.
          </p>
          <div className="relative">
            <textarea
              readOnly
              value={emailList}
              className="w-full h-40 p-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-600 text-sm font-mono outline-none resize-none"
            />
            <button 
              onClick={handleCopy}
              className="absolute bottom-4 right-4 flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-all active:scale-95"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copiato!' : 'Copia Lista'}
            </button>
          </div>
        </div>
        <div className="p-6 pt-0 text-center">
          <button 
            onClick={onClose}
            className="w-full py-2 text-slate-500 hover:text-slate-700 font-medium"
          >
            Chiudi
          </button>
        </div>
      </div>
    </div>
  );
};

export default MailingListModal;
