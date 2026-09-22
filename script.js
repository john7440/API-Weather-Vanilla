const API_KEY = "";


const citySelect = document.getElementById('city-select');
const resultsContainer = document.getElementById('results-container');


citySelect.addEventListener('change', async (event) => {
    const city = event.target.value;
    
   
    if (!city) {
        resultsContainer.innerHTML = "";
        return;
    }

    resultsContainer.innerHTML = "<p>Chargement des données...</p>";

    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city},fr&appid=${API_KEY}&units=metric`);
        
        if (!response.ok) {
            throw new Error(`Erreur HTTP: ${response.status}`);
        }
        
        const data = await response.json();
        const dailyData = processForecastData(data);
        displayForecast(dailyData);
        
    } catch (error) {
        console.error("Erreur lors de la récupérationb:", error);
        resultsContainer.innerHTML = `<div class="error">Impossible de charger la météo</div>`;
    }
});


function processForecastData(data) {
    const dailyTemps = {};

    data.list.forEach(item => {
        const date = item.dt_txt.split(' ')[0];
        
        if (!dailyTemps[date]) {
            dailyTemps[date] = [];
        }
        dailyTemps[date].push(item.main.temp);
    });

    const dailySummary = [];
    for (const [date, temps] of Object.entries(dailyTemps)) {
        dailySummary.push({ date: date, min: Math.min(...temps), max: Math.max(...temps)});
    }
    
    return dailySummary;
}


function displayForecast(dailyData) {
    resultsContainer.innerHTML = "";

    
    dailyData.forEach(day => {
        const card = document.createElement('div');
        card.className = 'forecast-card';
        
        card.innerHTML = `<span class="date">${day.date}</span>
            <span class="temps">Min: <strong>${day.min.toFixed(1)}°C</strong> | Max: <strong>${day.max.toFixed(1)}°C</strong></span>`;
        
        resultsContainer.appendChild(card);
    });
}