constnavbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

const products = [
  {
    name: "Astrava Pay",
    price: "$29/month",
    image: "images/pay.jpg",
    description: "Instant fintech transactions for global payments.",
  },
  {
    name: "Astrava Wallet",
    price: "$19/month",
    image: "images/wallet.jpg",
    description: "Smart AI wallet with intelligent budgeting.",
  },
  {
    name: "Astrava Cards",
    price: "$9/month",
    image: "images/card.jpg",
    description: "Physical & virtual cards with dynamic controls.",
  },
  {
    name: "Astrava Analytics",
    price: "$39/month",
    image: "images/analytics.jpg",
    description: "AI-powered financial insights dashboard.",
  },
];

const productContainer = document.getElementById("product-list");
products.forEach((product) => {
  const card = document.createElement("div");
  card.className =
    "fade-up bg-white/10 p-6 rounded-2xl shadow-lg hover:scale-105 hover:shadow-emerald-500/30 transition duration-300";
  card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="w-full h-40 object-cover rounded-lg mb-4">
        <h3 class="text-xl font-semibold mb-1">${product.name}</h3>
        <p class="text-gray-400 text-sm mb-2">${product.description}</p>
        <p class="text-emerald-400 font-bold">${product.price}</p>
      `;
  productContainer.appendChild(card);
});

const fadeEls = document.querySelectorAll(".fade-up");
const revealOnScroll = () => {
  fadeEls.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) el.classList.add("visible");
  });
};
window.addEventListener("scroll", revealOnScroll);
revealOnScroll();
