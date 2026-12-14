document.addEventListener("DOMContentLoaded", function () {
  var pills = document.querySelectorAll("[data-pub-filter]");
  var list = document.getElementById("home-pub-list");
  var moreCta = document.getElementById("home-pub-more");

  if (!pills.length || !list) return;

  var rows = list.querySelectorAll(".pub-row");

  function applyFilter(mode) {
    pills.forEach(function (btn) {
      var active = btn.getAttribute("data-pub-filter") === mode;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    rows.forEach(function (row) {
      var isRecent = row.getAttribute("data-recent") === "true";
      row.classList.toggle("is-hidden", mode === "recent" && !isRecent);
    });

    if (moreCta) {
      moreCta.style.display = mode === "recent" ? "" : "none";
    }
  }

  pills.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyFilter(btn.getAttribute("data-pub-filter"));
    });
  });

  applyFilter("recent");
});
