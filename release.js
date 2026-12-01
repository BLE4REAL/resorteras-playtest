"use strict";

async function loadRelease() {
  const button = document.getElementById("download");
  try {
    const response = await fetch("release.json", { cache: "no-store" });
    if (!response.ok) throw new Error("Release unavailable");
    const release = await response.json();
    const url = new URL(release.url);
    if (url.origin !== "https://github.com" ||
        !url.pathname.startsWith("/BLE4REAL/resorteras-playtest/releases/") ||
        !url.pathname.endsWith(".7z") || !/^[a-f0-9]{64}$/.test(release.sha256)) {
      throw new Error("Invalid release metadata");
    }
    document.getElementById("version").textContent =
      `Versión ${release.version} · ${(release.sizeBytes / 1048576).toFixed(1).replace(".", ",")} MB`;
    button.href = url.href;
    button.removeAttribute("aria-disabled");
    document.getElementById("checksum").textContent = release.sha256;
    document.getElementById("verification").hidden = false;
  } catch {
    document.getElementById("version").textContent = "Descarga temporalmente no disponible";
    document.getElementById("error").hidden = false;
  }
}

loadRelease();
