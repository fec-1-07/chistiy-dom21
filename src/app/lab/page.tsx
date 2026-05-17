import Link from "next/link";
import { BrutalHeader } from "@/components/BrutalHeader";

const SLOTS = [
  { date: "15 ИЮН", place: "м. Курская · коворкинг", seats: 3 },
  { date: "29 ИЮН", place: "м. Сокол · студия", seats: 7 },
];

export default function LabPage() {
  return (
    <main className="mx-auto max-w-lg px-4 py-10">
      <BrutalHeader
        tag="Wellness Lab"
        title="Москва офлайн"
        subtitle="90 минут. 15 мест. Без презентации MLM. Практика: дом, сон, ритуалы. Запись через VK или форму — добавите в v2."
      />

      <ul className="mt-8 space-y-4">
        {SLOTS.map((s) => (
          <li key={s.date} className="card-brutal flex justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-bold text-brutal-blood">{s.date}</p>
              <p className="font-bold">{s.place}</p>
            </div>
            <span className="font-mono text-sm font-bold">{s.seats} мест</span>
          </li>
        ))}
      </ul>

      <div className="mt-8 card-brutal bg-brutal-acid">
        <p className="font-mono text-[10px] font-bold uppercase">День 21 в приложении</p>
        <p className="mt-2 text-sm font-bold">
          Откроется автоматически после 20 чек-инов. Принеси QR с главного экрана.
        </p>
      </div>

      <Link href="/app" className="btn-brutal-outline mt-8 block text-center">
        ← В приложение
      </Link>
    </main>
  );
}
