// Accessing the DOM elements
const menu = document.querySelector('.menu')
const navLinks = document.getElementById('navigation-links')
const links = document.querySelectorAll('#navigation-links li a')
const email = document.getElementById('email')
const emailError = document.getElementById('email-error')

// Switch humburger menu with x icon
function srcSwitch() {
    if(menu.src === "https://uxwing.com/wp-content/themes/uxwing/download/editing-user-action/three-horizontal-lines-icon.svg"){
        menu.src = "https://www.svgrepo.com/show/499592/close-x.svg"
    }
    else{
        menu.src = "https://uxwing.com/wp-content/themes/uxwing/download/editing-user-action/three-horizontal-lines-icon.svg"
    }
}

// Listen for click event on the menu icon to switch between the hamburger menu icon and the X icon
menu.addEventListener('click', () => {
    
    navLinks.classList.toggle("active")
    srcSwitch()
    console.log("clicked")
})

// Listen to click on the link in the navigation to remove the active class on nav if clicked
links.forEach((link) => {
    link.addEventListener('click', () => {
        if(window.innerWidth < 780) {
            navLinks.classList.remove("active")
            srcSwitch()
        }
    })
})

// Email validation
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

email.addEventListener('input', () => {
    if(!emailRegex.test(email.value)){
        emailError.style.display = 'block'
    }
    else{
        emailError.style.display = 'none'
    }
})