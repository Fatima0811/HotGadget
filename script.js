const searchPhone = () => {

const searchField = document.getElementById("search-field");

const searchText = searchField.value;

fetch(`https://openapi.programming-hero.com/api/phones?search=${searchText}`)

.then(res => res.json())

.then(data => displayPhones(data.data));

}


const displayPhones = phones => {

const container = document.getElementById("phone-container");

container.innerHTML = "";

phones.slice(0,6).forEach(phone => {

const div = document.createElement("div");

div.classList.add("card");

div.innerHTML = `

<img src="${phone.image}">

<h3>${phone.phone_name}</h3>

<p>${phone.brand}</p>

<button onclick="loadDetails('${phone.slug}')">Details</button>

`;

container.appendChild(div);

});

}


const loadDetails = id => {

fetch(`https://openapi.programming-hero.com/api/phone/${id}`)

.then(res => res.json())

.then(data => showDetails(data.data));

}


const showDetails = phone => {

const details = document.getElementById("phone-details");

details.innerHTML = `

<h2>${phone.name}</h2>

<img src="${phone.image}">

<p>Release Date: ${phone.releaseDate}</p>

`;

}


const showAll = () => {

searchPhone();

}