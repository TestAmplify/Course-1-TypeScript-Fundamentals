// Lesson 03 — Creating and Consuming Promises
// Create a promise, resolve/reject it, and consume via then/catch and await.

function randomOutcome(delayMs: number): Promise<string> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const ok = Math.random() > 0.5;
      if (ok) resolve(`Success after ${delayMs}ms`);
      else reject(new Error(`Failure after ${delayMs}ms`));
    }, delayMs);
  });
}

// Consume with then/catch.
randomOutcome(250)
  .then((msg) => console.log("[then]", msg))
  .catch((err) => console.error("[catch]", (err as Error).message))
  .finally(() => console.log("[finally] done with then/catch consumption"));

// Consume with async/await.
(async () => {
  try {
    const msg = await randomOutcome(200);
    console.log("[await]", msg);
  } catch (err) {
    console.error("[await-catch]", (err as Error).message);
  } finally {
    console.log("[await-finally] done with async/await consumption");
  }
})();

