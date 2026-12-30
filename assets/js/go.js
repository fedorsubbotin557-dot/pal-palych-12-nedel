(function () {
  var config = window.SITE_CONFIG || {};
  var link = document.getElementById("go-link");
  var note = document.getElementById("go-note");

  var mode = String(config.PAYMENT_MODE || "").trim().toLowerCase();
  var tribute = String(config.TRIBUTE_URL || "").trim();
  if (!mode) mode = tribute ? "tribute" : "manual";

  // Tribute mode (на будущее): уводим на витрину.
  if (mode === "tribute" && tribute) {
    if (link) link.href = tribute;
    if (note) note.hidden = true;
    window.setTimeout(function () {
      window.location.replace(tribute);
    }, 400);
    return;
  }

  // Manual mode: кнопка Telegram + необязательные реквизиты СБП.
  var tgUrl = String(config.TELEGRAM_URL || "").trim();
  var handle = String(config.TELEGRAM_HANDLE || "").trim();
  if (!tgUrl && handle) tgUrl = "https://t.me/" + handle.replace(/^@+/, "");
  if (tgUrl && !/^https?:\/\//i.test(tgUrl)) tgUrl = "https://t.me/" + tgUrl.replace(/^@+/, "");

  var DEFAULT_TEXTS = {
    pdf: "Привет! Я по поводу «12 недель дома». Хочу приобрести PDF за 990 рублей.",
    diary: "Привет! Я по поводу «12 недель дома». Хочу приобрести PDF + дневник за 1 480 рублей.",
    default: "Привет! Я по поводу «12 недель дома»."
  };
  var configTexts = {
    pdf: config.TG_TEXT_PDF,
    diary: config.TG_TEXT_DIARY,
    default: config.TG_TEXT_DEFAULT
  };
  function tgText(plan) {
    var t = String(configTexts[plan] || "").trim() || DEFAULT_TEXTS[plan] || DEFAULT_TEXTS.default;
    return t;
  }
  function tgLinkWithText(base, text) {
    // t.me/<ник>?text=... — открывает чат с вписанным сообщением (покупатель жмёт «Отправить»).
    return base + (base.indexOf("?") >= 0 ? "&" : "?") + "text=" + encodeURIComponent(text);
  }

  var tgLinks = document.querySelectorAll("[data-tg-link]");
  var i;
  for (i = 0; i < tgLinks.length; i++) {
    if (tgUrl) {
      tgLinks[i].setAttribute("href", tgLinkWithText(tgUrl, tgText("default")));
      tgLinks[i].hidden = false;
    } else {
      tgLinks[i].hidden = true;
    }
  }

  var planLinks = document.querySelectorAll("[data-tg-plan]");
  for (i = 0; i < planLinks.length; i++) {
    var plan = planLinks[i].getAttribute("data-tg-plan") || "default";
    if (tgUrl) {
      planLinks[i].setAttribute("href", tgLinkWithText(tgUrl, tgText(plan)));
      planLinks[i].hidden = false;
    } else {
      planLinks[i].hidden = true;
    }
  }
  if (note) note.hidden = !!tgUrl;

  var sbpPhone = String(config.SBP_PHONE || "").trim();
  var sbpRecipient = String(config.SBP_RECIPIENT || "").trim();
  var details = document.getElementById("sbp-details");
  var phoneEl = document.getElementById("sbp-phone");
  var recipientEl = document.getElementById("sbp-recipient");
  var recipientLine = document.getElementById("sbp-recipient-line");
  var copyBtn = document.getElementById("sbp-copy");

  if (details && phoneEl && sbpPhone) {
    phoneEl.textContent = sbpPhone;
    if (recipientEl && recipientLine) {
      if (sbpRecipient) {
        recipientEl.textContent = sbpRecipient;
        recipientLine.hidden = false;
      } else {
        recipientLine.hidden = true;
      }
    }
    details.hidden = false;
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var done = function () {
          copyBtn.textContent = "Номер скопирован";
          window.setTimeout(function () {
            copyBtn.textContent = "Скопировать номер";
          }, 2000);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(sbpPhone).then(done, function () {});
        } else {
          try {
            var ta = document.createElement("textarea");
            ta.value = sbpPhone;
            ta.setAttribute("readonly", "");
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            document.body.removeChild(ta);
            done();
          } catch (e) {}
        }
      });
    }
  }
})();
