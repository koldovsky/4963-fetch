const headerClock = document.querySelector(".header__clock");

function updateClock() {
  const now = new Date();
  headerClock.textContent = now.toLocaleTimeString('uk');
}

setInterval(updateClock, 1000);
updateClock();