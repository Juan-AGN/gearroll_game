let rotation = 10;
let base_fontsize = 30;
let fontsize = 200;
let id = 0;
let flag = 0;
let count = rotation;
let score = 0;

let strength = 30;
let cooldown = 100;

function rotate()
{
    console.log("a");
    let html1 = document.getElementById("box");
    let html2 = document.getElementById("b1");
    let html3 = document.getElementById("b2");
    let html4 = document.getElementById("b3");
    let html5 = document.getElementById("b4");
    let html6 = document.getElementById("b5");
    let html5s = document.getElementById("b4s");
    let htmls = document.getElementById("scorep");

    html1.style.transform  = `rotate(${rotation}deg)`;
    html2.style.transform  = `rotate(${rotation}deg)`;
    html3.style.transform  = `rotate(${rotation}deg)`;
    html4.style.transform  = `rotate(${rotation}deg)`;
    html5.style.transform  = `rotate(${rotation}deg)`;
    html5s.style.transform  = `rotate(${rotation}deg)`;
    html6.style.transform  = `rotate(-${rotation - 3}deg)`;
    if (count > 360)
    {
        count = 0;
        score ++;
        htmls.innerHTML = `${score}`;
        htmls.style.color = `#fefefeff`;
        htmls.style.transform  = `rotate(60deg)`;
    }
    else if (count > 60)
        htmls.style.color = `#6c6c6c`;
    else if (count > 10)
            htmls.style.transform  = `rotate(0deg)`;
    count += strength;
    rotation += strength;
}

function check()
{
    var element = document.querySelector('#b4s');;

    if (element.matches(':hover'))
    {
        flag = 1;
        rotate();
        setTimeout(function() {
            check();
        }, cooldown);
    }
    else
    {
        let html5s = document.getElementById("b4s");
        let htmls = document.getElementById("scorep");

        htmls.style.color = `#fefefeff`;
        htmls.style.transform  = `rotate(0deg)`;
        html5s.style.filter= "saturate(500) invert(100%) opacity(30%)";
        setTimeout(function() {
            let html5s = document.getElementById("b4s");

            html5s.style.filter= "saturate(500) invert(100%) opacity(0%)";
            setTimeout(function() {
                let htmls = document.getElementById("scorep");

                htmls.style.color = `#6c6c6c`;
                htmls.innerHTML = `0`;

                count = 0;
                score = 0;
                flag = 0;
            }, 1000);
        }, 1000);
    }

}

window.onload = function() {
    let html5s = document.getElementById("b4s");

    html5s.onclick = function() {
        if (flag == 0)
        {
            setTimeout(function() {
                check();
            }, cooldown);
        }
    }
}

