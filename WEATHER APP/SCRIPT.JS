const apiKey = "b5941370cf5ae22588e4cdb1b95c25cc";

/* =========================
   ELEMENTS
========================= */

const city = document.getElementById("city");
const btn = document.getElementById("btn");

const nameEl = document.getElementById("name");
const timeEl = document.getElementById("time");
const tempEl = document.getElementById("temp");
const conditionEl = document.getElementById("condition");

const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");
const feelsEl = document.getElementById("feels");
const visibilityEl = document.getElementById("visibility");
const pressureEl = document.getElementById("pressure");
const cloudsEl = document.getElementById("clouds");

const iconEl = document.getElementById("icon");

const background = document.getElementById("background");

/* =========================
   SEARCH
========================= */

btn.onclick = () => {

    if (!city.value.trim()) {

        alert("Enter city name");
        return;

    }

    getWeather(city.value.trim());

};

city.addEventListener("keypress", (e) => {

    if (e.key === "Enter") {

        getWeather(city.value.trim());

    }

});

/* =========================
   FETCH WEATHER
========================= */

async function getWeather(cityName) {

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`
        );

        const data = await response.json();

        if (data.cod != 200) {

            alert("City not found");
            return;

        }

        updateUI(data);

    }

    catch (error) {

        alert("Network Error");

    }

}

/* =========================
   UPDATE UI
========================= */

function updateUI(data) {

    /* WEATHER INFO */

    nameEl.innerText =
        `${data.name}, ${data.sys.country}`;

    tempEl.innerText =
        `${Math.round(data.main.temp)}°`;

    conditionEl.innerText =
        data.weather[0].description;

    humidityEl.innerText =
        `${data.main.humidity}%`;

    windEl.innerText =
        `${Math.round(data.wind.speed * 3.6)} km/h`;

    feelsEl.innerText =
        `${Math.round(data.main.feels_like)}°`;

    visibilityEl.innerText =
        `${(data.visibility / 1000).toFixed(1)} km`;

    pressureEl.innerText =
        `${data.main.pressure} hPa`;

    cloudsEl.innerText =
        `${data.clouds.all}%`;


    /* =========================
       ACCURATE CITY TIME
    ========================= */

    const timezoneOffset = data.timezone;

    const utc =
        new Date().getTime() +
        (new Date().getTimezoneOffset() * 60000);

    const cityTime =
        new Date(utc + timezoneOffset * 1000);

    timeEl.innerText =
        cityTime.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        });


    /* =========================
       WEATHER DATA
    ========================= */

    const weatherMain =
        data.weather[0].main.toLowerCase();

    const temp =
        data.main.temp;

    const iconCode =
        data.weather[0].icon;

    /* =========================
       DAY OR NIGHT
    ========================= */

    const isDay =
        iconCode.includes("d");


    /* =========================
       ICON CHANGE
    ========================= */

    if (isDay) {

        /* DAY ICONS */

        if (weatherMain.includes("cloud")) {

            iconEl.src =
                "https://cdn-icons-png.flaticon.com/512/1146/1146869.png";

        }

        else if (weatherMain.includes("rain")) {

            iconEl.src =
                "https://cdn-icons-png.flaticon.com/512/414/414974.png";

        }

        else if (weatherMain.includes("snow")) {

            iconEl.src =
                "https://cdn-icons-png.flaticon.com/512/642/642102.png";

        }

        else {

            /* SUNNY */

            iconEl.src =
                "https://cdn-icons-png.flaticon.com/512/869/869869.png";

        }

    }

    else {

        /* NIGHT ICONS */

        if (weatherMain.includes("cloud")) {

            iconEl.src =
                "https://cdn-icons-png.flaticon.com/512/1146/1146860.png";

        }

        else if (weatherMain.includes("rain")) {

            iconEl.src =
                "https://cdn-icons-png.flaticon.com/512/3313/3313888.png";

        }

        else if (weatherMain.includes("snow")) {

            iconEl.src =
                "https://cdn-icons-png.flaticon.com/512/642/642102.png";

        }

        else {

            /* MOON */

            iconEl.src =
                "https://cdn-icons-png.flaticon.com/512/581/581601.png";

        }

    }


    /* =========================
       BACKGROUND CHANGE
    ========================= */

    if (isDay) {

        /* HOT */

        if (temp >= 35) {

            background.innerHTML = `
            <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop">
            `;

        }

        /* CLOUDY DAY */

        else if (weatherMain.includes("cloud")) {

            background.innerHTML = `
            <img src="https://images.unsplash.com/photo-1534088568595-a066f410bcda?q=80&w=1800&auto=format&fit=crop">
            `;

        }

        /* RAIN DAY */

        else if (weatherMain.includes("rain")) {

            background.innerHTML = `
            <img src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=80&w=1800&auto=format&fit=crop">
            `;

        }

        /* SNOW DAY */

        else if (weatherMain.includes("snow")) {

            background.innerHTML = `
            <img src="https://images.unsplash.com/photo-1517299321609-52687d1bc55a?q=80&w=1800&auto=format&fit=crop">
            `;

        }

        /* SUNNY DAY */

        else {

            background.innerHTML = `
            <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1800&auto=format&fit=crop">
            `;

        }

    }

    else {

        /* RAIN NIGHT */

        if (weatherMain.includes("rain")) {

            background.innerHTML = `
            <img src="https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?q=80&w=1800&auto=format&fit=crop">
            `;

        }

        /* CLOUDY NIGHT */

        else if (weatherMain.includes("cloud")) {

            background.innerHTML = `
            <img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1800&auto=format&fit=crop">
            `;

        }

        /* SNOW NIGHT */

        else if (weatherMain.includes("snow")) {

            background.innerHTML = `
            <img src="https://images.unsplash.com/photo-1516912481808-3406841bd33c?q=80&w=1800&auto=format&fit=crop">
            `;

        }

        /* CLEAR NIGHT */

        else {

            background.innerHTML = `
            <img src="https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=1800&auto=format&fit=crop">
            `;

        }

    }

}

/* =========================
   DEFAULT CITY
========================= */

getWeather("Kolkata");