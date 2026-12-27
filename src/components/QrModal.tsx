import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Copy, Check, X } from 'lucide-react';

interface QrModalProps {
  open: boolean;
  onClose: () => void;
}

export function QrModal({ open, onClose }: QrModalProps) {
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [copied, setCopied] = useState(false);
  const currentUrl = typeof window !== 'undefined' ? window.location.origin : '';

  useEffect(() => {
    if (!open || !currentUrl) return;
    QRCode.toDataURL(currentUrl, {
      width: 240,
      margin: 2,
      color: { dark: '#172554', light: '#ffffff' },
    })
      .then((url) => setQrDataUrl(url))
      .catch(() => setQrDataUrl(''));
  }, [open, currentUrl]);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-xl bg-white dark:bg-[#111834] border border-[#d5dfee] dark:border-[#2c3b72] p-6 space-y-5 animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 id="qr-modal-title" className="font-display font-bold text-lg text-[#172554] dark:text-white">
              Open on Your Phone
            </h3>
            <p className="text-sm text-[#475569] dark:text-[#cbd5e1] mt-0.5">
              Scan this QR code at the exhibition booth to try the quiz on mobile.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#475569] dark:text-[#cbd5e1] hover:bg-[#eef3fb] dark:hover:bg-[#1e2a54] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center justify-center bg-[#f8fafc] dark:bg-white rounded-xl p-4">
          {qrDataUrl ? (
            <img src={qrDataUrl} alt="QR code to open Gorkha Model AI Quiz Generator" className="w-48 h-48" />
          ) : (
            <div className="w-48 h-48 flex items-center justify-center text-sm text-[#475569]">
              Generating QR code…
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            readOnly
            value={currentUrl}
            className="flex-1 px-3 py-2 text-xs rounded-lg border border-[#d5dfee] dark:border-[#2c3b72] bg-[#f8fafc] dark:bg-[#0c1228] text-[#334155] dark:text-[#e2e8f0] truncate"
          />
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-[#172554] dark:bg-[#e5b81c] text-white dark:text-[#090e1f] cursor-pointer whitespace-nowrap shrink-0"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
