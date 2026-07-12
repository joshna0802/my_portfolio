// ===============================
// Smooth Scrolling Navigation
// ===============================

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {

  link.addEventListener("click", function(e){

    e.preventDefault();

    const sectionId = this.getAttribute("href");

    document.querySelector(sectionId).scrollIntoView({
      behavior: "smooth"
    });

  });

});


// ===============================
// Navbar Active Link Highlight
// ===============================

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {

    const sectionTop = section.offsetTop - 150;
    const sectionHeight = section.clientHeight;

    if(pageYOffset >= sectionTop){
      current = section.getAttribute("id");
    }

  });

  navLinks.forEach(link => {

    link.classList.remove("active");

    if(link.getAttribute("href").includes(current)){
      link.classList.add("active");
    }

  });

});


// ===============================
// Skills Animation on Scroll
// ===============================

const skillBars = document.querySelectorAll(".progress-bar");

window.addEventListener("scroll", animateSkills);

function animateSkills(){

  const triggerBottom = window.innerHeight * 0.9;

  skillBars.forEach(bar => {

    const barTop = bar.getBoundingClientRect().top;

    if(barTop < triggerBottom){

      bar.style.opacity = "1";
      bar.style.transform = "scaleX(1)";

    }

  });

}


// ===============================
// Typing Animation
// ===============================

const text = "Web Developer & B.Tech Student";

let index = 0;

const typingElement = document.querySelector(".hero-text h3");

typingElement.innerHTML = "";

function typeText(){

  if(index < text.length){

    typingElement.innerHTML += text.charAt(index);

    index++;

    setTimeout(typeText, 100);

  }

}

typeText();


// ===============================
// Fade In Animation for Sections
// ===============================

const hiddenElements = document.querySelectorAll(
  ".about-card, .project-card, .skills-box"
);

const observer = new IntersectionObserver((entries) => {

  entries.forEach((entry) => {

    if(entry.isIntersecting){

      entry.target.classList.add("show");

    }

  });

});

hiddenElements.forEach((el) => observer.observe(el));


// ===============================
// Scroll To Top Button
// ===============================

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.classList.add("top-btn");

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

  if(window.scrollY > 300){

    topBtn.style.display = "block";

  } else {

    topBtn.style.display = "none";

  }

});

topBtn.addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});


// ===============================
// Console Welcome Message
// ===============================

console.log("Welcome to Joshna Portfolio Website");