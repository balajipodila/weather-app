let cityInput = document.getElementById("cityInput");
let searchBtn = document.getElementById("searchBtn");
let weatherResult = document.getElementById("weatherResult");
let status = document.getElementById("status");

let cityName = document.getElementById("cityName");
let temperature = document.getElementById("temperature");
let weather = document.getElementById("weather");
let humidity = document.getElementById("humidity");


searchBtn.addEventListener("click", function(){

    

    getWeather();
    


});
async function getWeather() {

    let city = cityInput.value;


    status.innerHTML ="⏳  loading weather...";
    searchBtn.disabled = true;

    let response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=dca0e82a6eb8c5890a1afbbe07c15e04&units=metric`
    );
    


    if(!response.ok){
    status.innerHTML = "❌  city not found!";
    cityName.innerHTML = "";
temperature.innerHTML = "";
weather.innerHTML = "";
humidity.innerHTML = "";

searchBtn.disabled = false;
    return;
}
let data = await response.json();


    cityName.innerHTML = data.name;

    let condition = data.weather[0].main;

    const icons = {
        Clear: "☀️",
        Clouds: "☁️",
        Rain: "🌧️",
        Haze: "🌫️"
    };

    let icon = icons[condition] || "🌫️";

    temperature.innerHTML = data.main.temp + " °C";
    weather.innerHTML = condition + " " + icon;
    humidity.innerHTML = data.main.humidity + " %";
    status.innerHTML = "";
    cityInput.value= "";
    searchBtn.disabled = false;
    
    
}
cityInput.addEventListener("keydown", function(event){

    if(event.key === "Enter"){
        getWeather();
    }
    
});
