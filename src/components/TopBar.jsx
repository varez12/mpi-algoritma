import React, { useState } from 'react';
import {
  Award,
  Blocks,
  BookOpen,
  Cpu,
  HelpCircle,
  Home,
  Maximize2,
  Minimize2,
  RotateCcw,
  Target,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { sfx } from '../lib/sound';

const TABS = [
  { id: 'beranda', label: 'Beranda', Icon: Home },
  { id: 'tujuan', label: 'Tujuan', Icon: Target },
  { id: 'materi', label: 'Materi', Icon: BookOpen },
  { id: 'simulasi', label: 'Simulasi', Icon: Cpu },
  { id: 'kuis', label: 'Kuis', Icon: Award },
];

export default function TopBar({
  activeTab,
  onSelectTab,
  xp,
  streak,
  hasProgress,
  onRequestReset,
  soundOn,
  onToggleSound,
  onOpenGuide,
}) {
  const [isFs, setIsFs] = useState(false);

  const toggleFullscreen = async () => {
    sfx.click();
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setIsFs(true);
      } else {
        await document.exitFullscreen();
        setIsFs(false);
      }
    } catch {
      // Fullscreen may be restricted in iframe
    }
  };

  return (
    <header className="mpi-topbar">
      <div className="tb-inner">
        <div className="tb-brand">
          <div className="tb-logo" aria-hidden="true">
            <Blocks size={21} />
          </div>
          <div>
            <b>Algoritma &amp; Pemrograman</b>
            <small>Informatika Kelas IX · MPI Interaktif</small>
          </div>
        </div>

        <nav className="tb-nav" aria-label="Navigasi utama MPI">
          {TABS.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              className={`nav-pill ${activeTab === id ? 'active' : ''}`}
              onClick={() => {
                sfx.click();
                onSelectTab(id);
              }}
              aria-current={activeTab === id ? 'page' : undefined}
            >
              <Icon size={15} aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="tb-tools">
          <div className="xp-group" role="group" aria-label="Poin belajar dan reset siswa">
            <div className="xp-pill" title="Poin Pengalaman & Rangkaian Benar">
              <Zap size={14} aria-hidden="true" />
              <span>{xp} XP</span>
              {streak > 0 && <span>· 🔥{streak}</span>}
            </div>
            <button
              type="button"
              className={`xp-reset-btn ${hasProgress ? 'has-progress' : ''}`}
              onClick={() => {
                sfx.click();
                onRequestReset?.();
              }}
              aria-label="Reset poin dan progres untuk siswa berikutnya"
              title="Reset Poin & Mulai Siswa Baru (jika 1 komputer dipakai bergantian)"
            >
              <RotateCcw size={14} aria-hidden="true" />
              <span className="xp-reset-label">Reset Poin</span>
            </button>
          </div>
          <button
            type="button"
            className="btn icon tb-guide-btn"
            onClick={() => {
              sfx.click();
              onOpenGuide?.();
            }}
            aria-label="Petunjuk penggunaan MPI"
            title="Petunjuk Penggunaan"
          >
            <HelpCircle size={18} />
          </button>
          <button
            type="button"
            className="btn icon"
            onClick={onToggleSound}
            aria-label={soundOn ? 'Matikan suara efek' : 'Nyalakan suara efek'}
            title={soundOn ? 'Suara Aktif' : 'Suara Nonaktif'}
          >
            {soundOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
          <button
            type="button"
            className="btn icon tb-fs-btn"
            onClick={toggleFullscreen}
            aria-label={isFs ? 'Keluar layar penuh' : 'Mode layar penuh'}
            title="Layar Penuh IFP"
          >
            {isFs ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
