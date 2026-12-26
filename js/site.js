(function () {
  var btn = document.querySelector(".index-btn");
  var journal = document.getElementById("site-index");
  if (btn && journal) {
    btn.addEventListener("click", function () {
      var open = journal.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("menu-open", open);
      btn.textContent = open ? "Close" : "Index";
    });
    journal.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        journal.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-open");
        btn.textContent = "Index";
      }
    });
  }

  var loupe = document.querySelector(".loupe");
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (loupe && fine && !reduce) {
    document.documentElement.classList.add("has-loupe");
    window.addEventListener("pointermove", function (event) {
      loupe.style.left = event.clientX + "px";
      loupe.style.top = event.clientY + "px";
    });
  }

  var form = document.querySelector("form.enquiry");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var data = new FormData(form);
      if (String(data.get("trap") || "").trim()) return;
      var name = String(data.get("name") || "").trim();
      var business = String(data.get("businessName") || "").trim();
      var type = String(data.get("businessType") || "").trim();
      var contact = String(data.get("contact") || "").trim();
      var message = String(data.get("message") || "").trim();
      var consent = form.querySelector('[name="consent"]');
      var old = form.querySelector(".field-error");
      if (old) old.remove();
      var missing = !name || !business || !contact || !message || !(consent && consent.checked);
      if (missing) {
        var note = document.createElement("p");
        note.className = "field-error";
        note.textContent = "Name, business, contact, message, and the privacy agreement are required.";
        form.insertBefore(note, form.firstChild);
        return;
      }
      var text = [
        "Hi Panthera, I'd like a free demo.",
        "Name: " + name,
        "Business: " + business,
        "Type: " + (type || "—"),
        "Contact: " + contact,
        message
      ].join("\n");
      window.open("https://wa.me/60175141880?text=" + encodeURIComponent(text), "_blank", "noopener,noreferrer");
    });
  }

  var KEY = "panthera-cookie-choice";
  var banner = document.createElement("div");
  banner.className = "banner";
  banner.id = "cookie-banner";
  banner.hidden = true;
  banner.innerHTML = '<p>This page stores only your cookie choice on this device. Analytics stay off.</p><div class="banner-actions"><button type="button" id="cookie-accept">OK</button><button type="button" id="cookie-essential">Essential only</button></div>';
  document.body.appendChild(banner);
  function showBanner() { banner.hidden = false; }
  function choose(value) {
    try { localStorage.setItem(KEY, value); } catch (e) {}
    banner.hidden = true;
  }
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (!saved) showBanner();
  banner.querySelector("#cookie-accept").addEventListener("click", function () { choose("ok"); });
  banner.querySelector("#cookie-essential").addEventListener("click", function () { choose("essential"); });
  var settings = document.querySelector(".legal-links button");
  if (settings) settings.addEventListener("click", showBanner);
})();
