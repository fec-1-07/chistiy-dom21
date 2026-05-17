export type ChallengeDay = {
  day: number;
  title: string;
  action: string;
  hint?: string;
};

export const CHALLENGE_21: ChallengeDay[] = [
  { day: 1, title: "СТАРТ", action: "Вынеси 1 агрессивное средство из ванной на балкон" },
  { day: 2, title: "ВОЗДУХ", action: "Проветри 15 минут все спальни" },
  { day: 3, title: "ВОДА", action: "6+ стаканов воды до 18:00" },
  { day: 4, title: "СВЕТ", action: "За 60 мин до сна — только тёплый свет" },
  {
    day: 5,
    title: "ЗАМЕНА",
    action: "Спрей для кухни: вода + капля цитруса вместо хлора",
    hint: "Натуральный усилитель — в чек-листе по запросу",
  },
  { day: 6, title: "ТКАНЬ", action: "Стирка: без кондиционера с резким запахом" },
  {
    day: 7,
    title: "БЕЙДЖ",
    action: "Отметь 7 дней подряд — получи PDF «Дом без токсина»",
    hint: "Напиши в поддержку: ЧЕКЛИСТ",
  },
  { day: 8, title: "ПЫЛЬ", action: "Сухая уборка в спальне (без аэрозолей)" },
  { day: 9, title: "СОН", action: "Экран off за 45 мин до сна" },
  { day: 10, title: "КУХНЯ", action: "Замени губку и проверь срок годности средств" },
  { day: 11, title: "ДВИЖЕНИЕ", action: "20 мин прогулки без телефона" },
  { day: 12, title: "СТРЕСС", action: "3 цикла дыхания 4-4-6" },
  { day: 13, title: "ДЕТИ", action: "Проверь маркировку средств в детской зоне" },
  { day: 14, title: "ПАРА", action: "Синхронный чек-ин с напарником" },
  {
    day: 15,
    title: "АРОМА",
    action: "Вечерний ритуал: 1 капля на диффузор 30 мин",
    hint: "Только при переносимости запахов",
  },
  { day: 16, title: "ШКАФ", action: "Выкинь просрочку из аптечки/косметики" },
  { day: 17, title: "ВАННА", action: "Уборка плитки без едких кислот" },
  { day: 18, title: "ПИТАНИЕ", action: "Без сахара после 19:00" },
  { day: 19, title: "ТИШИНА", action: "15 мин без уведомлений днём" },
  { day: 20, title: "ОТЧЁТ", action: "Сгенерируй карточку недели — поделись" },
  {
    day: 21,
    title: "ФИНАЛ",
    action: "Запись на Wellness Lab (Москва/онлайн)",
    hint: "Слоты в приложении — раздел LAB",
  },
];

export function getTodayAction(day: number): ChallengeDay {
  const clamped = Math.min(Math.max(day, 1), 21);
  return CHALLENGE_21[clamped - 1];
}
