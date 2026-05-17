"use client";

import { useState } from "react";

type Props = {
  onComplete: (data: {
    sleep: "ok" | "low";
    stress: number;
    water: boolean;
    movement: boolean;
    homeAction: "done" | "skip";
  }) => Promise<void>;
  dayAction: string;
};

const STEPS = ["СОН", "СТРЕСС", "ТЕЛО", "ДОМ"] as const;

export function CheckinWizard({ onComplete, dayAction }: Props) {
  const [step, setStep] = useState(0);
  const [sleep, setSleep] = useState<"ok" | "low" | null>(null);
  const [stress, setStress] = useState<number | null>(null);
  const [water, setWater] = useState<boolean | null>(null);
  const [movement, setMovement] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);

  async function finish(homeAction: "done" | "skip") {
    if (sleep === null || stress === null || water === null || movement === null) return;
    setLoading(true);
    await onComplete({ sleep, stress, water, movement, homeAction });
    setLoading(false);
  }

  return (
    <div className="space-y-6">
      <div className="flex gap-1">
        {STEPS.map((s, i) => (
          <div
            key={s}
            className={`h-2 flex-1 border-2 border-brutal-black ${
              i <= step ? "bg-brutal-acid" : "bg-brutal-white"
            }`}
          />
        ))}
      </div>

      {step === 0 && (
        <section className="space-y-4 animate-in">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest">
            01 / Сон
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              className="card-brutal text-left hover:bg-brutal-acid"
              onClick={() => {
                setSleep("ok");
                setStep(1);
              }}
            >
              <span className="text-2xl">😴</span>
              <p className="mt-2 font-bold">7+ часов</p>
            </button>
            <button
              type="button"
              className="card-brutal text-left hover:bg-brutal-blood hover:text-white"
              onClick={() => {
                setSleep("low");
                setStep(1);
              }}
            >
              <span className="text-2xl">⚡</span>
              <p className="mt-2 font-bold">&lt; 7 часов</p>
            </button>
          </div>
        </section>
      )}

      {step === 1 && (
        <section className="space-y-4">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest">
            02 / Стресс
          </h2>
          <div className="flex justify-between gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                className={`flex h-14 w-full items-center justify-center border-[3px] border-brutal-black font-mono text-lg font-bold shadow-brutal ${
                  stress === n ? "bg-brutal-acid" : "bg-brutal-white hover:bg-brutal-black hover:text-white"
                }`}
                onClick={() => {
                  setStress(n);
                  setStep(2);
                }}
              >
                {n}
              </button>
            ))}
          </div>
          <p className="font-mono text-[10px] text-brutal-concrete">1 = спокойно · 5 = на пределе</p>
        </section>
      )}

      {step === 2 && (
        <section className="space-y-4">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest">
            03 / Тело
          </h2>
          <button
            type="button"
            className={`card-brutal w-full text-left ${water ? "bg-brutal-acid" : ""}`}
            onClick={() => setWater(true)}
          >
            💧 6+ стаканов воды
          </button>
          <button
            type="button"
            className={`card-brutal w-full text-left ${water === false ? "bg-brutal-blood text-white" : ""}`}
            onClick={() => setWater(false)}
          >
            Воды мало
          </button>
          <button
            type="button"
            className={`card-brutal w-full text-left ${movement ? "bg-brutal-acid" : ""}`}
            onClick={() => setMovement(true)}
          >
            🏃 20+ мин движения
          </button>
          <button
            type="button"
            className={`card-brutal w-full text-left ${movement === false ? "border-brutal-blood" : ""}`}
            onClick={() => setMovement(false)}
          >
            Не было движения
          </button>
          {water !== null && movement !== null && (
            <button type="button" className="btn-brutal w-full" onClick={() => setStep(3)}>
              Дальше →
            </button>
          )}
        </section>
      )}

      {step === 3 && (
        <section className="space-y-4">
          <h2 className="font-mono text-xs font-bold uppercase tracking-widest">
            04 / Задание дня
          </h2>
          <div className="card-brutal border-brutal-blood bg-brutal-black text-brutal-white">
            <p className="font-mono text-[10px] uppercase text-brutal-acid">Миссия</p>
            <p className="mt-2 text-lg font-bold leading-snug">{dayAction}</p>
          </div>
          <button
            type="button"
            disabled={loading}
            className="btn-brutal w-full"
            onClick={() => finish("done")}
          >
            {loading ? "..." : "Сделано ✓"}
          </button>
          <button
            type="button"
            disabled={loading}
            className="btn-brutal-outline w-full"
            onClick={() => finish("skip")}
          >
            Пропустить сегодня
          </button>
        </section>
      )}
    </div>
  );
}
