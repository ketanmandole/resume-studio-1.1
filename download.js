(function () {
  function install() {
    const button = document.getElementById("downloadBtn");
    if (!button) return;

    button.addEventListener("click", function () {
      button.textContent = "Opening save...";
      window.print();
      setTimeout(function () {
        button.textContent = "Save PDF";
      }, 1200);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", install);
  } else {
    install();
  }
})();
