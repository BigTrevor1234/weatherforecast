"use strict";
let titleLogo = document.querySelector(".title");
let bodyElem = document.querySelector("body");


let cityInput = document.querySelector("#get-city");
cityInput.addEventListener("keypress", (event) => {
	if (event.key == "Enter") {
		fetchDataFromApi();
	}
});

let apiData = {
	url: "https://api.openweathermap.org/data/2.5/weather?q=",
	key: "124b92a8dd9ec01ffb0dbf64bc44af3c",
};
cityInput.value = "tokyo";
fetchDataFromApi();
cityInput.value = "";
function fetchDataFromApi() {
	let insertedCity = cityInput.value;
	fetch(`${apiData.url}${insertedCity}&&appid=${apiData.key}`)
		.then((res) => res.json())
		.then((data) => addDataToDom(data));
}

let cityName = document.querySelector(".city-name");
let cityTemp = document.querySelector(".weather-deg");
let cityCond = document.querySelector(".weather-condition");
let cityHumidity = document.querySelector(".humidity");
let todayDate = document.querySelector(".date");
function addDataToDom(data) {

	cityName.innerHTML = `${data.name}, ${data.sys.country}`;
	cityTemp.innerHTML = `${Math.round(data.main.temp - 273.15)}°c`;
	cityCond.innerHTML = data.weather[0].description;
	cityHumidity.innerHTML = `humidity: ${data.main.humidity}%`;
	todayDate.innerHTML = getDate();

	// Add weather detail (raining, sunny, etc.)
	let weatherDetail = document.querySelector('.weather-detail');
	if (!weatherDetail) {
		weatherDetail = document.createElement('div');
		weatherDetail.className = 'weather-detail';
		cityCond.parentNode.insertBefore(weatherDetail, cityCond.nextSibling);
	}
	let mainCond = data.weather[0].main.toLowerCase();
	let detailText = '';
	if (mainCond === 'rain') {
		detailText = "It's raining.";
	} else if (mainCond === 'clear') {
		detailText = "It's a sunny day.";
	} else if (mainCond === 'clouds') {
		detailText = "It's cloudy.";
	} else if (mainCond === 'snow') {
		detailText = "It's snowing.";
	} else if (mainCond === 'thunderstorm') {
		detailText = "There's a thunderstorm.";
	} else if (mainCond === 'drizzle') {
		detailText = "Light rain (drizzle).";
	} else if (mainCond === 'mist' || mainCond === 'fog') {
		detailText = "It's misty/foggy.";
	} else {
		detailText = `Weather: ${data.weather[0].main}`;
	}
	weatherDetail.innerHTML = detailText;
}

let months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
function getDate() {
	let newTime = new Date();
	let month = months[newTime.getMonth()];
	return `${newTime.getDate()} ${month} ${newTime.getFullYear()}`;
}
