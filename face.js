let rotation = 90;
let base_fontsize = 30;
let fontsize = 200;
let id = 0;

function fsize(n, tid)
{
    let html6 = document.getElementById("b5");console.log(`${n}px`);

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

function rotate()
{
    let html1 = document.getElementById("box");
    let html2 = document.getElementById("b1");
    let html3 = document.getElementById("b2");
    let html4 = document.getElementById("b3");
    let html5 = document.getElementById("b4");
    let html6 = document.getElementById("b5");

    id ++;
    html1.style.transform  = `rotate(${rotation}deg)`;
    html2.style.transform  = `rotate(-${rotation}deg)`;
    html3.style.transform  = `rotate(-${rotation}deg)`;
    html4.style.transform  = `rotate(-${rotation}deg)`;
    html5.style.transform  = `rotate(-${rotation}deg)`;
    html6.style.transition = '0s';
    html6.style.backgroundColor = 'rgba(100, 100, 100, 1)';
    html6.style.border = '0.1vw rgba(176, 176, 176, 0) solid';
    html6.offsetHeight;
    html6.style.transition = '2s';
    html6.style.backgroundColor = 'grey';
    html6.style.border = '0.1vw rgb(176, 176, 176) solid';
    html6.style.transform  = `rotate(-${rotation}deg)`;
    html6.style.fontSize = `${fontsize}px`;
    html6.offsetHeight;
    setTimeout(function() {
        fsize(fontsize, id);
    }, 500);
    rotation += 90;
}

