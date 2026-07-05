console.log("Fashion Store Loaded Successfully");

window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    if(window.scrollY > 50){

        navbar.style.boxShadow = "0 2px 10px rgba(0,0,0,0.2)";

    }else{

        navbar.style.boxShadow = "none";

    }

});



const shopBtn = document.querySelector(".btn");

if(shopBtn){

    shopBtn.addEventListener("click",function(){

        alert("Welcome to Fashion Store ❤️");

    });

}



const buyButtons = document.querySelectorAll(".product button");

buyButtons.forEach(function(button){

    button.addEventListener("click",function(){

        alert("Product Added Successfully 🛍️");

    });

});






const section = document.querySelector(".brands");
const title = document.querySelector(".brand-title");
const cards = document.querySelectorAll(".brand-card");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            title.classList.add("show");

            cards.forEach((card, index) => {

                setTimeout(() => {

                    card.classList.add("show");

                    const logo = card.querySelector(".brand-logo");
                    if (logo) {
                        logo.classList.add("show");
                    }

                }, index * 150);

            });

            observer.unobserve(section);

        }

    });

}, {
    threshold: 0.3
});

observer.observe(section);





const navItems = document.querySelectorAll(".nav-item");

navItems.forEach(item => {

    item.addEventListener("click", function(){

        navItems.forEach(link => link.classList.remove("active"));

        this.classList.add("active");

    });

});



document.getElementById("year").textContent = new Date().getFullYear();




