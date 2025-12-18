import { Header } from "./Header.js";
import { Outdoor } from "./Outdoor.js";
import { ExploreTheWorld } from "./ExploreTheWorld.js";
import { TheJournal } from "./TheJournal.js";
import { Footer } from "./Footer.js";

export function Page() {
	const page = document.createElement("div");
	page.className = "page";

	const header = Header();
	const outdoor = Outdoor();
	const explore = ExploreTheWorld();
	const journal = TheJournal();
	const footer = Footer();

	page.appendChild(header);
	page.appendChild(outdoor);
	page.appendChild(explore);
	page.appendChild(journal);
	page.appendChild(footer);

	return page;
}

