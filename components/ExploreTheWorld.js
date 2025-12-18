function createCard(city, country, image) {
	const card = document.createElement("div");
	card.className = "card";

	const img = document.createElement("img");
	img.src = image;
	img.alt = `${city}, ${country}`;
	img.className = "card-image";

	const overlay = document.createElement("div");
	overlay.className = "card-overlay";

	const h3 = document.createElement("h3");
	h3.textContent = city;

	const p = document.createElement("p");
	p.textContent = country;

	overlay.appendChild(h3);
	overlay.appendChild(p);

	card.appendChild(img);
	card.appendChild(overlay);

	return card;
}

const pontosTuristicos = [
	{
		city: "Iceland",
		country: "ICELAND",
		image: "assets/iceland.jpg",
	},
	{
		city: "Canyon",
		country: "CANYON",
		image: "assets/canyon.jpg",
	},
	{
		city: "Mountain",
		country: "MOUNTAIN",
		image: "assets/mountains.png",
	},
];

export function ExploreTheWorld() {
	const section = document.createElement("section");
	section.className = "explore-section";
	section.id = "explore";

	const container = document.createElement("div");
	container.className = "explore-container";

	const h2 = document.createElement("h2");
	h2.textContent = "Explore the World!";

	const p = document.createElement("p");
	p.textContent =
		"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.";

	const cardsGrid = document.createElement("div");
	cardsGrid.className = "cards-grid";

	pontosTuristicos.forEach((ponto) => {
		const card = createCard(ponto.city, ponto.country, ponto.image);
		cardsGrid.appendChild(card);
	});

	const readMore = document.createElement("div");
	readMore.className = "read-more";
	const readMoreLink = document.createElement("a");
	readMoreLink.href = "#";
	readMoreLink.textContent = "READ MORE";
	readMore.appendChild(readMoreLink);

	container.appendChild(h2);
	container.appendChild(p);
	container.appendChild(cardsGrid);
	container.appendChild(readMore);

	section.appendChild(container);

	return section;
}
