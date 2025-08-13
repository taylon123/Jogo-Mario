const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');
const cloud = document.querySelector('.cloud');
const gameOver = document.querySelector('.game-over');
const restartButton = document.querySelector('.restart');
const counter = document.querySelector('.counter');
const changeSkinButton = document.querySelector('.change-skin');

let score = 0;
let gameLoop;
let currentMario = 1; // começa com mario.gif

const jump = () => {
    if (!mario.classList.contains('jump')) {
        mario.classList.add('jump');
        setTimeout(() => {
            mario.classList.remove('jump');
        }, 500);
    }
};

const startGame = () => {
    score = 0;
    counter.textContent = score;
    gameLoop = setInterval(() => {
        const pipePosition = pipe.offsetLeft;
        const marioPosition = +window.getComputedStyle(mario).bottom.replace('px', '');
        const cloudPosition = +window.getComputedStyle(cloud).left.replace('px', '');

        if (pipePosition <= 100 && pipePosition > 0 && marioPosition < 60) {
            // Para os elementos
            pipe.style.animationPlayState = 'paused';
            cloud.style.animationPlayState = 'paused';

            mario.style.animation = 'none';
            mario.style.bottom = `${marioPosition}px`;

            mario.src = './ima/game-over.png';
            mario.style.width = '70px';
            mario.style.marginLeft = '35px';

            gameOver.style.visibility = 'visible';

            clearInterval(gameLoop);
        } else {
            score++;
            counter.textContent = score;
        }
    }, 100);
};

const restart = () => {
    gameOver.style.visibility = 'hidden';

    // Reinicia animações
    pipe.style.animation = 'pipe-animations 1.5s infinite linear';
    pipe.style.animationPlayState = 'running';
    cloud.style.animationPlayState = 'running';

    // Reinicia Mario
    mario.src = currentMario === 1 ? './ima/mario.gif' : './ima/mario2.gif';
    mario.style.width = '130px';
    mario.style.bottom = '0px';
    mario.style.marginLeft = '';
    mario.style.animation = '';

    startGame();
};

const changeMarioSkin = () => {
    if (currentMario === 1) {
        mario.src = './ima/mario2.gif';
        currentMario = 2;
    } else {
        mario.src = './ima/mario.gif';
        currentMario = 1;
    }
};

document.addEventListener('keydown', jump);
document.addEventListener('touchstart', jump);
restartButton.addEventListener('click', restart);
changeSkinButton.addEventListener('click', changeMarioSkin);

startGame();
