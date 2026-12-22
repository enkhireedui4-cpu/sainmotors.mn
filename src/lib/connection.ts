type Connection = EventTarget & { saveData?: boolean; effectiveType?: string };

export function getConnection(): Connection | undefined {
  return (navigator as Navigator & { connection?: Connection }).connection;
}

export function isSlowConnection(): boolean {
  return /2g|3g/.test(getConnection()?.effectiveType ?? "");
}

export function savesData(): boolean {
  return Boolean(getConnection()?.saveData);
}

export function afterPageLoad(run: () => void): () => void {
  if (document.readyState === "complete") {
    run();
    return () => {};
  }
  window.addEventListener("load", run, { once: true });
  return () => window.removeEventListener("load", run);
}
