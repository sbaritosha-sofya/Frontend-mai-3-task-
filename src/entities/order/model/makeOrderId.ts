function randomOrderId(): string {
  const time = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = Math.random().toString(36).slice(2, 5).toUpperCase();
  return `LT-${time}${rand}`;
}

export function makeOrderId(existingIds: readonly string[] = []): string {
  const taken = new Set(existingIds);
  let id = randomOrderId();
  while (taken.has(id)) {
    id = randomOrderId();
  }
  return id;
}
