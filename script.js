const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Game state
let gameWon = false;

// Game constants
const gravity = 0.5;

const player = {
    x: 50,
    y: canvas.height - 68, // Start on the ground platform
    width: 32,
    height: 48,
    color: 'red',
    speed: 5,
    dy: 0, // vertical velocity
    jumpStrength: 12,
    grounded: true
};

const platforms = [
    // Ground platform
    { x: 0, y: canvas.height - 20, width: canvas.width, height: 20, color: 'green' },
    // Other platforms
    { x: 150, y: 500, width: 100, height: 20, color: 'green' },
    { x: 300, y: 420, width: 100, height: 20, color: 'green' },
    { x: 450, y: 340, width: 100, height: 20, color: 'green' },
    { x: 600, y: 260, width: 100, height: 20, color: 'green' }
];

const goal = {
    x: 650,
    y: 260 - 100, // Place on top of the last platform
    width: 20,
    height: 100,
    color: 'gold'
};


const keys = {
    right: false,
    left: false,
    up: false
};

function keyDown(e) {
    if (e.key === 'ArrowRight' || e.key === 'd') {
        keys.right = true;
    } else if (e.key === 'ArrowLeft' || e.key === 'a') {
        keys.left = true;
    } else if (e.key === 'ArrowUp' || e.key === ' ' || e.key === 'w') {
        keys.up = true;
    }
}

function keyUp(e) {
    if (e.key === 'ArrowRight' || e.key === 'd') {
        keys.right = false;
    } else if (e.key === 'ArrowLeft' || e.key === 'a') {
        keys.left = false;
    } else if (e.key === 'ArrowUp' || e.key === ' ' || e.key === 'w') {
        keys.up = false;
    }
}

document.addEventListener('keydown', keyDown);
document.addEventListener('keyup', keyUp);

function drawPlayer() {
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);
}

function drawPlatforms() {
    platforms.forEach(platform => {
        ctx.fillStyle = platform.color;
        ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
    });
}

function drawGoal() {
    ctx.fillStyle = goal.color;
    ctx.fillRect(goal.x, goal.y, goal.width, goal.height);
}

function drawWinMessage() {
    ctx.fillStyle = 'white';
    ctx.font = '48px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('You Win!', canvas.width / 2, canvas.height / 2);
}

function update() {
    // Horizontal movement
    if (keys.right) {
        player.x += player.speed;
    }
    if (keys.left) {
        player.x -= player.speed;
    }

    // Jumping
    if (keys.up && player.grounded) {
        player.dy = -player.jumpStrength;
        player.grounded = false;
    }

    // Apply gravity
    player.dy += gravity;
    player.y += player.dy;

    // Platform collision detection
    let onPlatform = false;
    platforms.forEach(platform => {
        if (
            player.x < platform.x + platform.width &&
            player.x + player.width > platform.x &&
            player.y < platform.y + platform.height &&
            player.y + player.height > platform.y
        ) {
            // Check if landing on top
            if (player.dy > 0 && (player.y + player.height - player.dy) <= platform.y) {
                player.y = platform.y - player.height;
                player.dy = 0;
                onPlatform = true;
            }
        }
    });

    player.grounded = onPlatform;

    // Goal collision detection
    if (
        player.x < goal.x + goal.width &&
        player.x + player.width > goal.x &&
        player.y < goal.y + goal.height &&
        player.y + player.height > goal.y
    ) {
        gameWon = true;
    }
}


function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawPlayer();
    drawPlatforms();
    drawGoal();

    if (gameWon) {
        drawWinMessage();
    } else {
        update();
    }

    requestAnimationFrame(gameLoop);
}

gameLoop();
