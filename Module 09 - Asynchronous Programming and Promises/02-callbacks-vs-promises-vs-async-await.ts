// Lesson 02 — Callbacks vs Promises vs Async/Await
// The same operation implemented in three styles for comparison.

// 1) Callback style: error-first callback convention.
function fetchDataCallback(cb: (err: Error | null, data?: string) => void) {
  setTimeout(() => {
    try {
      const data = "result-from-callback";
      cb(null, data);
    } catch (e) {
      cb(e as Error);
    }
  }, 150);
}

fetchDataCallback((err, data) => {
  if (err) {
    console.error("[callback] error:", err.message);
    return;
  }
  console.log("[callback] data:", data);
});

// 2) Promise style: resolve/reject and chain with then/catch.
function fetchDataPromise(): Promise<string> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        resolve("result-from-promise");
      } catch (e) {
        reject(e);
      }
    }, 150);
  });
}

fetchDataPromise()
  .then((data) => console.log("[promise] data:", data))
  .catch((err) => console.error("[promise] error:", (err as Error).message));

// 3) Async/Await style: readable sequential flow.
async function fetchDataAsync(): Promise<string> {
  const data = await fetchDataPromise();
  return data + "-via-async";
}

(async () => {
  try {
    const data = await fetchDataAsync();
    console.log("[async/await] data:", data);
  } catch (err) {
    console.error("[async/await] error:", (err as Error).message);
  }
})();

