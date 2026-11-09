function toggleHamburger() {
  document.getElementsByClassName("hamburger")[0].classList.toggle("active");
  document.getElementsByClassName("dropdown")[0].classList.toggle("active");
}

function toggleTheme() {
  let html = document.getElementsByTagName("html")[0];
  let themeMode = html.getAttribute("data-theme") == "light" ? "dark" : "light";
  html.setAttribute("data-theme", themeMode);
}

window.onclick = function(event) {
  // Add event listener on window
  // Check if you have to hide dropdown
  if (
    event.target.matches(".hamburger") ||
    event.target.matches(".hamburger-default")
  ) {
    return;
  }
  if (
    document
      .getElementsByClassName("dropdown")[0]
      .classList.contains("active") &&
    !event.target.matches(".dropdown")
  ) {
    toggleHamburger();
  }
};
