document.addEventListener("DOMContentLoaded", function () {
  var otps = document.querySelectorAll(".header-otp-input");
  otps.forEach(function (input, i) {
    input.addEventListener("input", function () {
      input.value = input.value.replace(/[^0-9]/g, "").slice(0, 1);
      if (input.value && otps[i + 1]) otps[i + 1].focus();
    });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Backspace" && !input.value && otps[i - 1]) otps[i - 1].focus();
    });
  });
  var timerEl = document.querySelector(".header-timer");
  if (timerEl) { var s = 60; var t = setInterval(function () { s--; timerEl.textContent = "(00:" + (s < 10 ? "0" + s : s) + ")"; if (s <= 0) { clearInterval(t); timerEl.textContent = "(00:00)"; } }, 1000); }
  document.querySelectorAll(".header-field-eye").forEach(function (btn) {
    btn.addEventListener("click", function () { var field = btn.closest(".header-field").querySelector(".header-input"); field.type = field.type === "password" ? "text" : "password"; });
  });
  document.querySelectorAll(".header-type").forEach(function (btn) {
    btn.addEventListener("click", function () { document.querySelectorAll(".header-type").forEach(function (b) { b.classList.remove("header-type-active"); }); btn.classList.add("header-type-active"); });
  });
  document.querySelectorAll(".header-form").forEach(function (form) {
    form.addEventListener("submit", function (e) { e.preventDefault(); var next = form.getAttribute("data-next"); if (next) window.location.href = next; });
  });
  document.querySelectorAll(".header-stepper").forEach(function (step) {
    var num = step.querySelector(".header-stepper-num");
    var minus = step.querySelector(".header-stepper-minus");
    var plus = step.querySelector(".header-stepper-plus");
    if (minus) minus.addEventListener("click", function () { var v = parseInt(num.textContent) || 1; if (v > 1) num.textContent = v - 1; });
    if (plus) plus.addEventListener("click", function () { var v = parseInt(num.textContent) || 1; num.textContent = v + 1; });
  });
  document.querySelectorAll(".header-faq-item").forEach(function (btn) { btn.addEventListener("click", function () { btn.classList.toggle("header-faq-item-open"); }); });
  var searchInput = document.querySelector(".header-faq-search-input");
  if (searchInput) { searchInput.addEventListener("input", function () { var q = searchInput.value.toLowerCase(); document.querySelectorAll(".header-faq-item").forEach(function (btn) { btn.style.display = btn.textContent.toLowerCase().includes(q) ? "flex" : "none"; }); }); }
  document.querySelectorAll(".header-faq-menu-btn").forEach(function (btn) {
    btn.addEventListener("click", function () { document.querySelectorAll(".header-faq-menu-btn").forEach(function (b) { b.classList.remove("header-faq-menu-btn-active"); }); btn.classList.add("header-faq-menu-btn-active"); });
  });
});
// Header-contact support
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".header-card").forEach(function (card) {
    card.addEventListener("click", function () {
      document.querySelectorAll(".header-card").forEach(function (c) {
        c.classList.remove("header-card-active");
      });
      card.classList.add("header-card-active");
    });
  });
  document.querySelectorAll(".header-faq-item").forEach(function (item) {
    item.addEventListener("click", function () {
      document.querySelectorAll(".header-faq-item").forEach(function (i) {
        i.classList.remove("header-faq-item-active");
      });
      item.classList.add("header-faq-item-active");
    });
  });
  var form = document.querySelector(".header-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var box = form.querySelector(".header-textarea");
      var msg = form.querySelector(".header-form-msg");
      if (!box.value.trim()) {
        box.focus();
        return;
      }
      msg.classList.add("header-form-msg-show");
      box.value = "";
    });
  }

});
//header-Report-concern page
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".header-option").forEach(function (opt) {
    opt.addEventListener("click", function () {
      document.querySelectorAll(".header-option").forEach(function (o) {
        o.classList.remove("header-option-active");
      });
      opt.classList.add("header-option-active");
    });
  });
  var fileInput = document.querySelector(".header-file");
  var fileName = document.querySelector(".header-file-name");
  if (fileInput && fileName) {
    fileInput.addEventListener("change", function () {
      fileName.textContent = fileInput.files.length ? fileInput.files[0].name : "";
    });
  }
  var form = document.querySelector(".header-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var checked = document.querySelector(".header-radio:checked");
      var text = form.querySelector(".header-textarea");
      if (!checked) { alert("Please select a category."); return; }
      if (!text.value.trim()) { text.focus(); return; }
      form.submit();
    });
  }

});