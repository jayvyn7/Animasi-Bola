const ball = document.getElementById('ball');
const startButton = document.getElementById('start');

startButton.addEventListener('click', () => {
    ball.style.transform = 'translateX(300px)';
});
