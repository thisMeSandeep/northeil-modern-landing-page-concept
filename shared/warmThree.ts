let warmed = false;

export function warmThree() {
  if (warmed || typeof window === "undefined") return;
  warmed = true;


  const run = () => void import("./PearlOrb");

  if ("requestIdleCallback" in window) {
    requestIdleCallback(run, { timeout: 2500 });
  } else {
    setTimeout(run, 1200);
  }
}
