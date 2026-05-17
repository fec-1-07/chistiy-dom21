import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="min-h-dvh">
      <div className="border-b-[3px] border-brutal-black bg-brutal-black px-4 py-2 text-center font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-brutal-acid">
        Не медицина · Не обещание дохода · 60 сек / день
      </div>

      <section className="mx-auto max-w-lg px-4 py-10">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-brutal-blood">
          Москва + онлайн
        </p>
        <h1 className="mt-4 text-[clamp(2.5rem,12vw,4.5rem)] font-bold uppercase leading-[0.9] tracking-tighter">
          Чистый
          <br />
          <span className="bg-brutal-acid px-2">Дом</span>
          <br />
          21
        </h1>
        <p className="mt-6 max-w-sm font-mono text-sm leading-relaxed text-brutal-concrete">
          Брутальный трек привычек: сон, стресс, вода, дом без токсичной рутины.
          Парный режим. Streak. Карточка для сторис. Без спама про масла.
        </p>

        <div className="mt-10 space-y-3">
          <Link href="/start" className="btn-brutal block w-full text-center">
            Начать 21 день →
          </Link>
          <Link href="/app" className="btn-brutal-outline block w-full text-center">
            Уже в игре
          </Link>
        </div>

        <ul className="mt-12 space-y-4 border-t-[3px] border-brutal-black pt-8">
          {[
            ["01", "60-сек чек-ин", "4 тапа. Индекс 0–100."],
            ["02", "Парный streak", "Пригласи напарницу — оба получаете бейдж."],
            ["03", "Share Card", "PNG для ВК / Дзен / RuTube."],
            ["04", "Wellness Lab", "Офлайн Москва — день 21."],
          ].map(([n, t, d]) => (
            <li key={n} className="flex gap-4">
              <span className="font-mono text-2xl font-bold text-brutal-blood">{n}</span>
              <div>
                <p className="font-bold uppercase">{t}</p>
                <p className="font-mono text-xs text-brutal-concrete">{d}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <footer className="border-t-[3px] border-brutal-black px-4 py-6 text-center font-mono text-[9px] uppercase text-brutal-concrete">
        Партнёр doTERRA · индивидуальные результаты · 152-ФЗ при регистрации
      </footer>
    </main>
  );
}
