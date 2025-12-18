export function Header() {
	const header = document.createElement("header");

	const nav = document.createElement("nav");

	const navList = document.createElement("ul");

	const links = [
		{ text: "ABOUT", id: "about" },
		{ text: "EXPLORE", id: "explore" },
		{ text: "JOURNAL", id: "journal" },
		{ text: "CONTACT", id: "contact" },
	];

	links.forEach((link) => {
		const li = document.createElement("li");
		const a = document.createElement("a");
		a.href = `#${link.id}`;
		a.textContent = link.text;
		a.addEventListener("click", function (e) {
			e.preventDefault();
			const target = document.getElementById(link.id);
			if (target) {
				const headerHeight = document.querySelector("header").offsetHeight;
				const targetPosition = target.offsetTop - headerHeight;
				window.scrollTo({
					top: targetPosition,
					behavior: "smooth",
				});
			}
		});
		li.appendChild(a);
		navList.appendChild(li);
	});

	nav.appendChild(navList);

	header.appendChild(nav);

	return header;
}
