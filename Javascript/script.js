// const hamburger = document.querySelector('.hamburger');
// const navlinks = document.querySelector('.nav-links')

// hamburger.addEventListener('click', ()=>{
//     navlinks.classList.toggle('active');

//     if(hamburger.classList.contains('ri-menu-line')){
//         hamburger.classList.remove('ri-meni-line');
//         hamburger.classList.add('ri-close-line');
//     } else {
//         hamburger.classList.remove('fa-times');
//         hamburger.classList.add('fa-bars');
//     }
// })

// let x = document.querySelector('.fa-bars');
//     x.addEventListener('click', event => {
//       let prick = document.createElement('ul');
//       prick.innerHTML = `
//         <a href="https://example.com" target="_blank" style="display:inline-block; padding:10px 15px; background:red; color:white; text-decoration:none; border-radius:5px;">
//           Go to Example
//         </a>
//       `;
//       document.body.appendChild(prick);
//     });

// const hamburger = document.getElementById("eat");
// const navLinks = document.querySelector('.nav-links');

// hamburger.addEventListener('click', () => {
//     navLinks.classList.toggle('active');

//     if (hamburger.classList.contains('fa fa-bars')) {
//         hamburger.classList.remove('fa fa-bars');
//         hamburger.classList.add('fa fa-times');
//     } else {
//         hamburger.classList.remove('fa fa-times');
//         hamburger.classList.add('fa fa-bars');
//     }
// });

// const hamburger = document.querySelector('.eat');
// const navLinks = document.querySelector('.nav-links');

// hamburger.addEventListener('click', () => {
//     navLinks.classList.toggle('active');

//     if (hamburger.classList.contains('fa fa-bars')) {
//         hamburger.classList.remove('fa fa-bars');
//         hamburger.classList.add('fa fa-times');
//     } else {
//         hamburger.classList.remove('fa fa-times');
//         hamburger.classList.add('fa fa-bars');
//     }
// });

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