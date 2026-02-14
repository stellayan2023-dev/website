setTimeout(function () {
  const hello = document.getElementById("hello");
  const modeBox = document.getElementById("mode-choose");

  hello.style.display = "none";
  modeBox.style.display = "block";
}, 4000);

const lightBtn = document.getElementById("light-button");
lightBtn.onclick = function () {
  const overlay = document.getElementById("flash-overlay");
  overlay.classList.add("flash-white");

  setTimeout(function () {
    window.location.href = "light.html";
  }, 500);
};

const darkBtn = document.getElementById("dark-button");
darkBtn.onclick = function () {
  window.location.href = "dark.html";
};
