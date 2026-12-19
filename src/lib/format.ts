// Tarih ve saatleri ekranda gösterilecek Türkçe biçime çevirir.

// "2026-05-20" → "20 Mayıs 2026"
export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("tr-TR", {
    dateStyle: "long",
    timeZone: "UTC",
  });
}

// "2026-05-20T11:30:00.000Z" → "14:30" (Türkiye saati)
export function formatTime(timestamp: string): string {
  return new Date(timestamp).toLocaleTimeString("tr-TR", {
    timeStyle: "short",
    timeZone: "Europe/Istanbul",
  });
}

// "2026-05-20" → "Mayıs 2026"
export function formatMonthYear(date: string): string {
  return new Date(date).toLocaleDateString("tr-TR", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

// "2026-05-20" → "Çar"
export function formatWeekday(date: string): string {
  return new Date(date).toLocaleDateString("tr-TR", {
    weekday: "short",
    timeZone: "UTC",
  });
}

// "2026-05-20" → "20"
export function formatDay(date: string): string {
  return new Date(date).toLocaleDateString("tr-TR", {
    day: "numeric",
    timeZone: "UTC",
  });
}

// "2026-05-20" → "20 May"
export function formatShortDate(date: string): string {
  return new Date(date).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
}

// Tarihe göre sıralı kayıtları "Mayıs 2026" gibi ay başlıkları altında toplar.
export function groupByMonth<T extends { date: string }>(
  items: T[],
): [string, T[]][] {
  const groups = new Map<string, T[]>();
  for (const item of items) {
    const month = formatMonthYear(item.date);
    groups.set(month, [...(groups.get(month) ?? []), item]);
  }
  return [...groups];
}
