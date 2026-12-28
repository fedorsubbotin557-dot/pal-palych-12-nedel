(function () {
  var shell = document.querySelector("[data-video]");
  if (!shell) return;

  var src = shell.getAttribute("data-video");
  if (!src) return;

  function showVideo() {
    var video = document.createElement("video");
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.setAttribute("aria-label", "Демо-видео");
    var source = document.createElement("source");
    source.src = src;
    source.type = "video/mp4";
    video.appendChild(source);
    var fallback = document.createTextNode(
      "Видео не загрузилось. Обновите страницу или вернитесь в программу."
    );
    video.appendChild(fallback);
    shell.replaceChildren(video);
    shell.classList.add("has-video");
  }

  fetch(src, { method: "HEAD" })
    .then(function (response) {
      if (response.ok) showVideo();
    })
    .catch(function () {
      /* Если сайт открыт как файл, проверка недоступна — остаётся заглушка. */
    });
})();
