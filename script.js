// =============================================
// EVERWAY
// Every Place. Every Experience.
// =============================================


// 1. EVERWAY PLACES DIRECTORY
// 50 places in 5 categories

const everwayPlaces = [

    // HOTELS - 10
    { name: "Kampala Serena Hotel", category: "hotel", location: "Kampala" },
    { name: "Sheraton Kampala Hotel", category: "hotel", location: "Kampala" },
    { name: "Mestil Hotel", category: "hotel", location: "Kampala" },
    { name: "Latitude 0 Degrees", category: "hotel", location: "Kampala" },
    { name: "Protea Hotel Kampala", category: "hotel", location: "Kampala" },
    { name: "Four Points by Sheraton", category: "hotel", location: "Kampala" },
    { name: "Lake Victoria Serena Resort", category: "hotel", location: "Kigo" },
    { name: "Protea Hotel Entebbe", category: "hotel", location: "Entebbe" },
    { name: "K Hotels Entebbe", category: "hotel", location: "Entebbe" },
    { name: "Skyz Hotel", category: "hotel", location: "Naguru, Kampala" },

    // RESTAURANTS - 10
    { name: "Cafe Javas", category: "restaurant", location: "Kampala" },
    { name: "The Lawns", category: "restaurant", location: "Kampala" },
    { name: "Mediterraneo Restaurant", category: "restaurant", location: "Kampala" },
    { name: "Yujo Izakaya", category: "restaurant", location: "Kampala" },
    { name: "The Bistro", category: "restaurant", location: "Kampala" },
    { name: "Piato Restaurant", category: "restaurant", location: "Kampala" },
    { name: "Faze 3", category: "restaurant", location: "Jinja" },
    { name: "2K Restaurant", category: "restaurant", location: "Kampala" },
    { name: "Anna's Corner", category: "restaurant", location: "Kampala" },
    { name: "The Lakes Restaurant", category: "restaurant", location: "Entebbe" },

    // TOURIST ATTRACTIONS - 10
    { name: "Murchison Falls National Park", category: "tourist attraction", location: "Northwestern Uganda" },
    { name: "Bwindi Impenetrable National Park", category: "tourist attraction", location: "Southwestern Uganda" },
    { name: "Queen Elizabeth National Park", category: "tourist attraction", location: "Western Uganda" },
    { name: "Lake Bunyonyi", category: "tourist attraction", location: "Kabale" },
    { name: "Source of the Nile", category: "tourist attraction", location: "Jinja" },
    { name: "Sipi Falls", category: "tourist attraction", location: "Kapchorwa" },
    { name: "Uganda Museum", category: "tourist attraction", location: "Kampala" },
    { name: "Kibale Forest National Park", category: "tourist attraction", location: "Fort Portal" },
    { name: "Kasubi Royal Tombs", category: "tourist attraction", location: "Kampala" },
    { name: "Ziwa Rhino Sanctuary", category: "tourist attraction", location: "Nakasongola" },

    // BARS - 10
    { name: "The Alchemist", category: "bar", location: "Kampala" },
    { name: "Bubbles O'Learys", category: "bar", location: "Kampala" },
    { name: "Nexus Lounge and Bar", category: "bar", location: "Kampala" },
    { name: "Casablanca", category: "bar", location: "Kampala" },
    { name: "The Lawns Bar", category: "bar", location: "Kampala" },
    { name: "Club Guvnor", category: "bar", location: "Kampala" },
    { name: "Illusion Bar", category: "bar", location: "Kampala" },
    { name: "Thrones Bar", category: "bar", location: "Kampala" },
    { name: "Cayenne Restaurant and Lounge", category: "bar", location: "Kampala" },
    { name: "Jinja Sailing Club", category: "bar", location: "Jinja" },

    // LOUNGES - 10
    { name: "Sky Lounge", category: "lounge", location: "Kampala" },
    { name: "La Terraza", category: "lounge", location: "Kampala" },
    { name: "Mediterraneo Lounge", category: "lounge", location: "Kampala" },
    { name: "Speke Resort Lounge", category: "lounge", location: "Munyonyo" },
    { name: "Latitude 0 Degrees Lounge", category: "lounge", location: "Kampala" },
    { name: "Cayenne Lounge", category: "lounge", location: "Kampala" },
    { name: "The Villa", category: "lounge", location: "Kampala" },
    { name: "Skyz Rooftop Lounge", category: "lounge", location: "Naguru, Kampala" },
    { name: "Protea Hotel Lounge", category: "lounge", location: "Kampala" },
    { name: "Mestil Lounge", category: "lounge", location: "Kampala" }

];


// 2. DISPLAY PLACES

function displayEverwayPlaces(searchTerm = "", selectedCategory = "all") {

    const placesGrid = document.getElementById("placesGrid");

    if (!placesGrid) return;

    const filteredPlaces = everwayPlaces.filter(place => {

        const search = searchTerm.toLowerCase().trim();

        const matchesSearch =
            place.name.toLowerCase().includes(search) ||
            place.location.toLowerCase().includes(search) ||
            place.category.toLowerCase().includes(search);

        const matchesCategory =
            selectedCategory === "all" ||
            place.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });


    // Show message when no places are found

    if (filteredPlaces.length === 0) {

        placesGrid.innerHTML = `
            <p class="no-places">
                No places found. Try another search.
            </p>
        `;

        return;
    }


    // Create text-only place cards

    placesGrid.innerHTML = filteredPlaces.map(place => {

        const mapLink =
            `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `${place.name}, ${place.location}, Uganda`
            )}`;

        return `
            <article class="place-card">

                <span class="place-category">
                    ${place.category}
                </span>

                <h3>${place.name}</h3>

                <p>📍 ${place.location}, Uganda</p>

                <a
                    class="place-link"
                    href="${mapLink}"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    View Location →
                </a>

            </article>
        `;

    }).join("");

}


// 3. SEARCH AND CATEGORY FILTERING

document.addEventListener("DOMContentLoaded", function () {

    const searchInput =
        document.getElementById("searchInput");

    const categoryFilter =
        document.getElementById("categoryFilter");


    function updatePlaces() {

        const searchTerm = searchInput
            ? searchInput.value
            : "";

        const selectedCategory = categoryFilter
            ? categoryFilter.value
            : "all";

        displayEverwayPlaces(searchTerm, selectedCategory);

    }


    // Search as the user types

    if (searchInput) {

        searchInput.addEventListener("input", updatePlaces);

    }


    // Filter by category

    if (categoryFilter) {

        categoryFilter.addEventListener("change", updatePlaces);

    }


    // Display all 50 places when the page opens

    displayEverwayPlaces();

});


// =============================================
// END OF EVERWAY JAVASCRIPT
// =============================================