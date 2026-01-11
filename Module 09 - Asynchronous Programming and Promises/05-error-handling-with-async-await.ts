// Lesson 05 — Error Handling with Async/Await
// Show try/catch, error wrapping, and finally for cleanup.

function mayFail(label: string, failRate = 0.5): Promise<string> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < failRate) reject(new Error(`${label} failed`));
      else resolve(`${label} succeeded`);
    }, 150);
  });
}

async function safeRun(label: string) {
  try {
    const res = await mayFail(label);
    return { ok: true, value: res } as const;
  } catch (err) {
    const wrapped = new Error(`[context:${label}] ${(err as Error).message}`);
    return { ok: false, error: wrapped } as const;
  } finally {
    // This always runs; place cleanup here if needed.
  }
}

(async () => {
  const r1 = await safeRun("step-1");
  const r2 = await safeRun("step-2");
  console.log("[safeRun]", r1, r2);
})();

