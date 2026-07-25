const SEASON_BY_MONTH: Record<number, string> = {
  1: "Winter",
  2: "Winter",
  3: "Winter",
  4: "Spring",
  5: "Spring",
  6: "Spring",
  7: "Summer",
  8: "Summer",
  9: "Summer",
  10: "Autumn",
  11: "Autumn",
  12: "Autumn",
};

function pad2(n: number): string {
  return n.toString().padStart(2, "0");
}

export function currentWeekWednesday(today: Date): string {
  const day = today.getDay();
  const daysUntilWed = (3 - day + 7) % 7;
  const wed = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  wed.setDate(wed.getDate() + daysUntilWed);
  return `${wed.getFullYear()}-${pad2(wed.getMonth() + 1)}-${pad2(wed.getDate())}`;
}

export function currentMonth(today: Date): string {
  return `${today.getFullYear()}-${pad2(today.getMonth() + 1)}`;
}

export function currentQuarter(today: Date): string {
  return `${today.getFullYear()}-${SEASON_BY_MONTH[today.getMonth() + 1]}`;
}
