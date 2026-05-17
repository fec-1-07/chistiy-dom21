"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { BrutalHeader } from "@/components/BrutalHeader";
import { registerUser } from "@/hooks/useUser";

function StartForm() {
  const router = useRouter();
  const params = useSearchParams();
  const refSlug = params.get("r") ?? undefined;
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("Минимум 2 символа");
      return;
    }
    setLoading(true);
    try {
      await registerUser(name.trim(), refSlug);
      router.push("/app");
    } catch {
      setError("Ошибка регистрации");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto min-h-dvh max-w-lg px-4 py-10">
      <BrutalHeader
        tag="Регистрация"
        title="Войти в трек"
        subtitle={
          refSlug
            ? `Тебя пригласили: /r/${refSlug}. После старта — парный режим в один тап.`
            : "Имя на карточке streak. Без телефона на старте."
        }
      />

      <form onSubmit={submit} className="mt-10 space-y-4">
        <label className="block font-mono text-xs font-bold uppercase">
          Как тебя звать?
        </label>
        <input
          className="input-brutal"
          placeholder="МАША"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={40}
          autoFocus
        />
        {error && (
          <p className="font-mono text-xs font-bold text-brutal-blood">{error}</p>
        )}
        <button type="submit" disabled={loading} className="btn-brutal w-full">
          {loading ? "..." : "Поехали →"}
        </button>
      </form>

      <p className="mt-8 font-mono text-[10px] leading-relaxed text-brutal-concrete">
        Нажимая «Поехали», вы соглашаетесь на обработку данных (имя, прогресс челленджа).
        Сервис не ставит диагнозы и не заменяет врача.
      </p>
    </main>
  );
}

export default function StartPage() {
  return (
    <Suspense>
      <StartForm />
    </Suspense>
  );
}
