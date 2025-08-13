import { createCard, addProfile } from './cardModule.js';
import { add, multiply } from './mathUtils.js';
import greet from './mathUtils.js';

// DOM elements
const addProfileBtn = document.getElementById('addProfileBtn');
const createCardBtn = document.getElementById('createCardBtn');
const cardsContainer = document.getElementById('cardsContainer');

// Event listeners
addProfileBtn.addEventListener('click', () => {
    const { name, role } = addProfile();
    const card = createCard(name, role);
    cardsContainer.appendChild(card);
});

createCardBtn.addEventListener('click', () => {
    const card = createCard();
    cardsContainer.appendChild(card);
});

// Using the math utilities
console.log("Adding 5 and 3:", add(5, 3));
console.log("Multiplying 4 and 6:", multiply(4, 6));

// Using the default export
const greeting = greet();
console.log(greeting);