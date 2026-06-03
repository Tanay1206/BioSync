const exploreBtn = document.getElementById("exploreBtn");

exploreBtn.addEventListener("click", function () {

    const featuresSection = document.getElementById("features");

    featuresSection.scrollIntoView({
        behavior: "smooth"
    });
    
});

function animateCounter(elementId, target, suffix = "") {

    const element = document.getElementById(elementId);

    let count = 0;

    const increment = Math.ceil(target / 100);

    const interval = setInterval(function () {

        count += increment;

        if (count >= target) {

            element.textContent = target + suffix;

            clearInterval(interval);

        } else {

            element.textContent = count + suffix;

        }
    }, 20);
}

// animateCounter("samples", 10000, "+");
// animateCounter("labs", 500, "+");
// animateCounter("accuracy", 98, "%");

const statsSection = document.querySelector(".stats");

const observer = new IntersectionObserver(function (entries) {

    const entry = entries[0];

    if (entry.isIntersecting) {

        animateCounter("samples", 10000, "+");
        animateCounter("labs", 500, "+");
        animateCounter("accuracy", 98, "%");

        observer.disconnect();

    }

});

observer.observe(statsSection);

window.addEventListener("scroll", function () {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }
});

const learnMoreBtn = document.getElementById("learnMoreBtn");

learnMoreBtn.addEventListener("click", function () {

    const aboutSection = document.getElementById("about");

    aboutSection.scrollIntoView({
        behavior: "smooth"
    });

});

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    if (name === "" || email ==="" || message ==="") {

        alert("Please fill all fields");

        return;
    }

    const successMessage = document.getElementById("successMessage");

    successMessage.textContent = "Message Sent Successfully!";

    contactForm.reset();

});

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});

topBtn.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

const hiddenElements = document.querySelectorAll(".hidden");

const revealObserver = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {


            entry.target.classList.add("show");

        }

    });

});

hiddenElements.forEach(function (element) {

    revealObserver.observe(element);

});

const sections = document.querySelectorAll("section");

const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop;

        const sectionHeight = section.clientHeight;

        const currentScroll = window.scrollY + 200;

        if (

            currentScroll >= sectionTop - 100 &&
            
            currentScroll < sectionTop + sectionHeight - 100
        
        ) {
            
            navItems.forEach(function (item) {

                item.classList.remove("active-link");

            });

            const activeLink = document.querySelector(
                '.nav-links a[href="#' + section.id + '"]'  
            );

            if(activeLink) {

                activeLink.classList.add("active-link");

            }
        
        }

    });

});

const themeBtn = document.getElementById("themeBtn");

if (localStorage.getItem("theme") === "light") {

    document.body.classList.add("light-mode");
}

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {

        localStorage.setItem("theme", "light");

    } else {
        localStorage.setItem("theme", "dark");
    
    }

});