const countryInput = document.getElementById('countryInput');
const searchBtn = document.getElementById('searchBtn');
const universityList = document.getElementById('universityList');
const loading = document.getElementById('loading');
const errorMsg = document.getElementById('error');

const API_URL = 'http://universities.hipolabs.com/search?country=';

async function getUniversities(country) {
    try {
        // UI reset
        universityList.innerHTML = '';
        errorMsg.innerText = '';
        loading.classList.remove('hidden');

        const res = await fetch(API_URL + country);
        const data = await res.json();

        loading.classList.add('hidden');

        if (data.length === 0) {
            errorMsg.innerHTML = `<span>😕</span> "${country}" uchun universitet topilmadi.`;
            return;
        }

        renderCards(data);
    } catch (err) {
        loading.classList.add('hidden');
        errorMsg.innerText = "Xatolik yuz berdi. Iltimos, qayta urinib ko'ring.";
    }
}

function renderCards(list) {
    // Saralash (A-Z)
    const sorted = list.sort((a, b) => a.name.localeCompare(b.name));

    universityList.innerHTML = sorted.map(uni => `
        <div class="uni-card">
            <div>
                <h3>${uni.name}</h3>
                <p>📍 ${uni.country}</p>
                <p>🔑 ${uni.domains[0]}</p>
            </div>
            <a href="${uni.web_pages[0]}" target="_blank" class="link-btn">
                Visit Website ↗
            </a>
        </div>
    `).join('');
}

// Qidiruv funksiyasi
const handleSearch = () => {
    const val = countryInput.value.trim() || 'Uzbekistan';
    getUniversities(val);
}

searchBtn.addEventListener('click', handleSearch);

// Enter tugmasi uchun
countryInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSearch();
});

// Start
getUniversities('Uzbekistan');