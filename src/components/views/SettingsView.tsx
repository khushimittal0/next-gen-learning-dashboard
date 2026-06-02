'use client';

import { useState } from 'react';
import { Settings, User, Sliders } from 'lucide-react';

export default function SettingsView() {
  const [name, setName] = useState('John Doe');
  const [email, setEmail] = useState('john.doe@aether.edu');
  const [language, setLanguage] = useState('typescript');
  const [neonIntensity, setNeonIntensity] = useState(80);
  const [grainOverlay, setGrainOverlay] = useState(true);

  return (
    <div className="space-y-8 p-1">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-neutral-800 text-neutral-300 border border-neutral-700/50 flex items-center justify-center flex-shrink-0">
          <Settings className="h-5 w-5 animate-spin-slow" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-neutral-100">Settings</h1>
          <p className="text-[11px] text-neutral-500 font-medium">Configure profile attributes and customize the futuristic user interface</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Settings Form */}
        <div className="glass-card rounded-3xl p-5 md:p-6 border-neutral-900 lg:col-span-2 bg-gradient-to-br from-neutral-900/30 to-transparent space-y-6">
          <div className="flex items-center gap-2 border-b border-neutral-900 pb-3">
            <User size={16} className="text-accent-purple" />
            <h3 className="text-xs font-bold text-neutral-300 uppercase tracking-wider">Account Settings</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-900 focus:border-neutral-800 rounded-xl px-4 py-2.5 text-xs text-neutral-200 outline-none transition-colors"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-neutral-950 border border-neutral-900 focus:border-neutral-800 rounded-xl px-4 py-2.5 text-xs text-neutral-200 outline-none transition-colors"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider">Preferred Coding Language</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-900 focus:border-neutral-800 rounded-xl px-4 py-2.5 text-xs text-neutral-200 outline-none transition-colors cursor-pointer"
            >
              <option value="typescript">TypeScript</option>
              <option value="javascript">JavaScript</option>
              <option value="python">Python</option>
              <option value="rust">Rust</option>
              <option value="cpp">C++</option>
            </select>
          </div>

          <button className="bg-gradient-to-r from-accent-purple to-accent-blue text-xs font-bold text-white px-5 py-2.5 rounded-xl hover:opacity-90 active:scale-95 transition-all shadow-md shadow-accent-purple/20 cursor-pointer">
            Save Preferences
          </button>
        </div>

        {/* UI Customization */}
        <div className="glass-card rounded-3xl p-5 md:p-6 border-neutral-900 bg-gradient-to-br from-neutral-900/30 to-transparent space-y-6">
          <div className="flex items-center gap-2 border-b border-neutral-900 pb-3">
            <Sliders size={16} className="text-accent-blue" />
            <h3 className="text-xs font-bold text-neutral-300 uppercase tracking-wider">Interface Options</h3>
          </div>

          {/* Neon intensity slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-[10px] font-bold text-neutral-400">
              <span className="uppercase tracking-wider">Neon Glow Intensity</span>
              <span className="font-mono">{neonIntensity}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={neonIntensity}
              onChange={(e) => setNeonIntensity(Number(e.target.value))}
              className="w-full h-1 bg-neutral-950 rounded-lg appearance-none cursor-pointer accent-accent-purple"
            />
          </div>

          {/* Grain texture toggle */}
          <div className="flex items-center justify-between py-2 border-t border-neutral-900/60">
            <div>
              <p className="text-xs font-semibold text-neutral-300">Texture Grain Overlay</p>
              <p className="text-[9px] text-neutral-500 font-medium">Adds cinematic noise filter to cards</p>
            </div>
            <button
              onClick={() => setGrainOverlay(!grainOverlay)}
              className={`h-5 w-9 rounded-full transition-colors relative flex items-center p-0.5 cursor-pointer ${
                grainOverlay ? 'bg-accent-purple' : 'bg-neutral-800'
              }`}
            >
              <div
                className={`h-4 w-4 bg-white rounded-full transition-transform duration-200 ${
                  grainOverlay ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
