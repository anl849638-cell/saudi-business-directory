
let businesses = [];

const businessList = document.getElementById('business-list');
const searchInput = document.getElementById('search');
const alphabetNav = document.getElementById('alphabet-nav');
const categoryFilter = document.getElementById('category-filter');
const cityFilter = document.getElementById('city-filter');

function displayBusinesses(list) {
    businessList.innerHTML = "";
    if(list.length === 0) {
        businessList.innerHTML = '<p class="no-results">No businesses found.</p>';
        return;
    }
    list.sort((a,b) => a.name.localeCompare(b.name));
    list.forEach(b => {
        const div = document.createElement('div');
        div.className = 'business-card';
        div.innerHTML = `
            <h3>${b.name}</h3>
            <p>Category: ${b.category}</p>
            <p>City: ${b.city}</p>
        `;
        businessList.appendChild(div);
    });
}

function populateFilters() {
    categoryFilter.innerHTML = '<option value="All">All</option>';
    cityFilter.innerHTML = '<option value="All">All</option>';

    const categories = [...new Set(businesses.map(b => b.category))];
    const cities = [...new Set(businesses.map(b => b.city))];

    categories.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat;
        option.textContent = cat;
        categoryFilter.appendChild(option);
    });

    cities.forEach(city => {
        const option = document.createElement('option');
        option.value = city;
        option.textContent = city;
        cityFilter.appendChild(option);
    });
}

function createAlphabetNav() {
    alphabetNav.innerHTML = "";
    for (let i = 65; i <= 90; i++) {
        const letter = String.fromCharCode(i);
        const span = document.createElement('span');
        span.textContent = letter;
        span.className = 'letter';
        span.addEventListener('click', () => {
            document.querySelectorAll('.alphabet-nav .letter').forEach(l => l.classList.remove('selected'));
            span.addEventListener.add('selected');

            const filtered = filterBusinesses({ letter });
            displayBusinesses(filtered);
        });
        alphabetNav.appendChild(span);
    }
}

function filterBusinesses({ letter = null, search = null, category = null, city = null } = {}) {
    return businesses.filter(b => {
        let matches = true;
        if (letter) matches = b.name[0].toUpperCase() === letter;
        if (search) matches = matches && b.name.toLowerCase().includes(search.toLowerCase());
        if (category && category !== "All") matches = matches && b.category === category;
        if (city && city !== "All") matches = matches && b.city === city;
        return matches;
    });
}

searchInput.addEventListener('input', () => {
    const filtered = filterBusinesses({
        search: searchInput.value,
        category: categoryFilter.value,
        city: cityFilter.value
    });
    displayBusinesses(filtered);
});

categoryFilter.addEventListener('change', () => {
    const filtered = filterBusinesses({
        search: searchInput.value,
        category: categoryFilter.value,
        city: cityFilter.value
    });
    displayBusinesses(filtered);
});

cityFilter.addEventListener('change', () => {
    const filtered = filterBusinesses({
        search: searchInput.value,
        category: categoryFilter.value,
        city: cityFilter.value
    });
    displayBusinesses(filtered);
});

fetch('businesses.json')
    .then(response => response.json())
    .then(data => {
        businesses = data;
        populateFilters();
        createAlphabetNav();
        displayBusinesses(businesses);
    })
    .catch(error => console.error('Error loading businesses:', error));