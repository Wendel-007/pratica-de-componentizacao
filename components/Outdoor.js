export function Outdoor() {
	const outdoor = document.createElement("section");
	outdoor.className = "outdoor";
	outdoor.id = "about";

	const content = document.createElement("div");
	content.className = "outdoor-content";

	const h1 = document.createElement("h1");
	h1.textContent = "The Great Outdoors";

	const p = document.createElement("p");
	p.textContent = "Lorem ipsum dolor sit amet, consectetur adipiscing elit.";

	const playButton = document.createElement("div");
	playButton.className = "play-button";

	content.appendChild(h1);
	content.appendChild(p);
	content.appendChild(playButton);

	outdoor.appendChild(content);

	return outdoor;
}
