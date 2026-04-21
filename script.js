let text = "I know mai thoda usai Time pr jyda hi overreact kr diya tha\nAur miane apse thik se bhi baat nhi kri thi \nBut maine poora din wait kiya tha ap maanogi but koi nhi..\n Uss Tym ke liye...\n Kosis karunga ki aage se hoga aisa kuch bhi...\n Sach mein aapse bahut pyaar karta hu....\n Apko liye bnn rha hu perfect....\n Kyunki mujhe apke bina rehna nhi aata...\n Aur jb aap hoti ho aisa lgta ki bhagwan ne mujhe sbse bda gift kiya hai apse mila ke....\n Aur jb apse hoti hai lgta hai bs krta rhu krta rhu....\nAur hn Jyda gussa mt kiya kro jaan apke alwa koi nhi hai mera...\n And again again and again Sorry...\ Last mein bs Itna khena chata hu...\n I love so much Meri Rasmalai ....💫🌹✨  ❤️";
let i = 0;

function nextScreen() {
    document.getElementById("screen1").classList.add("hidden");
    document.getElementById("screen2").classList.remove("hidden");

    let music = document.getElementById("bgMusic");
    music.play().catch(()=>{});

    typeEffect();

    // 👇 3 sec baad button show hoga
    setTimeout(() => {
        let btn = document.getElementById("nextBtn");
        if(btn) btn.classList.remove("hidden");
    }, 3000);
}

function typeEffect() {
    if (i < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeEffect, 50);
    } else {
        // 👇 typing complete hone ke baad button show hoga
        document.getElementById("nextBtn").classList.remove("hidden");
    }
    }


// ENTRY FADE + MUSIC START
window.onload = () => {
    document.body.style.opacity = 0;

    setTimeout(() => {
        document.body.style.transition = "opacity 2s ease";
        document.body.style.opacity = 1;

        // music start (user interaction ke baad better chalega)
        document.getElementById("bgMusic").play().catch(() => { });
    }, 300);
};

function yes() {
    document.getElementById("response").innerText = "Thank you ❤️ Meri Jaan 🥺";

    // BIG FIREWORK BLAST
    for (let i = 0; i < 10; i++) {
        setTimeout(createBigFirework, i * 300);
    }
}

function no() {
    let btn = document.getElementById("noBtn");
    btn.style.position = "absolute";
    btn.style.top = Math.random() * 300 + "px";
    btn.style.left = Math.random() * 300 + "px";
}

// TIMER
let time = 10;
let timer = setInterval(() => {
    document.getElementById("timer").innerText = "Please decide in " + time + "s ⏳";
    time--;
    if (time < 0) {
        clearInterval(timer);
        document.getElementById("timer").innerText = "I’ll wait for you ❤️";
    }
}, 1000);

// FIREWORKS (SMOOTH)
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

function firework() {
    let x = Math.random() * canvas.width;
    let y = Math.random() * canvas.height / 2;

    for (let i = 0; i < 20; i++) {
        particles.push({
            x, y,
            dx: (Math.random() - 0.5) * 3,
            dy: (Math.random() - 0.5) * 3,
            life: 80
        });
    }
}

function animate() {
    ctx.fillStyle = "rgba(0,0,0,0.2)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, index) => {
        p.x += p.dx;
        p.y += p.dy;
        p.life--;

        ctx.fillStyle = "#ff4d4d";
        ctx.fillRect(p.x, p.y, 2, 2);

        if (p.life <= 0) particles.splice(index, 1);
    });

    requestAnimationFrame(animate);
}

setInterval(firework, 1000);
animate();

let images = document.querySelectorAll(".slider img");
let bg = document.getElementById("bgImage");
let index = 0;

function changeSlide() {
    images[index].classList.remove("active");

    index = (index + 1) % images.length;

    images[index].classList.add("active");

    // change background
    bg.style.background = `url(${images[index].src}) center/cover`;
}

setInterval(changeSlide, 3000);


function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");

    const emojis = ["❤️", "💖", "💕", "💘"];
    heart.innerText = emojis[Math.floor(Math.random() * emojis.length)];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (Math.random() * 20 + 15) + "px";
    heart.style.animationDuration = (Math.random() * 3 + 3) + "s";

    document.querySelector(".heart-container").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}
setInterval(createHeart, 300);

function createBigFirework() {
    let x = Math.random() * canvas.width;
    let y = Math.random() * canvas.height / 2;

    for (let i = 0; i < 80; i++) {
        particles.push({
            x: x,
            y: y,
            dx: (Math.random() - 0.5) * 6,
            dy: (Math.random() - 0.5) * 6,
            life: 120
        });
    }
}

function goToScreen3() {
    document.getElementById("screen2").classList.add("hidden");
    document.getElementById("screen3").classList.remove("hidden");
}
// function startMusic() {
//     let music = document.getElementById("bgMusic");

//     music.play()
//         .then(() => console.log("Music playing ✅"))
//         .catch((err) => console.log("Error ❌", err));
// }
// const bg = document.getElementById("mainBg");

// // MOUSE MOVE (desktop)
// document.addEventListener("mousemove", (e) => {
//     let x = (e.clientX / window.innerWidth - 0.5) * 20;
//     let y = (e.clientY / window.innerHeight - 0.5) * 20;

//     bg.style.transform = `translate(${x}px, ${y}px) scale(1.1)`;
// });

// // TOUCH MOVE (mobile)
// document.addEventListener("touchmove", (e) => {
//     let touch = e.touches[0];

//     let x = (touch.clientX / window.innerWidth - 0.5) * 20;
//     let y = (touch.clientY / window.innerHeight - 0.5) * 20;

//     bg.style.transform = `translate(${x}px, ${y}px) scale(1.1)`;
// });