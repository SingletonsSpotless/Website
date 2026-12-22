(function () {
  var S = window.SITE_SETTINGS || {};

  document.getElementById("year").textContent = new Date().getFullYear();

  // Mobile menu
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.querySelector(".main-nav");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") nav.classList.remove("open");
  });

  // Review & Facebook buttons (hidden until links are set)
  [["review-link", S.googleReviewUrl], ["facebook-link", S.facebookUrl]].forEach(function (p) {
    var el = document.getElementById(p[0]);
    if (p[1]) el.href = p[1]; else el.style.display = "none";
  });

  // Availability calendar
  if (S.calendarEmbedUrl) {
    var box = document.getElementById("calendar");
    box.innerHTML = "";
    var f = document.createElement("iframe");
    f.src = S.calendarEmbedUrl;
    f.title = "Availability calendar";
    f.loading = "lazy";
    box.appendChild(f);
    box.classList.add("has-calendar");
  }

  // Quote form
  var form = document.getElementById("quote-form");
  var status = document.getElementById("form-status");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!S.quoteFormEndpoint) {
      status.textContent = "Online quotes are almost ready! For now, please call or text (360) 660-4863.";
      status.className = "form-status warn";
      return;
    }
    status.textContent = "Sending...";
    status.className = "form-status";
    fetch(S.quoteFormEndpoint, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    }).then(function (r) {
      if (!r.ok) throw new Error();
      form.reset();
      status.textContent = "Thank you! We'll be in touch soon.";
      status.className = "form-status ok";
    }).catch(function () {
      status.textContent = "Sorry, something went wrong. Please call or text (360) 660-4863.";
      status.className = "form-status warn";
    });
  });
})();
