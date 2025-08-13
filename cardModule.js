// Function to create a new card
export function createCard(name = 'New User', role = 'Member') {
    const card = document.createElement('div');
    card.className = 'card';
    
    card.innerHTML = `
        <h2>${name}</h2>
        <p><strong>Role:</strong> ${role}</p>
        <p><strong>Member Since:</strong> ${new Date().toLocaleDateString()}</p>
        <button class="delete-btn">Delete</button>
    `;
    
    // Add delete functionality
    const deleteBtn = card.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', () => {
        card.remove();
    });
    
    return card;
}

// Function to prompt for profile info and create card
export function addProfile() {
    const name = prompt('Enter name:') || 'Anonymous';
    const role = prompt('Enter role:') || 'Member';
    
    return { name, role };
}