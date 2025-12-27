'use strict';


const buttonAuth = document.querySelector('.button-auth');
const modalAuth = document.querySelector('.modal-auth');
const closeAuth = document.querySelector('.close-auth');
const logInForm = document.querySelector('#logInForm');
const loginInput = document.querySelector('#login');
const passwordInput = document.querySelector('#password');
const userName = document.querySelector('.user-name');
const buttonOut = document.querySelector('.button-out');
const restaurantsContainer = document.querySelector('.cards-restaurants');


function openModalAuth() {
    modalAuth.classList.add('is-open');

    document.body.style.overflow = 'hidden';

    loginInput.style.borderColor = 'black';
    if (passwordInput) passwordInput.style.borderColor = 'black';
}


function closeModalAuth() {
    modalAuth.classList.remove('is-open');

    document.body.style.overflow = '';
 
    loginInput.style.borderColor = '';
    if (passwordInput) passwordInput.style.borderColor = '';
}


function logIn(event) {
    event.preventDefault();
    
    const login = loginInput.value.trim();
    const password = passwordInput ? passwordInput.value.trim() : '';


    let hasError = false;
    if (!login) {
        loginInput.style.borderColor = 'red';
        hasError = true;
    } else {
        loginInput.style.borderColor = '';
    }
    if (passwordInput) {
        if (!password) {
            passwordInput.style.borderColor = 'red';
            hasError = true;
        } else {
            passwordInput.style.borderColor = '';
        }
    }
    if (hasError) return;
    

    localStorage.setItem('deliveryUser', login);
    

    closeModalAuth();
    
 
    showAuthorized();
    
   
    logInForm.reset();
}


function showAuthorized() {
    const user = localStorage.getItem('deliveryUser');
    
    if (user) {
       
        userName.textContent = user;
        userName.style.display = 'inline';
        
      
        buttonAuth.style.display = 'none';
        
       
        buttonOut.style.display = 'flex';
    }
}

function logOut() {

    localStorage.removeItem('deliveryUser');
    

    userName.textContent = '';
    userName.style.display = 'none';
    
  
    buttonAuth.style.display = 'flex';
    
   
    buttonOut.style.display = 'none';

    loginInput.value = '';
}


buttonAuth.addEventListener('click', openModalAuth);
closeAuth.addEventListener('click', closeModalAuth);
logInForm.addEventListener('submit', logIn);
buttonOut.addEventListener('click', logOut);


modalAuth.addEventListener('click', (event) => {
    if (event.target === modalAuth) {
        closeModalAuth();
    }
});


showAuthorized();


const restaurantsData = [
    {
        href: 'restaurant.html',
        image: 'img/pizza-plus/preview.jpg',
        title: 'Піца плюс',
        time: '50 хвилин',
        rating: '4.5',
        price: 'від 200 ₴',
        category: 'Піца'
    },
    {
        href: 'restaurant.html',
        image: 'img/tanuki/preview.jpg',
        title: 'Танукі',
        time: '60 хвилин',
        rating: '4.5',
        price: 'От 1 200 ₴',
        category: 'Суші, роли'
    },
    {
        href: 'restaurant.html',
        image: 'img/food-band/preview.jpg',
        title: 'FoodBand',
        time: '40 хвилин',
        rating: '4.5',
        price: 'От 150 ₴',
        category: 'Піца'
    },
    {
        href: 'restaurant.html',
        image: 'img/palki-skalki/preview.jpg',
        title: 'Ikigai',
        time: '55 хвилин',
        rating: '4.5',
        price: 'От 250 ₴',
        category: 'Піца'
    },
    {
        href: 'restaurant.html',
        image: 'img/gusi-lebedi/preview.jpg',
        title: 'Пузата хата',
        time: '75 хвилин',
        rating: '4.5',
        price: 'От 300 ₴',
        category: 'Українські страви'
    },
    {
        href: 'restaurant.html',
        image: 'img/pizza-burger/preview.jpg',
        title: 'PizzaBurger',
        time: '45 хвилин',
        rating: '4.5',
        price: 'От 700 ₴',
        category: 'Піца'
    }
];

function renderRestaurants() {
    if (!restaurantsContainer) return;

    restaurantsContainer.textContent = '';
    restaurantsData.forEach((r) => {
        const card = document.createElement('a');
        card.className = 'card card-restaurant';
        card.href = r.href;
        card.insertAdjacentHTML('beforeend', `
            <img src="${r.image}" alt="image" class="card-image" />
            <div class="card-text">
                <div class="card-heading">
                    <h3 class="card-title">${r.title}</h3>
                    <span class="card-tag tag">${r.time}</span>
                </div>
                <div class="card-info">
                    <div class="rating">${r.rating}</div>
                    <div class="price">${r.price}</div>
                    <div class="category">${r.category}</div>
                </div>
            </div>
        `);
        restaurantsContainer.insertAdjacentElement('beforeend', card);
    });
}

renderRestaurants();


if (restaurantsContainer) {
    restaurantsContainer.addEventListener('click', (event) => {
        const card = event.target.closest('.card-restaurant');
        if (!card) return;
        const isAuthorized = Boolean(localStorage.getItem('deliveryUser'));
        if (!isAuthorized) {
            event.preventDefault();
            openModalAuth();
        }
    });
}
