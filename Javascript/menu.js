function filterMenu(category)  {
    const items = document.querySelectorAll('.kick');
        items.forEach(kick => {
            if (category === 'all' ||
        items.classList.contains(category)) {
            kick.style.display = 'block';
        }   else {
            kick.style.display = 'none';
        }
     });
}

function addToCart(name, price) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push({name , price});
    localStorage.setItem('cart',JSON.stringify(cart));
    alert(name + ' added to cart successfully!');
}

function addToCart(name, price, img) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push({name, price, img});
    localStorage.setItem('cart',JSON.stringify(cart));
    alert(name + ' added to cart successfully!');
} 

const hamburger = document.querySelector('.eat');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');

    if (hamburger.classList.contains('fa-bars')) {
        hamburger.classList.remove('fa-bars');
        hamburger.classList.add('fa-times');
    } else {
        hamburger.classList.remove('fa-times');
        hamburger.classList.add('fa-bars');
    }
});

