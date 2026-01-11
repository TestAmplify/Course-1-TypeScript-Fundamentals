// Lesson 04 — Async/Await Basics
// Demonstrate sequential vs parallel execution using async/await and Promise.all.

function task(label: string, delayMs: number): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(`${label} done in ${delayMs}ms`), delayMs);
  });
}

async function sequential() {
  console.time("sequential");
  const a = await task("A", 200);
  const b = await task("B", 200);
  console.timeEnd("sequential");
  console.log("[sequential]", a, b);
}

async function parallel() {
  console.time("parallel");
  const [a, b] = await Promise.all([task("A", 200), task("B", 200)]);
  console.timeEnd("parallel");
  console.log("[parallel]", a, b);
}

(async () => {
  await sequential();
  await parallel();
})();

