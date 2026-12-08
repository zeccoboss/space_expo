const getPlanets = async () => {
	try {
		const data = await fetch("json/planets.json");
		return await data.json();
	} catch (error) {
		console.error(error);
		return [];
	}
};
const renderPlanets = async () => {
	const planetSlides = document.getElementById("planet-content");
	const planets = await getPlanets();

	planetSlides.innerHTML = planets
		.map(
			(planet, index) => `
			<li class="planet_card" id="planet-${planet.name}-${index}">
				<figure class="planet_img_wrapper">
					<img
						src="${planet.image}"
						alt="${planet.name}"
						class="planet_img"
						width="200"
						height="250"
						loading="lazy"
					/>
				</figure>
				<h3 class="planet_name">${planet.name}</h3>
				<small class="planet_fact">${planet.fact}</small>
			</li>`,
		)
		.join("");
};

export { renderPlanets };
