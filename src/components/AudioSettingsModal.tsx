import { useRef } from 'react';
import { Music, Pause, Play, RotateCcw, Upload, Volume2, VolumeX, X } from 'lucide-react';

interface AudioSettingsModalProps {
  open: boolean;
  onClose: () => void;
  sfxEnabled: boolean;
  onToggleSfx: () => void;
  onTestSfx: () => void;
  musicPlaying: boolean;
  onToggleMusic: () => void;
  musicVolume: number;
  onChangeVolume: (volume: number) => void;
  trackName: string;
  hasCustomTrack: boolean;
  onSelectCustomFile: (file: File) => void;
  onResetTrack: () => void;
}

export function AudioSettingsModal({
  open,
  onClose,
  sfxEnabled,
  onToggleSfx,
  onTestSfx,
  musicPlaying,
  onToggleMusic,
  musicVolume,
  onChangeVolume,
  trackName,
  hasCustomTrack,
  onSelectCustomFile,
  onResetTrack,
}: AudioSettingsModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!open) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onSelectCustomFile(file);
    }
    e.target.value = '';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#090e1f]/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Audio and Music Settings"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white dark:bg-[#111834] border border-[#d5dfee] dark:border-[#243360] shadow-xl p-6 space-y-6 animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#e8eef7] dark:border-[#243360] pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#eef3fb] dark:bg-[#1a2750] text-[#172554] dark:text-[#e5b81c] flex items-center justify-center">
              <Music className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-display font-bold text-lg text-[#0f172a] dark:text-white">
                Sound & Music
              </h2>
              <p className="text-xs text-[#64748b] dark:text-[#94a3b8]">
                Click SFX, scroll tick & custom music
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close audio settings"
            className="p-1.5 rounded-lg text-[#64748b] hover:bg-[#eef3fb] dark:hover:bg-[#1a2750] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Sound Effects (SFX) */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#0f172a] dark:text-white">
                Button & Scroll SFX
              </p>
              <p className="text-xs text-[#64748b] dark:text-[#94a3b8]">
                Subtle tap on clicks and soft tick while scrolling
              </p>
            </div>
            <button
              type="button"
              onClick={onToggleSfx}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                sfxEnabled
                  ? 'bg-[#172554] text-white dark:bg-[#e5b81c] dark:text-[#090e1f]'
                  : 'border border-[#d5dfee] dark:border-[#2c3b72] text-[#475569] dark:text-[#cbd5e1]'
              }`}
            >
              {sfxEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span>{sfxEnabled ? 'On' : 'Off'}</span>
            </button>
          </div>
          {sfxEnabled && (
            <button
              type="button"
              onClick={onTestSfx}
              className="text-xs font-medium text-[#172554] dark:text-[#e5b81c] hover:underline underline-offset-4 cursor-pointer"
            >
              Play test click sound
            </button>
          )}
        </div>

        {/* Background Music */}
        <div className="space-y-4 pt-4 border-t border-[#e8eef7] dark:border-[#243360]">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#0f172a] dark:text-white">
                Background Music
              </p>
              <p className="text-xs text-[#64748b] dark:text-[#94a3b8] truncate">
                {trackName}
              </p>
            </div>
            <button
              type="button"
              onClick={onToggleMusic}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#e5b81c] hover:bg-[#cfa310] text-[#090e1f] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {musicPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{musicPlaying ? 'Pause' : 'Play'}</span>
            </button>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs text-[#475569] dark:text-[#cbd5e1]">
              <label htmlFor="music-volume-slider">Volume</label>
              <span className="font-mono tabular-nums">{Math.round(musicVolume * 100)}%</span>
            </div>
            <input
              id="music-volume-slider"
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={musicVolume}
              onChange={(e) => onChangeVolume(parseFloat(e.target.value))}
              className="w-full accent-[#172554] dark:accent-[#e5b81c] cursor-pointer"
            />
          </div>

          {/* Custom Music Upload */}
          <div className="space-y-2.5 pt-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="audio/*,video/mp4"
              onChange={handleFileChange}
              className="hidden"
            />
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#172554]/25 dark:border-[#e5b81c]/40 text-[#172554] dark:text-[#f0c73a] hover:bg-[#eef3fb] dark:hover:bg-[#1a264d] text-xs font-semibold transition-colors cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Choose Custom Audio (MP3 / WAV / MP4)</span>
              </button>
              {hasCustomTrack && (
                <button
                  type="button"
                  onClick={onResetTrack}
                  title="Switch back to Magic — Medasin (Loop)"
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-[#d5dfee] dark:border-[#263566] text-[#475569] dark:text-[#cbd5e1] hover:bg-[#f1f5f9] dark:hover:bg-[#1a264d] text-xs font-medium transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
            <p className="text-[11px] text-[#64748b] dark:text-[#94a3b8] leading-relaxed">
              Playing <strong className="font-medium text-[#0f172a] dark:text-[#f1f5f9]">Magic — Medasin</strong> audio in a continuous loop by default. You can also upload any other audio or MP4 file from your device.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
