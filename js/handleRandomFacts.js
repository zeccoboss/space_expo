const getRandomFacts = async () => {
	try {
		const data = await fetch("json/facts.json");
		return await data.json();
	} catch (error) {
		console.error(error);
		return [];
	}
};

const renderRandomFacts = async () => {
	const factParagraph = document.getElementById("fact-paragraph");
	const generateBtn = document.getElementById("generate-fact-btn");

	const facts = await getRandomFacts(); // array from your json file
	if (!facts.length) return;

	let lastFact = factParagraph.textContent.trim();
	let timerId = null; // lives outside the handler so each click can cancel the previous run

	const pickFact = () => {
		if (facts.length === 1) return facts[0];
		let next;
		do {
			next = facts[Math.floor(Math.random() * facts.length)];
		} while (next === lastFact); // never show the same fact twice in a row
		return next;
	};

	generateBtn.addEventListener("click", () => {
		clearInterval(timerId); // kill any typing that's still running

		const chars = Array.from(pickFact()); // Array.from keeps emojis intact
		lastFact = chars.join("");

		let index = 0;
		factParagraph.textContent = "";
		factParagraph.classList.add("typing");

		timerId = setInterval(() => {
			index++;
			factParagraph.textContent = chars.slice(0, index).join("");

			if (index === chars.length) {
				clearInterval(timerId);
				factParagraph.classList.remove("typing");
			}
		}, 25);
	});
};

export { renderRandomFacts };
