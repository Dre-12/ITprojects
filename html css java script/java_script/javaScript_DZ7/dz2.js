const statuses = ['Свободен', 'Занят', 'Отошёл'];
let currentIndex = 0;

const statusText = document.getElementById('status');
const nextStatusButton = document.getElementById('next-status');

nextStatusButton.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % statuses.length;
    statusText.textContent = statuses[currentIndex];
});
