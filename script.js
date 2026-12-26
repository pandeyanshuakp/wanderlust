// WANDERLUST TRAVELS — front-end interactions
// Demo data only. Connect a secure backend before accepting real bookings/payments.

const packages = [
  {
    id: 1, name: "Ayodhya Spiritual Escape", location: "Ayodhya, Uttar Pradesh",
    category: "Spiritual", days: "2 days / 1 night", price: 4500, tag: "PILGRIMAGE",
    group: "Small groups & families", image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1000&q=85",
    description: "Discover the spiritual atmosphere of Ayodhya with time to visit important temples and explore the city's cultural heritage.",
    inclusions: "Suggested inclusions: accommodation, local transfers and sightseeing coordination. Confirm exact inclusions in your quotation."
  },
  {
    id: 2, name: "Varanasi Heritage Journey", location: "Varanasi, Uttar Pradesh",
    category: "Spiritual", days: "3 days / 2 nights", price: 6500, tag: "CULTURE",
    group: "Couples, families & groups", image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1000&q=85",
    description: "Experience the ghats, historic lanes, temples and the timeless cultural character of one of India's oldest living cities.",
    inclusions: "Suggested inclusions: accommodation and local sightseeing. Boat rides, meals and entry fees depend on the final plan."
  },
  {
    id: 3, name: "Prayagraj Sangam Visit", location: "Prayagraj, Uttar Pradesh",
    category: "Spiritual", days: "2 days / 1 night", price: 3900, tag: "SPIRITUAL",
    group: "Families & senior travellers", image: "https://images.unsplash.com/photo-1595658658481-d53d3f999875?auto=format&fit=crop&w=1000&q=85",
    description: "Plan a visit to the Triveni Sangam and explore the city's important religious and heritage landmarks.",
    inclusions: "Suggested inclusions: stay and local transfers. Rituals, boat services and guide fees are quoted separately where applicable."
  },
  {
    id: 4, name: "Manali Mountain Retreat", location: "Manali, Himachal Pradesh",
    category: "Adventure", days: "5 days / 4 nights", price: 14900, tag: "MOUNTAINS",
    group: "Friends, couples & families", image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1000&q=85",
    description: "Enjoy mountain scenery, fresh air, charming local markets and optional outdoor activities in the Himalayas.",
    inclusions: "Suggested inclusions: hotel stay and sightseeing transfers. Adventure activities and transport to remote spots may cost extra."
  },
  {
    id: 5, name: "Kerala Backwater Holiday", location: "Alappuzha & Munnar, Kerala",
    category: "Nature", days: "6 days / 5 nights", price: 21900, tag: "NATURE",
    group: "Couples & families", image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1000&q=85",
    description: "Combine peaceful backwaters, lush tea gardens, scenic drives and the relaxed pace of Kerala.",
    inclusions: "Suggested inclusions: selected accommodation and local transfers. Houseboat category and meals depend on the package."
  },
  {
    id: 6, name: "Goa Coastal Break", location: "North & South Goa",
    category: "Beach", days: "4 days / 3 nights", price: 12900, tag: "BEACH",
    group: "Friends & couples", image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=85",
    description: "Spend your days exploring beaches, coastal cafés, heritage sites and the lively yet laid-back Goan atmosphere.",
    inclusions: "Suggested inclusions: accommodation and local sightseeing. Water sports and special activities are optional."
  },
  {
    id: 7, name: "Jaipur Royal Heritage", location: "Jaipur, Rajasthan",
    category: "Heritage", days: "3 days / 2 nights", price: 8900, tag: "ROYAL INDIA",
    group: "Families & culture lovers", image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1000&q=85",
    description: "Explore Rajasthan's royal architecture, colourful markets, forts and celebrated local food culture.",
    inclusions: "Suggested inclusions: hotel stay and local transfers. Monument tickets, meals and guide services are confirmed separately."
  },
  {
    id: 8, name: "Kashmir Valley Discovery", location: "Srinagar & Gulmarg, Kashmir",
    category: "Nature", days: "6 days / 5 nights", price: 25900, tag: "SCENIC ESCAPE",
    group: "Couples & families", image: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1000&q=85",
    description: "Discover mountain landscapes, gardens, lakes and memorable valley experiences at a relaxed pace.",
    inclusions: "Suggested inclusions: accommodation and selected transfers. Gondola rides, shikara rides and special excursions may be extra."
  },
  {
    id: 9, name: "Dubai City Experience", location: "Dubai, United Arab Emirates",
    category: "Adventure", days: "5 days / 4 nights", price: 48900, tag: "INTERNATIONAL",
    group: "Couples, families & groups", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1000&q=85",
    description: "Explore modern city landmarks, shopping districts, desert experiences and waterfront attractions.",
    inclusions: "International flights, visa, insurance and sightseeing are subject to the final quotation and eligibility."
  }
];

const packageContainer = document.getElementById("package-container");
const searchInput = document.getElementById("destination-search");
const categoryFilter = document.getElementById("category-filter");
const budgetFilter = document.getElementById("budget-filter");
const resultsCount = document.getElementById("results-count");
const noResults = document.getElementById("no-results");

const formatPrice = value => new Intl.NumberFormat("en-IN").format(value);

function renderPackages(items) {
  packageContainer.innerHTML = "";
  noResults.hidden = items.length !== 0;
  resultsCount.textContent = `Showing ${items.length} ${items.length === 1 ? "package" : "packages"}`;

  items.forEach(pkg => {
    const card = document.createElement("article");
    card.className = "package-card";
    card.innerHTML = `
      <div class="package-image-wrap">
        <img src="${pkg.image}" alt="${pkg.name}" loading="lazy"
          onerror="this.src='https://placehold.co/900x600?text=Travel+Destination'">
        <span class="package-tag">${pkg.tag}</span>
      </div>
      <div class="package-info">
        <span class="package-location">${pkg.location.toUpperCase()}</span>
        <h3>${pkg.name}</h3>
        <p class="package-description">${pkg.description}</p>
        <div class="package-meta"><span>◷ ${pkg.days}</span><span>♧ ${pkg.group}</span></div>
        <div class="package-bottom">
          <div class="package-price">₹${formatPrice(pkg.price)}<small>Starting price / person</small></div>
          <div class="package-actions">
            <button type="button" data-action="details" data-id="${pkg.id}">Details</button>
            <button type="button" data-action="book" data-id="${pkg.id}">Enquire</button>
          </div>
        </div>
      </div>`;
    packageContainer.appendChild(card);
  });
}

function applyFilters() {
  const term = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const budget = budgetFilter.value;

  const filtered = packages.filter(pkg => {
    const searchable = `${pkg.name} ${pkg.location} ${pkg.category} ${pkg.description}`.toLowerCase();
    const matchesTerm = searchable.includes(term);
    const matchesCategory = category === "all" || pkg.category === category;
    const matchesBudget = budget === "all" || pkg.price <= Number(budget);
    return matchesTerm && matchesCategory && matchesBudget;
  });
  renderPackages(filtered);
}

document.getElementById("search-form").addEventListener("submit", event => {
  event.preventDefault();
  applyFilters();
});
searchInput.addEventListener("input", applyFilters);
categoryFilter.addEventListener("change", applyFilters);
budgetFilter.addEventListener("change", applyFilters);

document.getElementById("reset-filters").addEventListener("click", () => {
  searchInput.value = "";
  categoryFilter.value = "all";
  budgetFilter.value = "all";
  applyFilters();
});

// Destination cards pre-fill the destination search.
document.querySelectorAll("[data-destination]").forEach(card => {
  card.addEventListener("click", () => {
    searchInput.value = card.dataset.destination;
    categoryFilter.value = "all";
    budgetFilter.value = "all";
    applyFilters();
  });
});

// Package details dialog.
const packageModal = document.getElementById("package-modal");
let activePackageId = null;

function openPackageDetails(id) {
  const pkg = packages.find(item => item.id === id);
  if (!pkg) return;
  activePackageId = id;
  document.getElementById("modal-image").src = pkg.image;
  document.getElementById("modal-image").alt = pkg.name;
  document.getElementById("modal-category").textContent = `${pkg.category} • ${pkg.location}`;
  document.getElementById("modal-title").textContent = pkg.name;
  document.getElementById("modal-description").textContent = `${pkg.description} ${pkg.inclusions}`;
  document.getElementById("modal-meta").textContent = `Duration: ${pkg.days} | Suitable for: ${pkg.group}`;
  document.getElementById("modal-price").textContent = `From ₹${formatPrice(pkg.price)} per person`;
  packageModal.classList.add("show");
  packageModal.setAttribute("aria-hidden", "false");
}

function closePackageDetails() {
  packageModal.classList.remove("show");
  packageModal.setAttribute("aria-hidden", "true");
}

packageContainer.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const id = Number(button.dataset.id);
  if (button.dataset.action === "details") openPackageDetails(id);
  if (button.dataset.action === "book") openBookingModal(id);
});

document.getElementById("close-package-modal").addEventListener("click", closePackageDetails);
packageModal.addEventListener("click", event => {
  if (event.target === packageModal) closePackageDetails();
});
document.getElementById("modal-book-button").addEventListener("click", () => {
  const id = activePackageId;
  closePackageDetails();
  openBookingModal(id);
});

// Booking request dialog.
const bookingModal = document.getElementById("booking-modal");
const selectedPackage = document.getElementById("selected-package");
const travelDate = document.getElementById("travel-date");

const today = new Date();
const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString().slice(0, 10);
travelDate.min = localDate;

function openBookingModal(id) {
  const pkg = packages.find(item => item.id === id);
  if (!pkg) return;
  selectedPackage.value = String(id);
  document.getElementById("booking-title").textContent = `Enquire: ${pkg.name}`;
  bookingModal.classList.add("show");
  bookingModal.setAttribute("aria-hidden", "false");
}

function closeBookingModal() {
  bookingModal.classList.remove("show");
  bookingModal.setAttribute("aria-hidden", "true");
}

document.getElementById("close-booking-modal").addEventListener("click", closeBookingModal);
bookingModal.addEventListener("click", event => {
  if (event.target === bookingModal) closeBookingModal();
});

document.getElementById("booking-form").addEventListener("submit", event => {
  event.preventDefault();

  const pkg = packages.find(item => item.id === Number(selectedPackage.value));
  const name = document.getElementById("customer-name").value.trim();
  const email = document.getElementById("customer-email").value.trim();
  const phone = document.getElementById("customer-phone").value.trim();
  const date = travelDate.value;
  const travellers = Number(document.getElementById("travellers").value);
  const notes = document.getElementById("booking-notes").value.trim();
  const feedback = document.getElementById("booking-feedback");

  if (!pkg || !name || !email || !/^[0-9]{10}$/.test(phone) ||
      !date || date < localDate || !Number.isInteger(travellers) ||
      travellers < 1 || travellers > 30) {
    feedback.textContent = "Please check your details. Use a valid 10-digit mobile number and a future travel date.";
    return;
  }

  const estimated = pkg.price * travellers;
  const request = {
    package: pkg.name, name, email, phone, date, travellers, notes,
    estimatedStartingTotal: estimated,
    submittedAt: new Date().toISOString()
  };

  // Demo only: show a request summary. No data is sent or saved on a server.
  alert(
    `ENQUIRY PREVIEW\n\nPackage: ${request.package}\nName: ${name}\nTravel date: ${date}\nTravellers: ${travellers}\nEstimated starting total: ₹${formatPrice(estimated)}\n\nThis is a demo request. Connect a backend to securely save and manage enquiries.`
  );
  console.info("Demo booking enquiry:", request);
  event.target.reset();
  selectedPackage.value = "";
  feedback.textContent = "";
  closeBookingModal();
});

// Contact form: front-end demonstration only.
document.getElementById("contact-form").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("contact-name").value.trim();
  const email = document.getElementById("contact-email").value.trim();
  const interest = document.getElementById("contact-interest").value;
  const message = document.getElementById("contact-message").value.trim();

  if (!name || !email || !message) return;

  console.info("Demo contact enquiry:", { name, email, interest, message });
  document.getElementById("contact-feedback").textContent =
    "Thank you! Your form has been checked in this demo. Connect a backend to receive enquiries.";
  event.target.reset();
});

// Newsletter form: front-end demonstration only.
document.getElementById("newsletter-form").addEventListener("submit", event => {
  event.preventDefault();
  const email = document.getElementById("newsletter-email").value.trim();
  if (!email) return;
  document.getElementById("newsletter-feedback").textContent =
    "Thanks for your interest! Newsletter signup needs a mailing-list connection.";
  event.target.reset();
});

// Mobile navigation.
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

// Close dialogs with Escape.
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closePackageDetails();
    closeBookingModal();
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
renderPackages(packages);
