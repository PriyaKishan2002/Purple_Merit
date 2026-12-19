
export function toMinutes(value) {
  const match = value.trim().match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!match) return null;

  let hours = Number(match[1]) % 12;
  if (match[3].toUpperCase() === "PM") hours += 12;

  return hours * 60 + Number(match[2]);
}

export function formatTime(minutes) {
  const hours = Math.floor(minutes / 60);
  const suffix = hours >= 12 ? "PM" : "AM";
  const hour = hours % 12 || 12;
  const minute = String(minutes % 60).padStart(2, "0");
  return `${hour}:${minute} ${suffix}`;
}

export function getTimeOptions() {
  return Array.from({ length: 36 }, (_, i) =>
    formatTime(360 + i * 30)
  );
}

export function hasOverlap(start, end, ranges) {
  return ranges.some((range) => {
    const [from, to] = range.split(" – ").map(toMinutes);
    return start < to && end > from;
  });
}

export function isStartOccupied(time, ranges) {
  const value = toMinutes(time);

  return ranges.some((range) => {
    const [from, to] = range.split(" – ").map(toMinutes);
    return value >= from && value < to;
  });
}
