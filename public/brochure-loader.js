const loader = document.querySelector("[data-brochure-loader]");

if (loader) {
  const state = loader.querySelector("[data-brochure-status]");
  const percent = loader.querySelector("[data-brochure-percent]");
  const progress = loader.querySelector("progress");
  const fallback = loader.querySelector("[data-brochure-fallback]");
  const controller = new AbortController();
  let launched = false;

  function report(value) {
    if (Number(progress.value) === value && progress.hasAttribute("value")) return;
    progress.value = value;
    percent.textContent = value + "%";
  }

  function open(url) {
    if (launched) return;
    launched = true;
    window.location.replace(url);
  }

  async function load() {
    try {
      const response = await fetch(fallback.href, { signal: controller.signal });
      if (!response.ok || !response.headers.get("content-type")?.includes("application/pdf")) {
        throw new Error("Invalid PDF response");
      }

      const total = Number(response.headers.get("content-length")) || Number(loader.dataset.bytes);
      const reader = response.body?.getReader();
      let pdf;

      if (reader) {
        const chunks = [];
        let loaded = 0;
        if (!total) {
          progress.removeAttribute("value");
          percent.textContent = "";
        }
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          chunks.push(value);
          loaded += value.byteLength;
          if (total) report(Math.max(1, Math.min(99, Math.floor(loaded * 100 / total))));
        }
        pdf = new Blob(chunks, { type: "application/pdf" });
      } else {
        pdf = await response.blob();
      }

      if (controller.signal.aborted) return;
      if (!pdf.size) throw new Error("Empty PDF response");
      const destination = navigator.pdfViewerEnabled === false ? fallback.href : URL.createObjectURL(pdf);
      state.textContent = loader.dataset.ready;
      report(100);
      requestAnimationFrame(() => requestAnimationFrame(() => open(destination)));
      setTimeout(() => open(destination), 80);
    } catch {
      if (controller.signal.aborted) return;
      state.textContent = loader.dataset.error;
      percent.textContent = "";
      progress.hidden = true;
      fallback.hidden = false;
    }
  }

  addEventListener("pagehide", () => controller.abort(), { once: true });
  void load();
}
