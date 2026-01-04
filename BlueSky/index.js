const API_KEY = "4bf7653aa7cae07f7f45e424123d0033";

const userTab = document.querySelector("[data-userWeather]");
const searchTab = document.querySelector("[data-searchWeather]");
const userContainer = document.querySelector(".weather-container");
const grantAccessContainer = document.querySelector(".grant-location-container");
const searchForm = document.querySelector(".data-searchFrom");
const loadingScreen = document.querySelector(".loading-container");
const userInfoContainer = document.querySelector(".user-info-container")
const btnclick = document.querySelectorAll("[bntClick]")

const divImg = document.querySelector(".main-container");

btnclick.forEach(btn => {
    btn.addEventListener("mousedown", () => {
        btn.classList.add("motion");
    });
    btn.addEventListener("mouseup", () => {
        btn.classList.remove("motion");
    });

    btn.addEventListener("mouseleave", () => {
        btn.classList.remove("motion");
    });
});

greet();
setInterval(greet, 1000);

getfromSessionStorage();

let currentTab = userTab;
currentTab.classList.add("current-tab");

function switchTab(clickedTab) {
    if (clickedTab != currentTab) {
        currentTab.classList.remove("current-tab");
        currentTab = clickedTab;
        currentTab.classList.add("current-tab");

        if (!searchForm.classList.contains("active")) {
            userInfoContainer.classList.remove("active");
            grantAccessContainer.classList.remove("active");
            searchForm.classList.add("active");
            divImg.style.backgroundImage = "";
        }
        else {
            searchForm.classList.remove("active");
            userInfoContainer.classList.remove("active");
            divImg.style.backgroundImage = "";
            getfromSessionStorage();
        }
    }
}

userTab.addEventListener("click", () => {
    switchTab(userTab);
});
searchTab.addEventListener("click", () => {
    switchTab(searchTab);
});

function getfromSessionStorage() {
    const localCoordinates = sessionStorage.getItem("user-coordinates");
    if (!localCoordinates) {
        grantAccessContainer.classList.add("active");
    }
    else {
        const coordinates = JSON.parse(localCoordinates);
        fetchUserWeatherInfo(coordinates);
    }
}

async function fetchUserWeatherInfo(coordinates) {
    const { lat, lon } = coordinates;
    grantAccessContainer.classList.remove("active");
    loadingScreen.classList.add("active");
    try {
        const response = await fetch(`https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&exclude=minutely&appid=${API_KEY}&units=metric`);
        const data = await response.json();

        await setDivBackground(data?.current?.weather?.[0]?.description);

        const Lat = data?.lat;
        const Lon = data?.lon;

        const locationData = await locationName(Lat, Lon);

        loadingScreen.classList.remove("active");
        userInfoContainer.classList.add("active");
        renderWeatherInfo(data, locationData);
    } catch (error) {
        loadingScreen.classList.remove("active");
        console.log(error);
        alert(error);
    }
}

function renderWeatherInfo(weatherInfo, locationInfo) {
    const cityName = document.querySelector(".location");
    const currDate = document.querySelector("[todayDate]");
    const currTemp = document.querySelector("#currTemp");
    const currHigh = document.querySelector(".currHigh");
    const currLow = document.querySelector(".currLow");
    const desc = document.querySelector(".weather-desc");
    // 

    const currWindspeed = document.querySelector(".windSpeed");
    const currPrecipitation = document.querySelector(".precipitation");
    const currHumidity = document.querySelector(".Humidity");
    const currVisibility = document.querySelector(".Visibility");
    const todaySunrise = document.querySelector(".Sunrise");
    const todaySunset = document.querySelector(".Sunset");
    const feelsLike = document.querySelector(".feelsLike");
    // 


    const time = new Date();


    cityName.innerText = locationInfo;

    currDate.innerText = time.toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });

    currTemp.innerText = (weatherInfo?.current?.temp).toFixed(0) + "°C";
    currHigh.innerText = "High: " + (weatherInfo?.daily?.[0]?.temp?.max).toFixed(0) + "°C";
    currLow.innerText = "Low: "+(weatherInfo?.daily?.[0]?.temp?.min).toFixed(0) + "°C";
    desc.innerText = weatherInfo?.current?.weather?.[0]?.description;
    currWindspeed.innerText = (weatherInfo?.current?.wind_speed * 3.6).toFixed(1) + " km/h"
    currHumidity.innerText = weatherInfo?.current?.humidity + "%";
    currPrecipitation.innerText = (weatherInfo?.current?.rain?.["1h"] ?? 0) + " mm/h";
    currVisibility.innerText = (weatherInfo?.current?.visibility) / 1000 + " km";
    todaySunset.innerText = new Date(weatherInfo?.current?.sunset * 1000).toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit"
    });
    todaySunrise.innerText = new Date(weatherInfo?.current?.sunrise * 1000).toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit"
    });
    feelsLike.innerText = (weatherInfo?.current?.feels_like).toFixed(0) + "°C";

}

async function locationName(lat, lon) {
    try {
        const locName = await fetch(`http://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${API_KEY}`);
        const nameLoc = await locName.json();
        if (nameLoc.length > 0) {
            return nameLoc[0].name;   // only city
            // or return `${nameLoc[0].name}, ${nameLoc[0].state}` if you want city + state
        } else {
            return "Unknown Location";
        }
    } catch (error) {
        console.log(error);
        alert(error);
    }
}

function greet() {
    const time = new Date();
    const greetings = document.querySelector("[greeting]");
    const currTime = document.querySelector("[time]");

    currTime.innerText = time.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit"
    }).toUpperCase();



    const hour = time.getHours();

    if (hour >= 5 && hour < 12) {
        greetings.innerText = "Good Morning";
    } else if (hour >= 12 && hour < 17) {
        greetings.innerText = "Good Afternoon";
    } else if (hour >= 17 && hour < 21) {
        greetings.innerText = "Good Evening";
    } else {
        greetings.innerText = "Good Night";
    }

}

function getLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition);
    }
    else {
        alert("GeoLocation Not supported!");
    }
}

function showPosition(position) {
    const userCoordinates = {
        lat: position.coords.latitude,
        lon: position.coords.longitude,
    }

    sessionStorage.setItem("user-coordinates", JSON.stringify(userCoordinates));
    fetchUserWeatherInfo(userCoordinates);
}


const grantAccessBtn = document.querySelector("[data-grantAccess]");
grantAccessBtn.addEventListener("click", getLocation);


const searchInput = document.querySelector("[data-searchInput]");
const searchBtn = document.querySelector("#searchBtn");

// Handle form submission
searchForm.addEventListener("submit", (e) => {
    e.preventDefault(); // prevent page reload

    const city = searchInput.value(); // get input value
    if (!city) return; // do nothing if empty

    fetchSearchWeatherInfo(city); // call your existing function
});

// Optional: also allow clicking the search button
searchBtn.addEventListener("click", (e) => {
    e.preventDefault(); // prevent form submission again
    const city = searchInput.value.trim();
    if (!city) return;
    fetchSearchWeatherInfo(city);
});

async function fetchSearchWeatherInfo(city) {
    loadingScreen.classList.add("active");
    userInfoContainer.classList.remove("active");
    grantAccessContainer.classList.remove("active");
    try {
        const response = await fetch(`http://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${API_KEY}`);
        const data = await response.json();
        const coordinates = {
            lat: data[0]?.lat,
            lon: data[0]?.lon,
        }
        // searchForm.classList.remove("active");
        fetchUserWeatherInfo(coordinates);
    } catch (error) {
        console.log(error);
        alert(error);
    }
}



async function setDivBackground(weatherCondition) {
    const UNSPLASH_ACCESS_KEY = "ZYReb1u_Jzq2EHLX3idRTAfmVIwR1eZjAJM-W708_-A"; // Replace with your key
    const query = encodeURIComponent(getWeatherQuery(weatherCondition));

    try {
        const response = await fetch(
            `https://api.unsplash.com/photos/random?query=${query}&orientation=landscape&client_id=${UNSPLASH_ACCESS_KEY}`
        );
        const data = await response.json();

        if (data && data.urls && data.urls.full) {
            const imgUrl = data.urls.full;

            // Preload image
            const img = new Image();
            img.src = imgUrl;

            img.onload = () => {
                // Image fully loaded, now set as background
                divImg.style.backgroundImage = `url(${imgUrl})`;
                divImg.style.backgroundSize = "cover";
                divImg.style.backgroundPosition = "center";

            };

            img.onerror = () => {
                console.error("Failed to load background image");
                // Fallback: show content anyway
                loaderContainer.classList.add("hidden");
                mainContentContainer.classList.remove("hidden");
            };
        } else {
            console.error("No image found for this weather condition");
            // Show content anyway
            loaderContainer.classList.add("hidden");
            mainContentContainer.classList.remove("hidden");
        }
    } catch (err) {
        console.error("Error fetching background image:", err);
    }
}


function getWeatherQuery(condition) {
    const weatherMap = {
        "clear sky": "clear blue sky sunny bright daytime landscape nature clouds horizon",
        "few clouds": "few clouds light fluffy clouds sunny sky bright outdoors landscape",
        "scattered clouds": "scattered clouds blue sky sun rays light atmospheric landscape",
        "broken clouds": "overcast cloudy sky moody dramatic light landscape horizon",
        "shower rain": "rain shower cloudy sky wet streets reflections stormy landscape",
        "moderate rain": "rain shower cloudy sky wet streets reflections stormy landscape",
        "rain": "heavy rain dark clouds stormy sky wet ground moody landscape",
        "thunderstorm": "thunderstorm lightning dark clouds dramatic stormy sky intense",
        "snow": "snowy landscape snow falling winter trees cold cloudy sky",
        "mist": "foggy morning misty forest landscape soft light atmospheric",
        "haze": "hazy sky soft light sunrise atmospheric landscape",
        "smoke": "smoky sky atmospheric haze dramatic light",
        "dust": "dust storm desert dunes sandy sky dramatic lighting",
        "fog": "foggy road misty nature landscape trees atmospheric",
        "sand": "sandstorm desert dunes dramatic sky orange clouds",
        "tornado": "tornado storm clouds dark sky dramatic lightning",
        "sleet": "sleet icy rainy landscape wet ground overcast clouds"
    };

    return weatherMap[condition.toLowerCase()] || "cloudy sky dramatic landscape";
}