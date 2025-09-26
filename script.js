const restaurants = [
  { 
    name: "Pizza Hub 🧡", 
    category: "Pizza", 
    description: "Delicious cheesy pizzas RATING:⭐⭐⭐", 
    image: "pizza.jpg" 
  },
  { 
    name: "Burger King 🧡", 
    category: "Burger", 
    description: "Tasty juicy burgers RATING:⭐⭐⭐", 
    image: "burger.jpg" 
  },
  { 
    name: "Sweet Tooth 🧡", 
    category: "Sweets", 
    description: "Mouth-watering desserts RATING:⭐⭐⭐", 
    image: "sweets.jpg" 
  },
  { 
    name: "Coffee Corner 🧡", 
    category: "Beverages", 
    description: "Hot and cold drinks RATING:⭐⭐⭐", 
    image: "coffee.jpg" 
  },
  { 
    name: "Cheesy Pizza🧡", 
    category: "Pizza", 
    description: "Extra cheesy pizzas RATING:⭐⭐⭐", 
    image: "pizza.jpg" 
  }
];

let cartCount = 0;

const container = document.getElementById('restaurant-container');
const cartDisplay = document.getElementById('cart-count');
const searchInput = document.getElementById('search');

function displayRestaurants(list) {
  container.innerHTML = '';
  list.forEach(item => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="card-content">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <button onclick="addToCart()">Add to Cart</button>
      </div>
    `;
    container.appendChild(card);
  });
}

function addToCart() {
  cartCount++;
  cartDisplay.innerText = cartCount;
}

function filterCategory(category) {
  if (category === "All") {
    displayRestaurants(restaurants);
  } else {
    const filtered = restaurants.filter(r => r.category === category);
    displayRestaurants(filtered);
  }
}

searchInput.addEventListener('input', () => {
  const query = searchInput.value.toLowerCase();
  const filtered = restaurants.filter(r => 
    r.name.toLowerCase().includes(query) || r.description.toLowerCase().includes(query)
  );
  displayRestaurants(filtered);
});
displayRestaurants(restaurants);
