(() => {
  const versionScript = document.currentScript;
  const currentVersion = versionScript && versionScript.dataset.appVersion;
  let checkingForUpdate = false;

  async function checkForUpdate() {
    if (!currentVersion || checkingForUpdate || document.visibilityState !== "visible") return;
    checkingForUpdate = true;
    try {
      const checkUrl = new URL("./index.html", window.location.href);
      checkUrl.searchParams.set("__keyhub_check", String(Date.now()));
      const response = await fetch(checkUrl.href, { cache: "no-store", credentials: "same-origin" });
      if (!response.ok) return;
      const latestHtml = await response.text();
      const latestDocument = new DOMParser().parseFromString(latestHtml, "text/html");
      const latestVersion = latestDocument.querySelector("[data-app-version]")?.dataset.appVersion;
      if (latestVersion && latestVersion !== currentVersion) {
        const destination = new URL("./index.html", window.location.href);
        destination.searchParams.set("v", latestVersion);
        destination.hash = window.location.hash;
        window.location.replace(destination.href);
      }
    } catch (error) {
      console.debug("KeyHub update check will retry later.", error);
    } finally {
      checkingForUpdate = false;
    }
  }

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js", { scope: "./", updateViaCache: "none" })
      .then((registration) => {
        registration.update().catch(() => {});
        window.setInterval(() => {
          if (document.visibilityState === "visible") registration.update().catch(() => {});
        }, 5 * 60 * 1000);
      })
      .catch((error) => console.debug("KeyHub offline cache could not be registered.", error));
  }

  window.addEventListener("load", () => {
    window.setTimeout(checkForUpdate, 15000);
    window.setInterval(checkForUpdate, 60000);
  });
})();
