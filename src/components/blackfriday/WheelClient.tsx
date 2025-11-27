"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

type OutcomeKey = "15OFF" | "10OFF" | "5OFF";

const SEGMENTS = 8;
const SEGMENT_ANGLE = 360 / SEGMENTS;

const OUTCOMES: Record<OutcomeKey, { label: string; code?: string }> = {
  "15OFF": { label: "15% OFF", code: "OMG15BLACK" },
  "10OFF": { label: "10% OFF", code: "YAY10BLACK" },
  "5OFF": { label: "5% OFF", code: "LUCKY5BF" },
};

function pickOutcomeByProbability(): OutcomeKey {
  // Probabilities: 15OFF 5%, 10OFF 5%, 5OFF 90%
  const r = Math.random() * 100;
  if (r < 5) return "15OFF";
  if (r < 10) return "10OFF";
  return "5OFF";
}

function useSessionSpun(keyPrefix = "bf_wheel") {
  const [hasSpun, setHasSpun] = useState(false);
  const [lastResult, setLastResult] = useState<OutcomeKey | null>(null);
  const [lastTime, setLastTime] = useState<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const res = sessionStorage.getItem(`${keyPrefix}_last`);
    const t = sessionStorage.getItem(`${keyPrefix}_time`);
    if (res) {
      setHasSpun(true);
      setLastResult(res as OutcomeKey);
    }
    if (t) setLastTime(Number(t));
  }, [keyPrefix]);

  const markSpun = (result: OutcomeKey) => {
    if (typeof window === "undefined") return;
    const now = Date.now();
    sessionStorage.setItem(`${keyPrefix}_last`, result);
    sessionStorage.setItem(`${keyPrefix}_time`, String(now));
    setHasSpun(true);
    setLastResult(result);
    setLastTime(now);
  };

  const reset = () => {
    if (typeof window === "undefined") return;
    sessionStorage.removeItem(`${keyPrefix}_last`);
    sessionStorage.removeItem(`${keyPrefix}_time`);
    setHasSpun(false);
    setLastResult(null);
    setLastTime(null);
  };

  return { hasSpun, lastResult, lastTime, markSpun, reset };
}

function Confetti({ show }: { show: boolean }) {
  const pieces = useMemo(() => Array.from({ length: 140 }), []);
  if (!show) return null;
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {pieces.map((_, i) => {
        const left = Math.random() * 100;
        const colorIdx = Math.floor(Math.random() * 3);
        const bg = colorIdx === 0 ? "bg-amber-400" : colorIdx === 1 ? "bg-rose-600" : "bg-yellow-300";
        const sizeW = 2 + Math.random() * 6; // 2px - 8px
        const sizeH = 4 + Math.random() * 10; // 4px - 14px
        const opacity = 0.6 + Math.random() * 0.4;
        const delay = Math.random() * 1.5; // stagger
        const style: React.CSSProperties = {
          left: `${left}%`,
          width: `${sizeW}px`,
          height: `${sizeH}px`,
          opacity,
          animationDelay: `${delay}s`,
          transformOrigin: 'center',
        };
        return (
          <div
            key={i}
            className={`${bg} absolute rounded-sm transform-gpu animate-confetti`}
            style={style}
          />
        );
      })}
      <style>{`
        @keyframes confetti-fall { 0%{ transform: translateY(-10vh) rotate(0deg) } 100%{ transform: translateY(120vh) rotate(720deg) } }
        .animate-confetti { animation: confetti-fall 10s cubic-bezier(.18,.9,.3,1) both; }
      `}</style>
    </div>
  );
}

// Play a short confetti sound using Web Audio API. Uses multiple oscillators
// to create a short sparkling effect. Called on user interaction (spin).
function playConfettiSound() {
  try {
    const AudioCtx = (window as any).AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    const now = ctx.currentTime;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.connect(ctx.destination);

    // three quick voices
    const freqs = [1000, 800, 1400];
    freqs.forEach((f, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = i === 2 ? 'sawtooth' : 'sine';
      o.frequency.setValueAtTime(f * (1 + (Math.random() - 0.5) * 0.12), now);
      g.gain.setValueAtTime(0.0001, now);
      // envelope
      g.gain.linearRampToValueAtTime(0.15 / (i + 1), now + 0.01 + Math.random() * 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.5 + Math.random() * 0.6);

      o.connect(g);
      g.connect(master);

      o.start(now + i * 0.02);
      o.stop(now + 0.7 + Math.random() * 0.6);
    });

    // fade master
    master.gain.linearRampToValueAtTime(1, now + 0.01);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);

    // close context after sounds finish
    setTimeout(() => {
      try { ctx.close(); } catch (e) {}
    }, 1600);
  } catch (e) {
    // ignore audio errors
    // console.error('audio', e);
  }
}

export default function WheelClient() {
  const [open, setOpen] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [spinDuration, setSpinDuration] = useState(6); // seconds, dynamic between 4-9
  const [result, setResult] = useState<OutcomeKey | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [copied, setCopied] = useState(false);
  const wheelRef = useRef<HTMLDivElement | null>(null);

  const { hasSpun, lastResult, lastTime, markSpun, reset } = useSessionSpun();
  const [remainingMs, setRemainingMs] = useState<number | null>(null);

  // Build segments mapping (distribute special slices)
  const segments = useMemo(() => {
    // 8 segments: distribute prizes (no TRY)
    return ["5OFF", "5OFF", "10OFF", "5OFF", "5OFF", "15OFF", "5OFF", "5OFF"] as OutcomeKey[];
  }, []);

  useEffect(() => {
    // Auto-open modal on mount
    setTimeout(() => setOpen(true), 300);
  }, []);

  // Update remaining validity every second when lastTime exists
  useEffect(() => {
    if (!lastTime) {
      setRemainingMs(null);
      return;
    }
    const update = () => {
      const expiresAt = lastTime + 10 * 60 * 1000;
      const remaining = Math.max(0, expiresAt - Date.now());
      setRemainingMs(remaining);
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [lastTime, open]);

  function handleOpen() {
    setOpen(true);
  }

  function handleClose() {
    setOpen(false);
  }

  function spin() {
    // block additional spins if user already spun this session
    if (spinning || hasSpun) return;

    // pick a random duration between 4 and 9 seconds (ensure min 4s)
    const raw = Math.random() * (9 - 4) + 4;
    const durationSec = Math.max(4, Number(raw.toFixed(2)));
    setSpinDuration(durationSec);

    const outcome = pickOutcomeByProbability();

    // find indices for outcome (fallback to random segment if none found)
    const indices = segments.map((s, i) => (s === outcome ? i : -1)).filter((i) => i >= 0);
    const chosenIndex = indices.length > 0 ? indices[Math.floor(Math.random() * indices.length)] : Math.floor(Math.random() * segments.length);

    // compute rotation so that the chosen segment lands at pointer (top)
    const offset = chosenIndex * SEGMENT_ANGLE + SEGMENT_ANGLE / 2;

    const spins = 4 + Math.floor(durationSec); // a variable number of full rotations based on duration
    const finalRotation = spins * 360 + (360 - offset);

    // trigger animation by setting rotation
    setSpinning(true);
    setRotation(finalRotation);

    // wait for animation to complete (durationSec seconds) + small buffer
    const timeoutMs = Math.round(durationSec * 1000) + 300;
    setTimeout(() => {
        setSpinning(false);
        setResult(outcome);
        // Show confetti for coupons
        setShowConfetti(true);
        // play confetti sound (user gesture occurred on spin click)
        try { playConfettiSound(); } catch (e) {}
        // Keep confetti visible to match animation (10s) + small buffer
        setTimeout(() => setShowConfetti(false), 10300);
        markSpun(outcome);
    }, timeoutMs);
  }

  async function copyCode() {
    const useResult = result ?? lastResult;
    if (!useResult) return;
    const code = OUTCOMES[useResult].code || "";
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.error(e);
    }
  }

  // Disable additional spins once the session recorded a spin
  const disabled = hasSpun; // block when user already spun in this session

  return (
    <>
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={handleOpen}
          className="bg-rose-700 text-white font-semibold px-4 py-3 rounded-full shadow-lg hover:brightness-105 transition"
        >
          Abrir Roleta
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={handleClose}
          />

          <div className="relative w-full max-w-3xl mx-auto">
            <div className="bg-black text-white rounded-2xl shadow-2xl overflow-hidden border border-amber-600">
              <div className="p-6 sm:p-8">
                <div className="flex items-start gap-4">
                  <div className="flex-1">
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-amber-400 tracking-tight">
                      SUPER BLACK MEUCURSO
                    </h3>
                    <p className="mt-1 text-sm text-gray-300">Gire e ganhe cupons exclusivos!</p>
                  </div>
                  <button
                    onClick={handleClose}
                    className="text-gray-300 hover:text-white"
                    aria-label="Fechar"
                  >
                    ✕
                  </button>
                </div>

                <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                  <div className="flex items-center justify-center">
                    <div className="relative">
                      <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-b from-gray-900 to-black p-3 shadow-inner" style={{boxShadow: 'inset 0 -8px 30px rgba(0,0,0,0.8)'}}>
                        <div
                          ref={wheelRef}
                          className="w-full h-full rounded-full relative"
                          style={{
                            transform: `rotate(${rotation}deg)`,
                            transition: spinning ? `transform ${spinDuration}s cubic-bezier(.18,.9,.3,1)` : "transform 0.6s ease",
                          }}
                        >
                          {/* SVG Wheel */}
                          <svg viewBox="0 0 400 400" className="w-full h-full" style={{ transform: 'rotate(-90deg)' }}>
                            <defs>
                              <filter id="shadow">
                                <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.5"/>
                              </filter>
                              <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" style={{ stopColor: '#fbbf24', stopOpacity: 1 }} />
                                <stop offset="100%" style={{ stopColor: '#d97706', stopOpacity: 1 }} />
                              </linearGradient>
                              <linearGradient id="dark" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" style={{ stopColor: '#1a1a1a', stopOpacity: 1 }} />
                                <stop offset="100%" style={{ stopColor: '#0a0a0a', stopOpacity: 1 }} />
                              </linearGradient>
                            </defs>
                            {segments.map((seg, i) => {
                              const angle = SEGMENT_ANGLE;
                              const startAngle = i * angle;
                              const endAngle = startAngle + angle;
                              
                              const startRad = (startAngle * Math.PI) / 180;
                              const endRad = (endAngle * Math.PI) / 180;
                              
                              const innerRadius = 0;
                              const outerRadius = 200;
                              
                              const x1 = 200 + innerRadius * Math.cos(startRad);
                              const y1 = 200 + innerRadius * Math.sin(startRad);
                              const x2 = 200 + outerRadius * Math.cos(startRad);
                              const y2 = 200 + outerRadius * Math.sin(startRad);
                              const x3 = 200 + outerRadius * Math.cos(endRad);
                              const y3 = 200 + outerRadius * Math.sin(endRad);
                              const x4 = 200 + innerRadius * Math.cos(endRad);
                              const y4 = 200 + innerRadius * Math.sin(endRad);
                              
                              const isSpecial = seg !== "5OFF";
                              const midAngle = startAngle + angle / 2;
                              const midRad = (midAngle * Math.PI) / 180;
                              const textRadius = 130;
                              const textX = 200 + textRadius * Math.cos(midRad);
                              const textY = 200 + textRadius * Math.sin(midRad);
                              
                              const pathData = [
                                `M ${x1} ${y1}`,
                                `L ${x2} ${y2}`,
                                `A ${outerRadius} ${outerRadius} 0 0 1 ${x3} ${y3}`,
                                `L ${x4} ${y4}`,
                                innerRadius > 0 ? `A ${innerRadius} ${innerRadius} 0 0 0 ${x1} ${y1}` : '',
                                'Z'
                              ].join(' ');
                              
                              return (
                                <g key={i}>
                                  <path
                                    d={pathData}
                                    fill={isSpecial ? "url(#gold)" : "url(#dark)"}
                                    stroke="#d97706"
                                    strokeWidth="3"
                                    filter="url(#shadow)"
                                  />
                                  <text
                                    x={textX}
                                    y={textY}
                                    fill={isSpecial ? "#000000" : "#ffffff"}
                                    fontSize="22"
                                    fontWeight="800"
                                    textAnchor="middle"
                                    dominantBaseline="middle"
                                    transform={`rotate(${midAngle + 90}, ${textX}, ${textY})`}
                                    style={{ letterSpacing: '1px', fontFamily: 'system-ui' }}
                                  >
                                    {OUTCOMES[seg].label}
                                  </text>
                                </g>
                              );
                            })}
                          </svg>

                          {/* Center Circle */}
                          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-gradient-to-br from-rose-700 via-rose-800 to-rose-950 flex items-center justify-center border-[6px] border-amber-500 shadow-2xl" style={{ boxShadow: '0 0 40px rgba(251, 191, 36, 0.8), inset 0 0 30px rgba(0,0,0,0.9)' }}>
                            <div className="text-center">
                              <div className="text-base sm:text-xl text-amber-300 font-extrabold tracking-widest drop-shadow-lg">GIRE</div>
                            </div>
                          </div>
                        </div>

                        {/* Pointer */}
                        <div className="absolute left-1/2 -translate-x-1/2 -top-6 w-0 h-0">
                          <div className="w-0 h-0 border-l-8 border-r-8 border-b-14 border-l-transparent border-r-transparent border-b-amber-500 drop-shadow-xl" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-center sm:items-start gap-4">
                    <div className="w-full">
                      <button
                        onClick={spin}
                        disabled={spinning || disabled}
                        className={`w-full py-4 rounded-xl font-extrabold text-lg transition ${
                          spinning || disabled
                            ? "bg-rose-900 text-gray-400 cursor-not-allowed"
                            : "bg-amber-400 text-black hover:brightness-95 shadow-md"
                        }`}
                      >
                        GIRAR AGORA
                      </button>

                      <div className="mt-4 text-sm text-gray-300">
                        {result == null && <span>Boa sorte! Um giro por sessão.</span>}

                        {/* If user already spun earlier in session, show last coupon + validity */}
                        {hasSpun && lastResult && (
                          <div className="mt-3 p-3 rounded bg-yellow-900/20 border border-yellow-700 text-yellow-200">
                            <div className="font-semibold">Você já girou nesta sessão.</div>
                            <div className="mt-1">Último cupom: <span className="font-mono text-amber-300">{OUTCOMES[lastResult].code}</span></div>
                            <div className="mt-1 text-sm">O cupom expira em: <span className="font-bold">{remainingMs && remainingMs > 0 ? `${Math.floor(remainingMs/60000)}m ${Math.floor((remainingMs%60000)/1000)}s` : 'expirado'}</span></div>
                            <div className="mt-2 text-sm text-gray-200">Após selecionar o curso desejado, acesse o carrinho e coloque o cupom para gerar o desconto extra.</div>
                            <div className="mt-4">
                              <Link href="/black">
                                <button className="w-full py-3 bg-amber-500 text-black font-bold rounded-lg hover:bg-amber-400 transition">
                                  VER CURSOS!
                                </button>
                              </Link>
                            </div>
                          </div>
                        )}

                        {result != null && (
                          <div className="mt-3">
                            <div className="text-amber-300 font-extrabold text-xl sm:text-2xl">PARABÉNS! VOCÊ GANHOU {OUTCOMES[result].label}!</div>
                            <div className="text-red-400 font-extrabold text-lg sm:text-xl mt-2">VOCÊ GANHOU {OUTCOMES[result].label} EXTRA (ALÉM DA BLACK)!</div>
                            <div className="mt-2 flex items-center gap-2">
                              <div className="bg-gray-900 px-3 py-2 rounded text-amber-300 font-mono text-sm border border-amber-700">{OUTCOMES[result].code}</div>
                              <button
                                onClick={copyCode}
                                className="px-3 py-2 bg-rose-700 text-white rounded"
                              >
                                {copied ? "COPIADO" : "COPIAR CUPOM"}
                              </button>
                            </div>
                            <div className="mt-2 text-sm text-gray-300">Após selecionar o curso desejado, acesse o carrinho e coloque o cupom para gerar o desconto extra.</div>
                            <div className="mt-4">
                              <Link href="/black">
                                <button className="w-full py-3 bg-amber-500 text-black font-bold rounded-lg hover:bg-amber-400 transition">
                                  VER CURSOS!
                                </button>
                              </Link>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="w-full pt-2">
                      <div className="flex gap-2">
                        <button onClick={handleClose} className="flex-1 py-3 rounded-md bg-stone-800 text-gray-300">
                          FECHAR
                        </button>
                        {/*
                        Removido para produção: botão de reset de desenvolvimento.
                        Se precisar reativar em ambiente de depuração, descomente abaixo.
                        <button
                          onClick={() => { reset(); setResult(null); }}
                          className="py-3 px-3 rounded-md bg-red-600 text-white text-sm"
                        >
                          RESET (dev)
                        </button>
                        */}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <Confetti show={showConfetti} />
          </div>
        </div>
      )}
    </>
  );
}
