const main = document.querySelector("main");
const anchors = [...document.querySelectorAll('a[href^="#"]')];

function getTarget(anchor) {
	return document.querySelector(anchor.getAttribute("href"));
}

function findCurrentAnchor() {
	const isAtBottom = main.scrollTop + main.clientHeight >= main.scrollHeight - 1;
	if (isAtBottom) {
		return anchors.at(-1);
	}

	const { top, height } = main.getBoundingClientRect();
	const readingLine = top + height / 3;
	return anchors.findLast((anchor) => getTarget(anchor).getBoundingClientRect().top <= readingLine);
}

function updateActiveAnchor() {
	const current = findCurrentAnchor();
	for (const anchor of anchors) {
		anchor.classList.toggle("active", anchor === current);
	}
}

for (const anchor of anchors) {
	anchor.addEventListener("click", (e) => {
		e.preventDefault();
		const target = getTarget(anchor);
		if (target) {
			target.scrollIntoView({ behavior: "smooth" });
		}
	});
}

let frame;
main.addEventListener("scroll", () => {
	if (frame !== undefined) {
		cancelAnimationFrame(frame);
	}
	frame = requestAnimationFrame(() => {
		updateActiveAnchor();
	});
});
