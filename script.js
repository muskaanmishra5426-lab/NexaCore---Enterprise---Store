const products = [
  {
    id: 1,
    name: "Aegis Zero-Trust Vault",
    category: "Cybersecurity",
    price: 4500,
    desc: "Quantum-resistant encrypted document & diplomatic communication storage for embassies and enterprises."
  },
  {
    id: 2,
    name: "NexaCore Sovereign AI Agent",
    category: "AI Systems",
    price: 6200,
    desc: "Private on-premise autonomous AI workforce for legal compliance, threat analysis, and executive reporting."
  },
  {
    id: 3,
    name: "HyperGrid Dedicated Cloud Node",
    category: "Cloud Infra",
    price: 3800,
    desc: "99.999% uptime isolated cloud server cluster with automated DDoS mitigation and global replication."
  },
  {
    id: 4,
    name: "Sentinel Threat Intelligence API",
    category: "Cybersecurity",
    price: 2900,
    desc: "Real-time global cyber-attack telemetry and automated firewall defense integration."
  },
  {
    id: 5,
    name: "NeuralDoc Enterprise OCR & Audit",
    category: "AI Systems",
    price: 3100,
    desc: "Instant multi-language contract verification and fraud detection powered by deep learning."
  },
  {
    id: 6,
    name: "Global GovCloud Compliance Mesh",
    category: "Cloud Infra",
    price: 5400,
    desc: "ISO-27001 and GDPR compliant multi-region data routing infrastructure for multinational corporations."
  }
];

let cart = [];
let currentCategory = "All";

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const search = document.getElementById("searchInput").value.toLowerCase();
  grid.innerHTML = "";

  const filtered = products.filter(p => {
    const matchesCat = currentCategory === "All" || p.category === currentCategory;
    const matchesSearch = p.name.toLowerCase().includes(search) || p.desc.toLowerCase().includes(search);
    return matchesCat && matchesSearch;
  });

  filtered.forEach(p => {
    grid.innerHTML += `
      <div class="card">
        <div>
          <div class="card-cat">${p.category}</div>
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
        </div>
        <div class="card-bottom">
          <span class="price">$${p.price.toLocaleString()}/yr</span>
          <button class="add-btn" onclick="addToCart(${p.id})">+ Add License</button>
        </div>
      </div>
    `;
  });
}

function filterCategory(cat, btn) {
  currentCategory = cat;
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderProducts();
}

function filterProducts() {
  renderProducts();
}

function addToCart(id) {
  const item = products.find(p => p.id === id);
  cart.push(item);
  updateCartUI();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

function updateCartUI() {
  document.getElementById("cartCount").innerText = cart.length;
  const cartItems = document.getElementById("cartItems");
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    cartItems.innerHTML += `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong><br/>
          <small>$${item.price.toLocaleString()}/yr</small>
        </div>
        <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
      </div>
    `;
  });

  document.getElementById("cartTotal").innerText = "$" + total.toLocaleString();
}

function toggleCart() {
  document.getElementById("cartSidebar").classList.toggle("open");
}

function placeOrder(e) {
  e.preventDefault();
  if (cart.length === 0) {
    alert("Please add at least one enterprise solution to your cart.");
    return;
  }
  const org = document.getElementById("orgName").value;
  const licenseKey = "NXC-" + Math.random().toString(36).substring(2, 10).toUpperCase();
  alert(`Procurement Approved for ${org}!\nYour Enterprise License Key: ${licenseKey}`);
  cart = [];
  updateCartUI();
  document.getElementById("checkoutForm").reset();
  toggleCart();
}

renderProducts();