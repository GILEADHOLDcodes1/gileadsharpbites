function validateform(){
    let fname = document.getElementById('fname').value;
    let sname = document.getElementById('sname').value;
    let select = document.getElementById('select').value;
    let email = document.getElementById('email').value;
    let password = document.getElementById('password').value;

    // let button = document.getElementById('button')
    let errormessage = document.querySelectorAll('#errormessage')
    errormessage.innerHTML = '';

    if (sname == "") {
        errormessage[0].style.display = "block";
        return false;
    } else {
        errormessage[0].style.display = "none";
    }

    if (fname == "") {
        errormessage[1].style.display = "block";
        return false;
    } else {
        errormessage[1].style.display = "none";
    }

    // if (select== "") {
    //     errormessage[2].style.display = "block";
    // } else {
    //     errormessage[2].style.display = "none";
    // }

    // if(!email.includes('@') || !email.include('.')){
    //     errormessage.innerHTML = 'Enter a valid email address.';
    // }

    if (email == "") {
        errormessage[3].style.display = "block";
        return false;
    } else {
        errormessage[3].style.display = "none";
    }

    if (password.length < 7) {
        errormessage.innerHTML = 'Enter a valid password.';
        return false;
    }
}

const hamburger = document.querySelector('.eat');
const navLinks = document.querySelector('#nav-links');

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

