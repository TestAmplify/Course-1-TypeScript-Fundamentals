// Lesson 06 — Parallel vs Sequential Execution
// Compare sequential awaits vs Promise combinators and measure timings.

function work(id: number, delayMs: number, shouldFail = false): Promise<string> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) reject(new Error(`task-${id} failed`));
      else resolve(`task-${id} done in ${delayMs}ms`);
    }, delayMs);
  });
}

async function runSequential() {
  console.time("seq");
  const r1 = await work(1, 200);
  const r2 = await work(2, 300);
  const r3 = await work(3, 100);
  console.timeEnd("seq");
  console.log("[seq]", r1, r2, r3);
}

async function runParallelAll() {
  console.time("all");
  const results = await Promise.all([work(1, 200), work(2, 300), work(3, 100)]);
  console.timeEnd("all");
  console.log("[all]", results);
}

async function runParallelAllSettled() {
  console.time("allSettled");
  const results = await Promise.allSettled([work(1, 200), work(2, 300, true), work(3, 100)]);
  console.timeEnd("allSettled");
  console.log("[allSettled]", results);
}

(async () => {
  await runSequential();
  await runParallelAll();
  await runParallelAllSettled();
})();

