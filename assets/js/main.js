(function () {
    const languageKey = "gruas-sabino-language";
    const themeKey = "gruas-sabino-theme";
    const root = document.documentElement;
    const language = document.getElementById("language");
    const languageTrigger = document.getElementById("language-trigger");
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    const navbar = document.getElementById("navbar");
    const themeToggle = document.getElementById("theme-toggle");
    const languageFlag = document.getElementById("language-flag");
    const languageCode = document.getElementById("language-code");
    const languageNames = { es:["🇨🇱","ES"], pt:["🇧🇷","PT"], en:["🇬🇧","EN"], de:["🇩🇪","DE"] };
    const whatsappText = {
        es: "Hola, necesito asistencia con mi vehículo.",
        pt: "Olá, preciso de assistência para meu veículo.",
        en: "Hello, I need assistance with my vehicle.",
        de: "Hallo, ich benötige Hilfe mit meinem Fahrzeug."
    };

    function applyLanguage(code) {
        const content = translations[code] || translations.es;
        root.lang = code;
        document.querySelectorAll("[data-i18n]").forEach((element) => {
            const text = content[element.dataset.i18n];
            if (text !== undefined) element.innerHTML = text;
        });
        languageFlag.textContent = languageNames[code][0];
        languageCode.textContent = languageNames[code][1];
        language.querySelectorAll("[data-language]").forEach((button) => button.classList.toggle("selected", button.dataset.language === code));
        localStorage.setItem(languageKey, code);
        document.querySelectorAll('a[href^="https://wa.me/"]').forEach((link) => {
            link.href = `https://wa.me/56961228851?text=${encodeURIComponent(whatsappText[code])}`;
        });
        document.querySelectorAll(".lightbox-close").forEach((button) => {
            button.setAttribute("aria-label", code === "es" ? "Cerrar" : code === "pt" ? "Fechar" : code === "en" ? "Close" : "Schließen");
        });
    }

    languageTrigger.addEventListener("click", () => {
        const open = language.classList.toggle("open");
        languageTrigger.setAttribute("aria-expanded", String(open));
    });
    language.querySelectorAll("[data-language]").forEach((button) => {
        button.addEventListener("click", () => {
            applyLanguage(button.dataset.language);
            language.classList.remove("open");
            languageTrigger.setAttribute("aria-expanded", "false");
        });
    });
    document.addEventListener("click", (event) => {
        if (!language.contains(event.target)) {
            language.classList.remove("open");
            languageTrigger.setAttribute("aria-expanded", "false");
        }
    });

    function applyTheme(theme) {
        document.body.dataset.theme = theme;
        localStorage.setItem(themeKey, theme);
        const icon = themeToggle.querySelector("i");
        icon.className = theme === "light" ? "fa-solid fa-sun" : "fa-solid fa-moon";
        themeToggle.setAttribute("aria-label", theme === "light" ? "Cambiar a modo oscuro" : "Cambiar a modo claro");
    }
    themeToggle.addEventListener("click", () => {
        applyTheme(document.body.dataset.theme === "light" ? "dark" : "light");
    });

    menuToggle.addEventListener("click", () => {
        const open = navLinks.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(open));
        document.body.classList.toggle("menu-open", open);
    });
    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            document.body.classList.remove("menu-open");
        });
    });

    window.addEventListener("scroll", () => {
        navbar.classList.toggle("scrolled", window.scrollY > 20);
    }, { passive: true });

    const sections = [...document.querySelectorAll("main section[id]")];
    const navItems = [...navLinks.querySelectorAll("a")];
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                navItems.forEach((item) => item.classList.toggle("active", item.getAttribute("href") === `#${entry.target.id}`));
            }
        });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((section) => observer.observe(section));

    const revealObserver = new IntersectionObserver((entries, reveal) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                reveal.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

    const photos = [
        ["groupage-car-carrier-sunset.jpg","gallery0"],["blocked-land-rover.jpg","gallery1"],["electric-mercedes-outdoor.jpg","gallery2"],
        ["motorcycle-dirt-bikes.jpg","gallery3"],["battery-jump-start.jpg","gallery4"],["lockout-kit.jpg","gallery5"],
        ["electric-suv-underground.jpg","gallery6"],["blocked-red-dolly.jpg","gallery7"],["tire-change-new.jpg","gallery8"],
        ["groupage-car-carrier-night.jpg","gallery9"],["motorcycle-transport-loaded.jpg","gallery10"],["passenger-blue-mercedes.jpg","gallery11"]
    ];
    const gallery = document.getElementById("gallery-grid");
    photos.forEach(([file], index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "gallery-item";
        button.dataset.index = String(index);
        const image = document.createElement("img");
        image.src = `assets/service-photos/${file}`;
        image.alt = `Operación de Grúas Sabino ${index + 1}`;
        image.loading = "lazy";
        image.width = 600;
        image.height = 420;
        button.append(image);
        gallery.append(button);
    });

    const lightbox = document.getElementById("lightbox");
    const lightboxImage = lightbox.querySelector("img");
    let activePhoto = 0;
    function showPhoto(index) {
        activePhoto = (index + photos.length) % photos.length;
        lightboxImage.src = `assets/service-photos/${photos[activePhoto][0]}`;
        lightboxImage.alt = `Operación de Grúas Sabino ${activePhoto + 1}`;
    }
    gallery.addEventListener("click", (event) => {
        const item = event.target.closest(".gallery-item");
        if (!item) return;
        showPhoto(Number(item.dataset.index));
        lightbox.classList.add("open");
        document.body.classList.add("lightbox-open");
        lightbox.querySelector(".lightbox-close").focus();
    });
    lightbox.querySelector(".lightbox-prev").addEventListener("click", () => showPhoto(activePhoto - 1));
    lightbox.querySelector(".lightbox-next").addEventListener("click", () => showPhoto(activePhoto + 1));
    lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
    function closeLightbox() {
        lightbox.classList.remove("open");
        document.body.classList.remove("lightbox-open");
    }
    document.addEventListener("keydown", (event) => {
        if (!lightbox.classList.contains("open")) return;
        if (event.key === "Escape") closeLightbox();
        if (event.key === "ArrowLeft") showPhoto(activePhoto - 1);
        if (event.key === "ArrowRight") showPhoto(activePhoto + 1);
    });
    const servicePhotos = {
        0:[["blocked-land-rover.jpg","groupage-car-carrier-day.jpg","blocked-service-center.jpg"]],
        1:[["groupage-car-carrier-sunset.jpg","groupage-car-carrier-night.jpg","groupage-car-carrier-day.jpg"]],
        2:[["blocked-land-rover.jpg","blocked-service-center.jpg","blocked-red-dolly.jpg","blocked-volvo-dolly.jpg"]],
        3:[["electric-mercedes-outdoor.jpg","electric-mercedes-suv.jpg"]],
        4:[["electric-suv-underground.jpg"]],
        5:[["motorcycle-transport-loaded.jpg","motorcycle-honda-transport.jpg","motorcycle-ducati-bmw.jpg","motorcycle-gs-loaded.jpg","motorcycle-dirt-bikes.jpg"]],
        6:[["tire-change-new.jpg","tire-change.jpg"]],
        7:[["battery-boost-engine.jpg","battery-jump-start.jpg","battery-test.jpg","battery-analyzer-result.jpg","battery-jump-red-car.jpg"]],
        8:[["lockout-kit.jpg","lockout-night.jpg","lockout-inside.jpg","lockout-day.jpg","lockout-window.jpg","lockout-door.jpg"]]
    };
    const serviceDialog = document.getElementById("service-dialog");
    const serviceDialogTitle = document.getElementById("service-dialog-title");
    const serviceDialogDescription = document.getElementById("service-dialog-description");
    const serviceGallery = document.getElementById("service-dialog-gallery");
    const serviceGalleryCount = document.getElementById("service-gallery-count");
    document.querySelectorAll(".service-card").forEach((card) => {
        card.addEventListener("click", (event) => {
            if (event.target.closest("a")) return;
            const index = Number(card.dataset.serviceIndex);
            const titleKey = `service${index}`;
            const textKey = `service${index}Text`;
            const content = translations[root.lang] || translations.es;
            serviceDialogTitle.textContent = content[titleKey];
            serviceDialogDescription.textContent = content[textKey];
            serviceGallery.replaceChildren();
            const files = servicePhotos[index][0];
            files.forEach((file) => {
                const button = document.createElement("button");
                button.type = "button";
                button.className = "service-dialog-photo";
                button.innerHTML = `<img src="assets/service-photos/${file}" alt="${content[titleKey]}" loading="lazy">`;
                button.addEventListener("click", () => {
                    const indexInPhotos = photos.findIndex(([photo]) => photo === file);
                    showPhoto(indexInPhotos >= 0 ? indexInPhotos : 0);
                    lightbox.classList.add("open");
                    document.body.classList.add("lightbox-open");
                });
                serviceGallery.append(button);
            });
            serviceGalleryCount.textContent = `${files.length} fotos`;
            serviceDialog.showModal();
        });
    });
    serviceDialog.querySelector(".service-dialog-close").addEventListener("click", () => serviceDialog.close());
    serviceDialog.addEventListener("click", (event) => {
        if (event.target === serviceDialog) serviceDialog.close();
    });

    applyTheme(localStorage.getItem(themeKey) || "dark");
    applyLanguage(localStorage.getItem(languageKey) || "es");
})();
