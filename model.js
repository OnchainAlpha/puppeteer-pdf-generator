"use strict";
function printPlan({ format = "A4", landscape = false, margin = 20, rows = 70 } = {}) {
  if (!["A4", "Letter"].includes(format) || typeof landscape !== "boolean")
    throw new Error("Choose a paper size and orientation.");
  if (
    !Number.isInteger(margin) ||
    margin < 5 ||
    margin > 40 ||
    !Number.isInteger(rows) ||
    rows < 1 ||
    rows > 150
  )
    throw new Error("Use margins from 5 to 40 mm and 1 to 150 rows.");
  const size = format === "A4" ? [210, 297] : [215.9, 279.4];
  const [width, height] = landscape ? size.reverse() : size;
  const innerWidth = width - 2 * margin,
    innerHeight = height - 2 * margin;
  const capacity = Math.floor((innerHeight - 17) / 8);
  const pages = [];
  for (let first = 1; first <= rows; first += capacity) {
    const last = Math.min(rows, first + capacity - 1);
    pages.push({ first, last, count: last - first + 1 });
  }
  return { width, height, innerWidth, innerHeight, capacity, pages };
}
if (typeof module !== "undefined") module.exports = { printPlan };
