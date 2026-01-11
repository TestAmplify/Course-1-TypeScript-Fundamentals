// Lesson 01 — What Is Asynchronous Programming
// This file demonstrates synchronous vs asynchronous execution and the event loop order.

// Synchronous logs happen immediately in order.
console.log("[sync] A");

// Asynchronous: schedule a callback to run later (after current call stack is clear).
setTimeout(() => {
  console.log("[async] B (scheduled with setTimeout 0ms)");
}, 0);

console.log("[sync] C");

// Simulate a network call using a Promise that resolves after a delay.
function simulateNetwork(delayMs: number): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`Network response after ${delayMs}ms`);
    }, delayMs);
  });
}

// Consume the promise using then/catch.
simulateNetwork(300)
  .then((msg) => console.log(`[promise] ${msg}`))
  .catch((err) => console.error(`[promise-error]`, err));

// Consume the same promise with async/await inside an async IIFE.
(async () => {
  const msg = await simulateNetwork(200);
  console.log(`[await] ${msg}`);
})();

