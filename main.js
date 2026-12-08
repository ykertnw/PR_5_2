const buttonAuth = document.querySelector('.button-auth');
const modalAuth = document.querySelector('.modal-auth');
const closeAuth = document.querySelector('.close-auth');
const logInForm = document.querySelector('#logInForm');
const loginInput = document.querySelector('#login');
const passwordInput = document.querySelector('#password');
const userName = document.querySelector('.user-name');
const buttonOut = document.querySelector('.button-out');

let login = localStorage.getItem('deliveryLogin');

function toggleModalAuth() {
    modalAuth.classList.toggle('is-open');

    if (modalAuth.classList.contains('is-open')) {
        loginInput.style.borderColor = '';
        passwordInput.style.borderColor = '';
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

function closeOnOverlay(event) {
    if (event.target === modalAuth) {
        toggleModalAuth();
    }
}

function authorized() {
    function logOut() {
        login = null;
        localStorage.removeItem('deliveryLogin');

        buttonAuth.style.display = '';
        userName.style.display = '';
        buttonOut.style.display = '';
        userName.textContent = '';
        logInForm.reset();

        buttonOut.removeEventListener('click', logOut);
        checkAuth();
    }

    userName.textContent = login;

    buttonAuth.style.display = 'none';
    userName.style.display = 'inline';
    buttonOut.style.display = 'flex';

    buttonOut.addEventListener('click', logOut);
}

function notAuthorized() {
    function logIn(event) {
        event.preventDefault();

        let isValid = true;

        if (!loginInput.value.trim()) {
            loginInput.style.borderColor = 'red';
            isValid = false;
        }

        if (!passwordInput.value.trim()) {
            passwordInput.style.borderColor = 'red';
            isValid = false;
        }

        if (!isValid) {
            return;
        }

        login = loginInput.value.trim();
        localStorage.setItem('deliveryLogin', login);

        toggleModalAuth();
        buttonAuth.removeEventListener('click', toggleModalAuth);
        closeAuth.removeEventListener('click', toggleModalAuth);
        modalAuth.removeEventListener('click', closeOnOverlay);
        logInForm.removeEventListener('submit', logIn);
        logInForm.reset();

        checkAuth();
    }

    buttonAuth.addEventListener('click', toggleModalAuth);
    closeAuth.addEventListener('click', toggleModalAuth);
    modalAuth.addEventListener('click', closeOnOverlay);
    logInForm.addEventListener('submit', logIn);
}

function checkAuth() {
    if (login) {
        authorized();
    } else {
        notAuthorized();
    }
}

loginInput.addEventListener('input', () => {
    loginInput.style.borderColor = '';
});

passwordInput.addEventListener('input', () => {
    passwordInput.style.borderColor = '';
});

checkAuth();
