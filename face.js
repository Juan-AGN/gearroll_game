let rotation = 10;
let base_fontsize = 30;
let fontsize = 200;
let id = 0;
let html6;


let strength = 30;
let cooldown = 1;

function fsize(n, tid)
{
    let html6 = document.getElementById("b5");

    if (n - 50 > base_fontsize && id == tid)
    {
        console.log(`${n}px`);
        html6.style.fontSize = `${n}px`;
        setTimeout(function() {
            fsize(n - 500, tid);
        }, 100);
    }
    if (id == tid)
    {
        id = 0;
        html6.style.fontSize = `${base_fontsize}px`;
    }
}

function rotate(i)
{
    console.log(i, id)
    if (i == 1 && id == 1)
    {
        id = 0;
        return ;
    }
    if (i == 1 && id == 0)
        id = 1;
    if (i == 0 && id == 0)
        return ;
    let html1 = document.getElementById("box");
    let html2 = document.getElementById("b1");
    let html3 = document.getElementById("b2");
    let html4 = document.getElementById("b3");
    let html5 = document.getElementById("b4");
    let html6 = document.getElementById("b5");

    html1.style.transform  = `rotate(${rotation}deg)`;
    html2.style.transform  = `rotate(${rotation}deg)`;
    html3.style.transform  = `rotate(${rotation}deg)`;
    html4.style.transform  = `rotate(${rotation}deg)`;
    html5.style.transform  = `rotate(${rotation}deg)`;
    html6.style.transform  = `rotate(-${rotation - 3}deg)`;
    rotation += strength;
        setTimeout(function() {
            rotate(0);
        }, cooldown);
}

window.onload = function() {
    html6 = document.getElementById("b5");

    html6.addEventListener('click', function() { rotate(1) });
}

