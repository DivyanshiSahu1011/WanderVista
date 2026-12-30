
// ==================================
// WANDERVISTA - JAVASCRIPT
// ==================================


// 1. DESTINATION SEARCH AND FILTER

const searchInput = document.getElementById("searchInput");

const filterButtons = document.querySelectorAll(".filter-btn");

const destinationItems = document.querySelectorAll(".destination-item");

const noResults = document.getElementById("noResults");

let selectedCategory = "all";


function filterDestinations() {

    const searchText = searchInput.value.toLowerCase().trim();

    let visibleCount = 0;

    destinationItems.forEach(function(item) {

        const destinationName = item.dataset.name.toLowerCase();

        const category = item.dataset.category;

        const matchesSearch = destinationName.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        if (matchesSearch && matchesCategory) {

            item.classList.remove("d-none");

            visibleCount++;

        } else {

            item.classList.add("d-none");

        }

    });

    noResults.classList.toggle("d-none", visibleCount !== 0);

}


// Search event

searchInput.addEventListener("input", filterDestinations);


// Category filter events

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        filterDestinations();

    });

});


// 2. DESTINATION DETAILS MODAL

const destinationDetails = {

    Manali: {
        title: "Manali, India",
        description:
            "Discover beautiful mountain scenery, peaceful valleys, adventure activities and the charm of Himachal Pradesh."
    },

    Bali: {
        title: "Bali, Indonesia",
        description:
            "Explore tropical beaches, lush rice terraces, beautiful temples and unforgettable island experiences."
    },

    Jaipur: {
        title: "Jaipur, India",
        description:
            "Experience royal palaces, historic forts, colourful markets and the rich heritage of Rajasthan."
    },

    Switzerland: {
        title: "Switzerland",
        description:
            "Enjoy stunning Alpine mountains, beautiful lakes, charming villages and scenic landscapes."
    },

    Maldives: {
        title: "Maldives",
        description:
            "Discover turquoise waters, white sandy beaches and peaceful tropical island escapes."
    },

    Paris: {
        title: "Paris, France",
        description:
            "Explore iconic architecture, art galleries, beautiful streets and the famous Eiffel Tower."
    }

};


const detailButtons = document.querySelectorAll(".details-btn");

const destinationModal =
    new bootstrap.Modal(document.getElementById("destinationModal"));


detailButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const place = button.dataset.place;

        const details = destinationDetails[place];

        document.getElementById("modalTitle").textContent =
            details.title;

        document.getElementById("modalBody").textContent =
            details.description;

        destinationModal.show();

    });

});


// 3. CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");


contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("userName").value.trim();

    const email = document.getElementById("userEmail").value.trim();

    const message = document.getElementById("userMessage").value.trim();


    if (!name || !email || !message) {

        formMessage.textContent = "Please fill in all fields.";

        formMessage.style.color = "red";

        return;

    }


    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

        formMessage.textContent = "Please enter a valid email address.";

        formMessage.style.color = "red";

        return;

    }


    formMessage.textContent =
        "Thank you, " + name + "! Your enquiry has been submitted.";

    formMessage.style.color = "green";


    contactForm.reset();

});


// 4. NAVBAR COLLAPSE AFTER CLICKING A LINK ON MOBILE

const navbarLinks = document.querySelectorAll(
    "#navbarMenu .nav-link, #navbarMenu .nav-btn"
);

const navbarMenu = document.getElementById("navbarMenu");

navbarLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        if (navbarMenu.classList.contains("show")) {

            bootstrap.Collapse.getOrCreateInstance(
                navbarMenu,
                { toggle: false }
            ).hide();

        }

    });

});


console.log("WanderVista website loaded successfully!");
