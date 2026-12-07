// Affiche le numéro et la taille de la dernière version sous le bouton (sans réseau : le texte de base reste).
fetch("https://api.github.com/repos/bykalry/RESCREEN-App/releases/latest")
  .then((r) => (r.ok ? r.json() : null))
  .then((rel) => {
    const exe = rel?.assets?.find((a) => a.name === "RESCREEN-setup.exe");
    if (!exe) return;
    const text = `Version ${rel.tag_name.replace(/^v/, "")} · ${Math.round(exe.size / 1e6)} Mo · Windows 10 et 11 · gratuit, sans pub`;
    document.querySelectorAll("[data-version]").forEach((el) => (el.textContent = text));
  })
  .catch(() => {});
