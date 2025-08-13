import './style.css';

const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("dataSearch")
const content = document.getElementById("content");
searchBtn.addEventListener("click", () => {
    const searchItem = encodeURIComponent(searchInput.value.trim());
    if (!searchItem) {
        return;
    }
    getData(searchItem);
    const searchContainer = document.querySelector(".search-container");
    searchContainer.classList.add("push");
})

async function getData(location) {
    try {
    const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=us&key=U5ZX8M5S436XAET54M5M6HCK2&contentType=json`, {mode: 'cors'});
    if (!response.ok) throw new Error(`HTTP error ${response.status}`)
    const data = await response.json();
    const usefulData = data.days.map(day => ({
        date: day.datetime,
        temperature: day.temp,
        precipitation: day.precip,
        summary: day.description,
        feelsLike: day.feelslike,
        humidity: day.humidity,
        windSpeed: day.windspeed,
        windDir: day.winddir,
        uvIndex: day.uvindex,
        sunrise: day.sunrise,
        sunset: day.sunset

    }));

function getIcon(summary) {
    summary = summary.toLowerCase();
    if (summary.includes('rain')) return '🌧️';
    if (summary.includes('cloud')) return '☁️';
    if (summary.includes('clear')) return '☀️';
    if (summary.includes('snow')) return '❄️';
    return '🌈';
}
function formatDate(date) {
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return new Date(date).toLocaleDateString(undefined, options);
}
function setBackground(timezone) {
     const hour = new Date().toLocaleString("en-US", { timeZone: timezone, hour12: false, hour: "2-digit" });
    let timeClass;
    if (hour >= 5 && hour < 12) {
        timeClass = "morning";
    } else if (hour >= 12 && hour < 17) {
        timeClass = "afternoon";
    } else if (hour >= 17 && hour < 20) {
        timeClass = "evening";
    } else {
        timeClass = "night";
    }
    document.body.classList.remove("morning", "afternoon", "evening", "night");
    document.body.classList.add(timeClass);
}

setBackground(data.timezone);

function toCelsius(temp) {
    return ((temp - 32) * 5) / 9;
}

    content.innerHTML = "";
    usefulData.forEach(day => {
        const card = document.createElement("div");
        card.classList.add("forecast-card");
        const icon = getIcon(day.summary);
        const formattedDate = formatDate(day.date);
        const precipText = day.precipitation > 0 ? `${day.precipitation} in` : "No rain";
        const acutalTemp = toCelsius(day.temperature).toFixed(0);
        const feelsLikeTemp = toCelsius(day.feelsLike).toFixed(0);
        card.innerHTML = `
        <h3>${icon} ${formattedDate}</h3>
        <p><strong>${day.temperature}°F / ${acutalTemp}°C</strong></p>
        <p>🌡️ Feels like: ${day.feelsLike}°F / ${feelsLikeTemp}°C</p>
        <p>💧 Precipitation: ${precipText}</p>
        <p>🌬️ Wind: ${day.windSpeed} mph ${day.windDir}°</p>
        <p>☀️ UV Index: ${day.uvIndex}</p>
        <p>🌅 Sunrise: ${day.sunrise}</p>
        <p>🌇 Sunset: ${day.sunset}</p>
        <p>${day.summary}</p>
        `
        content.appendChild(card);
    });

    console.log(data);
    } catch (err) {
        console.error("error loading data", err);
        alert("No such location found");
    }

}
