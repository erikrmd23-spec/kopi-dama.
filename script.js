/*=====================================================
        KOPI DAMA PREMIUM JAVASCRIPT
                PART 3.1
======================================================*/

/*====================================
        STICKY HEADER
====================================*/

const header = document.querySelector("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 80) {
    header.classList.add("active");
  } else {
    header.classList.remove("active");
  }
});

/*====================================
        SMOOTH SCROLL
====================================*/

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
      });
    }
  });
});

/*====================================
      ACTIVE MENU WHEN SCROLL
====================================*/

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".menu a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;

    const sectionHeight = section.clientHeight;

    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

/*====================================
        HAMBURGER MENU
====================================*/

const menu = document.querySelector(".menu");

const navbar = document.querySelector(".navbar");

const burger = document.createElement("div");

burger.classList.add("burger");

burger.innerHTML = `
<span></span>
<span></span>
<span></span>
`;

navbar.appendChild(burger);

burger.addEventListener("click", () => {
  menu.classList.toggle("show");

  burger.classList.toggle("open");
});

document.querySelectorAll(".menu a").forEach((item) => {
  item.addEventListener("click", () => {
    menu.classList.remove("show");

    burger.classList.remove("open");
  });
});

/*====================================
      BACK TO TOP BUTTON
====================================*/

const back = document.createElement("div");

back.className = "back-top";

back.innerHTML = "↑";

document.body.appendChild(back);

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    back.classList.add("show");
  } else {
    back.classList.remove("show");
  }
});

back.onclick = () => {
  window.scrollTo({
    top: 0,

    behavior: "smooth",
  });
};

/*====================================
        HEADER SHADOW
====================================*/

window.addEventListener("scroll", () => {
  if (window.scrollY > 20) {
    header.style.boxShadow = "0 15px 40px rgba(0,0,0,.35)";
  } else {
    header.style.boxShadow = "none";
  }
});

/*====================================
      AUTO CLOSE MENU DESKTOP
====================================*/

window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    menu.classList.remove("show");

    burger.classList.remove("open");
  }
});

/*====================================
      BUTTON HOVER SCALE
====================================*/

document
  .querySelectorAll(".btn-primary,.btn-secondary,.booking")
  .forEach((btn) => {
    btn.addEventListener("mouseenter", () => {
      btn.style.transform = "scale(1.05)";
    });

    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "scale(1)";
    });
  });

console.log("☕ Kopi Dama Premium JS Loaded");
