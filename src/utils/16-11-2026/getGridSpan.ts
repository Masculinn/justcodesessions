export function getGridSpan(index: number) {
  const position = (index % 12) + 1;

  if (position === 1) return "col-span-2 row-span-2";
  if (position === 4) return "col-span-1 row-span-2";
  if (position > 3 && position % 3 === 0) return "col-span-2 row-span-1";

  return "col-span-1 row-span-1";
}
