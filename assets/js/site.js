// Nav toggle, footer year, scroll reveal and header border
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

	var header = document.querySelector(".site-header");
	if (header) {
		var onScroll = function () {
			header.classList.toggle("scrolled", window.scrollY > 8);
		};
		window.addEventListener("scroll", onScroll, { passive: true });
		onScroll();
	}
})();
