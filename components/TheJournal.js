function createJournalCard(date, title, description, image) {
	const card = document.createElement("div");
	card.className = "journal-card";

	const img = document.createElement("img");
	img.src = image;
	img.alt = title;
	img.className = "journal-card-image";

	const content = document.createElement("div");
	content.className = "journal-card-content";

	const dateElement = document.createElement("p");
	dateElement.className = "journal-card-date";
	dateElement.textContent = date;

	const titleElement = document.createElement("h3");
	titleElement.className = "journal-card-title";
	titleElement.textContent = title;

	const descriptionElement = document.createElement("p");
	descriptionElement.className = "journal-card-description";
	descriptionElement.textContent = description;

	content.appendChild(dateElement);
	content.appendChild(titleElement);
	content.appendChild(descriptionElement);

	card.appendChild(img);
	card.appendChild(content);

	return card;
}

const noticias = [
	{
		date: "JULY 10, 2017",
		title: "Lorem ipsum dolor sit amet",
		description:
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
		image: "assets/lake.jpg",
	},
	{
		date: "JULY 10, 2017",
		title: "Lorem ipsum dolor sit amet",
		description:
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
		image: "assets/golden-gate.jpeg",
	},
];

export function TheJournal() {
	const section = document.createElement("section");
	section.className = "journal-section";
	section.id = "journal";

	const container = document.createElement("div");
	container.className = "journal-container";

	const h2 = document.createElement("h2");
	h2.textContent = "The Journal";

	const p = document.createElement("p");
	p.textContent =
		"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.";

	const cardsContainer = document.createElement("div");
	cardsContainer.className = "journal-cards";

	noticias.forEach((noticia) => {
		const card = createJournalCard(
			noticia.date,
			noticia.title,
			noticia.description,
			noticia.image
		);
		cardsContainer.appendChild(card);
	});

	const allPosts = document.createElement("div");
	allPosts.className = "all-posts";
	const allPostsLink = document.createElement("a");
	allPostsLink.href = "#";
	allPostsLink.textContent = "ALL POSTS";
	allPosts.appendChild(allPostsLink);

	container.appendChild(h2);
	container.appendChild(p);
	container.appendChild(cardsContainer);
	container.appendChild(allPosts);

	section.appendChild(container);

	return section;
}
