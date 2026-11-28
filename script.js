const greeting = document.querySelector('#greeting');
const button = document.querySelector('#toggle-btn');

button?.addEventListener('click', () => {
  const isDefault = greeting.textContent === 'Hello, World!';
  greeting.textContent = isDefault ? 'Hello, Modern Web!' : 'Hello, World!';
});
