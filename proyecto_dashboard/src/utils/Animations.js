const core = document.querySelector(".cursor-core");
const aura = document.querySelector(".cursor-aura");

let mx = 0, my = 0, ax = 0, ay = 0;

document.addEventListener("mousemove", e => {
    mx = e.clientX;
    my = e.clientY;
    core.style.left = mx + "px";
    core.style.top = my + "px";
});

(function animateCursor(){
    ax += (mx - ax) * 0.12;
    ay += (my - ay) * 0.12;
    aura.style.left = ax - 60 + "px";
    aura.style.top = ay - 60 + "px";
    requestAnimationFrame(animateCursor);
})();

const revealElements = document.querySelectorAll(
    ".hero-text, .img-frame, .card, .tech-card, .plan, .pricing-header, .tech-header"
);

revealElements.forEach(el => el.classList.add("reveal"));

const heroText = document.querySelector(".hero-text");
const heroImg = document.querySelector(".img-pro");

let countersStarted = false;
const counters = document.querySelectorAll(".card h2");
const resultsSection = document.querySelector(".results");

function onScroll() {
    const trigger = window.innerHeight * 0.85;
    const scrollY = window.scrollY;

    revealElements.forEach(el => {
        if (el.getBoundingClientRect().top < trigger) {
            el.classList.add("active");
        }
    });

    heroText.style.transform = `translateY(${scrollY * 0.15}px)`;
    heroImg.style.transform = `translateY(${scrollY * -0.15}px)`;

    if (!countersStarted &&
        resultsSection.getBoundingClientRect().top < window.innerHeight * 0.8) {

        countersStarted = true;

        counters.forEach(counter => {
            const original = counter.innerText;
            const target = parseInt(original.replace(/\D/g, ""));
            const suffix = original.replace(/[0-9]/g, "");
            let value = 0;
            const step = Math.max(1, target / 80);

            function update() {
                value += step;
                if (value < target) {
                    counter.innerText = Math.floor(value) + suffix;
                    requestAnimationFrame(update);
                } else {
                    counter.innerText = target + suffix;
                }
            }
            update();
        });
    }
}

window.addEventListener("scroll", onScroll);
onScroll();

document.querySelectorAll(".card, .tech-card, .plan").forEach(el => {
    el.classList.add("glow");

    el.addEventListener("mousemove", e => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--x", `${e.clientX - rect.left}px`);
        el.style.setProperty("--y", `${e.clientY - rect.top}px`);
    });
});

document.querySelectorAll(".btn, .btn-primary, .btn-secondary, .btn-outline")
.forEach(btn => {
    btn.addEventListener("mousemove", e => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
    });

    btn.addEventListener("mouseleave", () => {
        btn.style.transform = "translate(0,0)";
    });
});

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

document.querySelectorAll("h1 span").forEach(el => {
    el.addEventListener("mouseenter", () => {
        let iteration = 0;
        const original = el.innerText;

        const interval = setInterval(() => {
            el.innerText = original
                .split("")
                .map((char, i) =>
                    i < iteration ? char : letters[Math.floor(Math.random() * letters.length)]
                )
                .join("");

            iteration += 1 / 3;
            if (iteration >= original.length) {
                el.innerText = original;
                clearInterval(interval);
            }
        }, 30);
    });
});



const staggerGroups = document.querySelectorAll(".card, .tech-card, .plan");

staggerGroups.forEach((el, i) => {
    el.style.transitionDelay = `${i * 80}ms`;
});

const hero = document.querySelector(".hero");
let breath = 0;

function heroBreathing() {
    breath += 0.003;
    const y = Math.sin(breath) * 8;
    hero.style.transform = `translateY(${y}px)`;
    requestAnimationFrame(heroBreathing);
}
heroBreathing();

let floatTime = 0;

function floatingImage() {
    floatTime += 0.01;
    const y = Math.sin(floatTime) * 12;
    const r = Math.sin(floatTime * 0.6) * 1.5;
    document.querySelector(".img-pro").style.transform =
        `translateY(${y}px) rotate(${r}deg)`;
    requestAnimationFrame(floatingImage);
}
floatingImage();

document.querySelectorAll(".btn, .btn-primary, .btn-secondary, .btn-outline")
.forEach(btn => {
    let bx = 0, by = 0;

    btn.addEventListener("mousemove", e => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);

        bx += (x - bx) * 0.15;
        by += (y - by) * 0.15;

        btn.style.transform = `translate(${bx * 0.25}px, ${by * 0.25}px)`;
    });

    btn.addEventListener("mouseleave", () => {
        bx = by = 0;
        btn.style.transform = "translate(0,0)";
    });
});

document.querySelectorAll(".card, .tech-card, .plan").forEach(el => {
    el.addEventListener("mouseenter", () => {
        el.style.transform += " scale(1.04)";
    });

    el.addEventListener("mouseleave", () => {
        el.style.transform = el.style.transform.replace(" scale(1.04)", "");
    });
});

let currentScroll = window.scrollY;
let targetScroll = currentScroll;

window.addEventListener("scroll", () => {
    targetScroll = window.scrollY;
});

function smoothScrollInertia() {
    currentScroll += (targetScroll - currentScroll) * 0.08;
    document.body.style.transform = `translateY(${-currentScroll}px)`;
    requestAnimationFrame(smoothScrollInertia);
}

document.querySelectorAll(".card h2").forEach(stat => {
    stat.addEventListener("mouseenter", () => {
        stat.animate([
            { transform: "scale(1)", textShadow: "none" },
            { transform: "scale(1.2)", textShadow: "0 0 25px gold" },
            { transform: "scale(1)", textShadow: "none" }
        ], {
            duration: 600,
            easing: "ease-out"
        });
    });
});


const nav = document.querySelector(".navigation");
const menu = document.querySelector(".menu");

if (nav && menu) {
    const underline = document.createElement("span");

    underline.style.position = "absolute";
    underline.style.bottom = "0";
    underline.style.height = "7px";
    underline.style.background = "linear-gradient(90deg, gold)";
    underline.style.borderRadius = "2px";
    underline.style.transition = "all 0.35s cubic-bezier(.2,.8,.2,1)";
    underline.style.opacity = "0";
    underline.style.pointerEvents = "none";

    nav.style.position = "relative";
    nav.appendChild(underline);

    const links = menu.querySelectorAll("a");

    links.forEach(link => {
        link.addEventListener("mouseenter", () => {
            const rect = link.getBoundingClientRect();
            const navRect = nav.getBoundingClientRect();

            underline.style.width = rect.width + "px";
            underline.style.left = rect.left - navRect.left + "px";
            underline.style.opacity = "8";
        });
    });

    menu.addEventListener("mouseleave", () => {
        underline.style.opacity = "0";
    });
}
