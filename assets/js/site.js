// Nav toggle, footer year, scroll reveal and tile spotlight
(function () {
	document.documentElement.classList.add("js");

	var toggle = document.querySelector(".nav-toggle");
	var links = document.getElementById("nav-links");
	if (toggle && links) {
		toggle.addEventListener("click", function () {
			var open = links.classList.toggle("open");
			toggle.setAttribute("aria-expanded", open ? "true" : "false");
		});
	}

	var year = document.getElementById("year");
	if (year) year.textContent = new Date().getFullYear();

	var items = document.querySelectorAll(".reveal");
	if ("IntersectionObserver" in window) {
		var io = new IntersectionObserver(
			function (entries) {
				entries.forEach(function (e) {
					if (e.isIntersecting) {
						e.target.classList.add("in");
						io.unobserve(e.target);
					}
				});
			},
			{ rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
		);
		items.forEach(function (el) { io.observe(el); });
	} else {
		items.forEach(function (el) { el.classList.add("in"); });
	}

	document.querySelectorAll(".tile").forEach(function (tile) {
		tile.addEventListener("pointermove", function (ev) {
			var r = tile.getBoundingClientRect();
			tile.style.setProperty("--mx", ev.clientX - r.left + "px");
			tile.style.setProperty("--my", ev.clientY - r.top + "px");
		});
	});
})();
