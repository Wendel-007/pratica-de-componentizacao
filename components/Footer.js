export function Footer() {
	const footer = document.createElement("footer");
	footer.id = "contact";

	const footerContent = document.createElement("div");
	footerContent.className = "footer-content";

	const copyright = document.createElement("p");
	copyright.textContent = "© ALL RIGHTS RESERVED.";

	const footerNav = document.createElement("ul");
	footerNav.className = "footer-nav";

	const links = [
		{ text: "ABOUT", id: "about" },
		{ text: "EXPLORE", id: "explore" },
		{ text: "JOURNAL", id: "journal" },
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
		footerNav.appendChild(li);
	});

	footerContent.appendChild(copyright);
	footerContent.appendChild(footerNav);

	footer.appendChild(footerContent);

	return footer;
}
