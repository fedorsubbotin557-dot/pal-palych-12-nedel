(function () {
  var config = window.SITE_CONFIG || {};
  var url = String(config.TRIBUTE_URL || "").trim();
  var link = document.getElementById("go-link");
  var note = document.getElementById("go-note");

  if (!link || !note) return;

  if (!url) {
    link.href = "../";
    link.textContent = "На главную";
    link.classList.remove("btn-primary");
    link.classList.add("btn-outline");
    note.hidden = false;
    return;
  }

  link.href = url;
  note.hidden = true;
  window.setTimeout(function () {
    window.location.replace(url);
  }, 400);
})();
