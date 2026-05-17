import { scoreLabel } from "@/lib/game";

export function StatBlock({
  score,
  streak,
  day,
}: {
  score: number;
  streak: number;
  day: number;
}) {
  return (
    <div className="grid grid-cols-3 gap-3">
      <div className="card-brutal flex flex-col justify-between bg-brutal-acid">
        <span className="font-mono text-[10px] font-bold uppercase">Индекс</span>
        <span className="text-4xl font-bold leading-none">{score}</span>
        <span className="font-mono text-[9px] font-bold uppercase">
          {scoreLabel(score)}
        </span>
      </div>
      <div className="card-brutal flex flex-col justify-between">
        <span className="font-mono text-[10px] font-bold uppercase">Streak</span>
        <span className="text-4xl font-bold leading-none">{streak}</span>
        <span className="font-mono text-[9px] uppercase text-brutal-concrete">
          дней подряд
        </span>
      </div>
      <div className="card-brutal flex flex-col justify-between bg-brutal-black text-brutal-white">
        <span className="font-mono text-[10px] font-bold uppercase text-brutal-acid">
          Трек
        </span>
        <span className="text-4xl font-bold leading-none">{day}</span>
        <span className="font-mono text-[9px] uppercase text-brutal-concrete">
          / 21
        </span>
      </div>
    </div>
  );
}
