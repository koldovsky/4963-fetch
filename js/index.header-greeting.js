const greetings = [
  'Hello there!',
  'Welcome aboard!',
  'Nice to see you!',
  'Glad you are here!',
  'Have a great day!',
];


function getRandomColor() {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

function updateHeadingGreeting() {
  const heading = document.querySelector('.header__title');
  heading.style.color = getRandomColor();

  const randomGreeting = greetings[Math.floor(Math.random() * greetings.length)];
  heading.textContent = randomGreeting;
}

updateHeadingGreeting();