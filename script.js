let apiUrl = "https://api.openweathermap.org/data/2.5/weather?&units=metric&q=";
let apiKey = "b3bec6a668e8af8a0ac76d9d222e4732";

let temp = document.getElementById("temperature");
let city = document.getElementById("cityName");
let weatherStatus = document.getElementById("weatherStatus");
let humidity = document.getElementById("humidity");
let windity = document.getElementById("wind");
let feelsLike = document.getElementById("feelsLike");
let pressure = document.getElementById("pressure");
let search = document.getElementById("searchInput");
let btn = document.getElementById("searchBtn");
let weatherIcon = document.getElementById("weatherIcon");
let weatherContent = document.querySelector(".weather-content");
let weatherCard = document.querySelector(".weather-card");

async function checkWeather(city_name) {
  try {
    let response = await fetch(`${apiUrl}${city_name}&appid=${apiKey}`);

    if (!response.ok) {
      alert("City not found!");
      return;
    }

    let data = await response.json();

    temp.innerHTML = `${data.main.temp}°C`;
    city.innerHTML = data.name;
    weatherStatus.innerHTML = data.weather[0].description.replace(
      /\b\w/g,
      (char) => char.toUpperCase(),
    );
    humidity.innerHTML = `${data.main.humidity}%`;
    windity.innerHTML = `${data.wind.speed} km/h`;
    feelsLike.innerHTML = `${data.main.feels_like}°C`;
    pressure.innerHTML = `${data.main.pressure} hPa`;
    weatherContent.style.display = "block";
    weatherCard.classList.add("active");

    let condition = data.weather[0].main;

    if (condition === "Clear") {
      weatherIcon.src = "day.svg";
    } else if (condition === "Clouds") {
      weatherIcon.src = "cloudy-day-1.svg";
    } else if (condition === "Rain") {
      weatherIcon.src = "rainy-1.svg";
    } else if (condition === "Drizzle") {
      weatherIcon.src = "rainy-1.svg";
    } else if (condition === "Thunderstorm") {
      weatherIcon.src = "thunder.svg";
    } else if (condition === "Snow") {
      weatherIcon.src = "snowy-1.svg";
    } else {
      weatherIcon.src = "day.svg";
    }

  } catch (error) {
    console.error(error);
    alert("Something went wrong!");
  }
}

btn.addEventListener("click", () => {
  const cityName = search.value.trim();
  if (cityName === "") {
    alert("Please enter a city name.");
    return;
  }
  checkWeather(cityName);
});

search.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    checkWeather(search.value.trim());
  }
});
