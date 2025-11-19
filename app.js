console.dir(document);
const ele1 = document.querySelector("h1");


ele1.addEventListener('click', (e) => {
    console.log(e);
    const val1 = 'rgba(' + ran() + ',' + ran() + ',' + ran() + ')';
    const val2 = 'rgba(' + ran() + ',' + ran() + ',' + ran() + ',0.8)';
    ele1.style.color = val1;

    ele1.style.backgroundColor = val2;
})

function ran() {
    const temp = Math.floor(Math.random() * 256);
    return temp;
}


const box = document.querySelector('.box');
const h1Maker = document.querySelector('h1');
const gameBoard = document.querySelector('.game');
const dim = gameBoard.getBoundingClientRect();
const enes = [];
const game = { size: 30, x: dim.left, y: dim.top, speed: 10, counter: 0, max: 10 };
const keyz = { ArrowRight: false, ArrowLeft: false, ArrowUp: false, ArrowDown: false };
box.style.position = 'absolute';
box.style.border = '1px solid black';
box.style.width = game.size + 'px';
box.style.height = game.size + 'px';
box.style.top = game.y + 'px';
box.style.left = game.x + 'px';
box.style.backgroundColor = 'red';

// movement

let move = window.requestAnimationFrame(updatePos);
document.addEventListener('keydown', (e) => {
    if (e.code in keyz) {
        keyz[e.code] = true;
    }
})

document.addEventListener('keyup', (e) => {
    if (e.code in keyz) {
        keyz[e.code] = false;
    }
})

h1Maker.addEventListener('click', (e) => {
    const el = maker('div');
})

function maker(eleType) {
    game.counter++;
    const ele = document.createElement('div');
    ele.textContent = game.counter;
    ele.classList.add('enemy');
    enes.push(ele);
    ele.style.left = ranNum(dim.left, dim.width - game.size) + 'px';
    ele.style.top = ranNum(dim.top, dim.height - game.size) + 'px';
    ele.style.backgroundColor = 'rgb('+ranNum(0,255)+','+ranNum(0,255)+','+ranNum(0,255)+')';
    ele.dirX = ranNum(0,9);
    ele.addEventListener('click',(e)=>{
        console.log(ele.dir);
       isCol(ele,box);
    })

    return gameBoard.appendChild(ele);
}

function ranNum(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

function isCol(aEl,bEl){
    let a = aEl.getBoundingClientRect();
    let b = bEl.getBoundingClientRect();
    let overTop = !((a.right < b.left) || (a.left > b.right) || (a.bottom < b.top) || (a.top > b.bottom));
    console.log(overTop);
    return overTop;
}

function updatePos() {
    if (keyz.ArrowLeft && game.x > dim.left ) {
        game.x -= game.speed;
        // updatePos();
    } else if (keyz.ArrowRight && game.x < (dim.right - game.size-game.speed)) {
        game.x += game.speed;
        // updatePos();
    }
    if (keyz.ArrowUp && game.y > dim.top) {
        game.y -= game.speed;
        // updatePos();
    } else if (keyz.ArrowDown && game.y < (dim.bottom - game.size-game.speed)) {
        game.y += game.speed;
        // updatePos();
    }

    box.style.left = game.x + 'px';
    box.style.top = game.y + 'px';
    // console.log(game.max);
    if(ranNum(0,100)==10 && game.max >= enes.length){
       const newEle =  maker('div');
    }

    enes.forEach((enemy,index)=>{
        let x = enemy.offsetLeft;
        let y = enemy.offsetTop;
        if(x> (dim.right-30) || x < 0) {
            enemy.dirX *= -1;
        }
        x += enemy.dirX;
        if(isCol(enemy,box)){
            console.log('hit');
            enemy.remove();
            enes.splice(index,1);
        }
        enemy.style.left = x + 'px';
    })
    move = window.requestAnimationFrame(updatePos);
}

for (let i = 0; i < 30; i++) {
    game.x += 10;
    box.style.left = game.x + 'px';
}