"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { BrutalHeader } from "@/components/BrutalHeader";
import { CheckinWizard } from "@/components/CheckinWizard";
import { StatBlock } from "@/components/StatBlock";
import { useUser } from "@/hooks/useUser";
import { getDeviceId } from "@/lib/device";

export default function AppPage() {
  const router = useRouter();
  const { data, loading, refresh } = useUser();
  const [view, setView] = useState<"home" | "checkin" | "done">("home");
  const [milestone, setMilestone] = useState<string | null>(null);
  const [pairCode, setPairCode] = useState("");
  const [pairMsg, setPairMsg] = useState("");

  useEffect(() => {
    if (!loading && !data?.user) router.replace("/start");
  }, [loading, data, router]);

  if (loading || !data?.user) {
    return (
      <main className="flex min-h-dvh items-center justify-center font-mono text-sm font-bold uppercase">
        Загрузка...
      </main>
    );
  }

  const user = data.user;
  const baseUrl =
    typeof window !== "undefined"
      ? window.location.origin
      : process.env.NEXT_PUBLIC_APP_URL ?? "";
  const refLink = `${baseUrl}/start?r=${user.slug}`;

  async function doCheckin(payload: {
    sleep: "ok" | "low";
    stress: number;
    water: boolean;
    movement: boolean;
    homeAction: "done" | "skip";
  }) {
    const res = await fetch("/api/checkin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ deviceId: getDeviceId(), ...payload }),
    });
    if (!res.ok) {
      const err = await res.json();
      alert(err.error ?? "Ошибка");
      return;
    }
    const json = await res.json();
    setMilestone(json.milestone);
    setView("done");
    await refresh();
  }

  async function createPair() {
    const res = await fetch("/api/pair", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ deviceId: getDeviceId(), action: "create" }),
    });
    const json = await res.json();
    setPairCode(json.code);
    setPairMsg("Код создан — отправь напарнице");
    await refresh();
  }

  async function joinPair() {
    const res = await fetch("/api/pair", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ deviceId: getDeviceId(), action: "join", code: pairCode }),
    });
    const json = await res.json();
    if (json.error) {
      setPairMsg(json.error);
      return;
    }
    setPairMsg("Вы в паре! Синхронный streak активен.");
    await refresh();
  }

  async function leaderInterest() {
    await fetch("/api/leader", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ deviceId: getDeviceId() }),
    });
    alert("Заявка принята. Свяжемся в течение 24 ч.");
    await refresh();
  }

  if (view === "checkin") {
    return (
      <main className="mx-auto max-w-lg px-4 py-8">
        <button
          type="button"
          className="mb-6 font-mono text-xs font-bold uppercase underline"
          onClick={() => setView("home")}
        >
          ← Назад
        </button>
        <BrutalHeader tag="Чек-ин" title="60 секунд" />
        <div className="mt-6">
          <CheckinWizard
            dayAction={data.todayChallenge.action}
            onComplete={doCheckin}
          />
        </div>
      </main>
    );
  }

  if (view === "done") {
    const shareUrl = `/api/share?deviceId=${encodeURIComponent(getDeviceId())}`;
    return (
      <main className="mx-auto max-w-lg px-4 py-10 text-center">
        <p className="text-6xl">■</p>
        <h2 className="mt-4 text-3xl font-bold uppercase">Зафиксировано</h2>
        {milestone && (
          <p className="mt-2 font-mono text-sm font-bold text-brutal-blood">
            Бейдж: {milestone === "streak_7" ? "7 ДНЕЙ STREAK" : "ДЕНЬ 7 ТРЕКА"}
          </p>
        )}
        <p className="mt-4 font-mono text-xs text-brutal-concrete">
          Скопируй ссылку или скачай карточку для сторис
        </p>
        <div className="mt-6 space-y-3">
          <a href={shareUrl} download="dom21.png" className="btn-brutal block">
            Скачать Share Card
          </a>
          <button
            type="button"
            className="btn-brutal-outline w-full"
            onClick={() => navigator.clipboard.writeText(refLink)}
          >
            Копировать реф-ссылку
          </button>
          <button type="button" className="btn-brutal-outline w-full" onClick={() => setView("home")}>
            На главную
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-dvh max-w-lg px-4 py-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase text-brutal-concrete">
            {user.name}
          </p>
          <h1 className="text-2xl font-bold uppercase">Пульт</h1>
        </div>
        <span className="tag-brutal">День {user.challengeDay}</span>
      </div>

      <div className="mt-6">
        <StatBlock
          score={user.wellnessScore}
          streak={user.streak}
          day={user.challengeDay}
        />
      </div>

      <section className="card-brutal mt-6 border-brutal-blood">
        <p className="font-mono text-[10px] font-bold uppercase text-brutal-blood">
          Сегодня · {data.todayChallenge.title}
        </p>
        <p className="mt-2 font-bold leading-snug">{data.todayChallenge.action}</p>
        {data.todayChallenge.hint && (
          <p className="mt-2 font-mono text-[10px] text-brutal-concrete">
            {data.todayChallenge.hint}
          </p>
        )}
      </section>

      <div className="mt-6">
        {data.checkedInToday ? (
          <div className="card-brutal bg-brutal-black text-center text-brutal-white">
            <p className="font-mono text-xs uppercase text-brutal-acid">Сегодня закрыто</p>
            <p className="mt-1 font-bold">Возвращайся завтра</p>
          </div>
        ) : (
          <button type="button" className="btn-brutal w-full" onClick={() => setView("checkin")}>
            Чек-ин →
          </button>
        )}
      </div>

      <section className="mt-8 space-y-3">
        <h2 className="font-mono text-xs font-bold uppercase tracking-widest">Парный режим</h2>
        {user.pair ? (
          <div className="card-brutal">
            <p className="font-mono text-xs">Код: {user.pair.code}</p>
            <p className="mt-1 font-bold">Парный streak: {user.pair.streakDays}</p>
            <ul className="mt-2 space-y-1 font-mono text-xs">
              {user.pair.members.map((m) => (
                <li key={m.name}>
                  {m.name} — streak {m.streak}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <>
            <button type="button" className="btn-brutal-outline w-full" onClick={createPair}>
              Создать код пары
            </button>
            <div className="flex gap-2">
              <input
                className="input-brutal flex-1"
                placeholder="КОД"
                value={pairCode}
                onChange={(e) => setPairCode(e.target.value.toUpperCase())}
              />
              <button type="button" className="btn-brutal" onClick={joinPair}>
                Войти
              </button>
            </div>
          </>
        )}
        {pairMsg && <p className="font-mono text-xs font-bold">{pairMsg}</p>}
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="font-mono text-xs font-bold uppercase tracking-widest">Вирус</h2>
        <button
          type="button"
          className="btn-brutal-outline w-full"
          onClick={() => navigator.clipboard.writeText(refLink)}
        >
          Скопировать приглашение
        </button>
        <p className="font-mono text-[10px] text-brutal-concrete">
          Рефералов: {data.referralCount} · Ссылка: {refLink}
        </p>
      </section>

      <section className="mt-8 grid grid-cols-2 gap-3">
        <Link href="/lab" className="card-brutal text-center font-mono text-xs font-bold uppercase hover:bg-brutal-acid">
          Lab
          <br />
          Москва
        </Link>
        <button
          type="button"
          className="card-brutal text-center font-mono text-xs font-bold uppercase hover:bg-brutal-black hover:text-white"
          onClick={leaderInterest}
          disabled={user.leaderInterest}
        >
          {user.leaderInterest ? "Лидер ✓" : "Вести группы"}
        </button>
      </section>

      <p className="mt-10 text-center font-mono text-[9px] text-brutal-concrete">
        Установи на экран: «Поделиться» → «На экран Домой»
      </p>
    </main>
  );
}
