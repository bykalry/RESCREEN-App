// Lien : .../c/#<id catbox>/<titre encodé>. Seuls les fichiers de files.catbox.moe sont lus.
(function () {
  // another clip link pasted into the same tab only changes the hash
  window.addEventListener("hashchange", function () { location.reload(); });
  var parts = location.hash.slice(1).split("/");
  var id = parts[0] || "";
  var title = "";
  try { title = decodeURIComponent(parts.slice(1).join("/")); } catch (e) { title = ""; }
  title = title.replace(/[\u0000-\u001f]/g, "").trim().slice(0, 80);

  var v = document.getElementById("v");
  var msg = document.getElementById("msg");
  var t = document.getElementById("t");

  function fail(text) {
    v.hidden = true;
    msg.textContent = text;
    msg.hidden = false;
  }

  if (title) {
    t.textContent = title;
    document.title = title + " · Clip RESCREEN";
  }
  if (!/^[A-Za-z0-9]+\.(mp4|webm)$/.test(id)) {
    fail("Ce lien de clip est incomplet. Demande à la personne qui te l'a envoyé de le copier à nouveau.");
    return;
  }

  var src = "https://files.catbox.moe/" + id;
  v.src = src;
  v.hidden = false;
  v.addEventListener("error", function () {
    fail("Ce clip n'est plus disponible chez l'hébergeur.");
    document.getElementById("actions").hidden = true;
  });

  document.getElementById("dl").href = src;
  document.getElementById("actions").hidden = false;
  var copy = document.getElementById("copy");
  copy.addEventListener("click", function () {
    navigator.clipboard.writeText(location.href).then(function () {
      copy.textContent = "Lien copié";
      setTimeout(function () { copy.textContent = "Copier le lien"; }, 1800);
    });
  });
})();
