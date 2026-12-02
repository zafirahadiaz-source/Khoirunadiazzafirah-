// =========================
// HELPER: REDUCED MOTION
// =========================

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// =========================
// THEME TOGGLE (LOCALSTORAGE)
// =========================

const THEME_STORAGE_KEY = "portfolio-theme";
const themeToggle = document.querySelector("#theme-toggle");

function applyTheme(theme) {
    const isLight = theme === "light";

    if (isLight) {
        document.documentElement.setAttribute("data-theme", "light");
    } else {
        document.documentElement.removeAttribute("data-theme");
    }

    if (themeToggle) {
        const icon = themeToggle.querySelector("i");
        themeToggle.setAttribute("aria-pressed", String(isLight));
        themeToggle.setAttribute(
            "aria-label",
            isLight ? "Aktifkan mode gelap" : "Aktifkan mode terang"
        );
        if (icon) {
            icon.className = isLight ? "bx bx-moon" : "bx bx-sun";
        }
    }
}

function getInitialTheme() {
    try {
        const saved = localStorage.getItem(THEME_STORAGE_KEY);
        if (saved === "light" || saved === "dark") return saved;
    } catch (error) {
        // Ignore storage errors in restricted environments
    }
    return document.documentElement.getAttribute("data-theme") === "light"
        ? "light"
        : "dark";
}

applyTheme(getInitialTheme());

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const currentIsLight =
            document.documentElement.getAttribute("data-theme") === "light";
        const nextTheme = currentIsLight ? "dark" : "light";
        applyTheme(nextTheme);
        try {
            localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
        } catch (error) {
            // Ignore storage errors
        }
    });
}


// =========================
// HAMBURGER MENU
// =========================

const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelectorAll(".navbar a");

function setMenuOpen(isOpen) {
    if (!menuIcon || !navbar) return;

    const icon = menuIcon.querySelector("i");
    navbar.classList.toggle("active", isOpen);
    menuIcon.setAttribute("aria-expanded", String(isOpen));
    menuIcon.setAttribute(
        "aria-label",
        isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
    );

    if (icon) {
        icon.className = isOpen ? "bx bx-x" : "bx bx-menu";
    }
}

if (menuIcon && navbar) {
    menuIcon.addEventListener("click", () => {
        const isOpen = !navbar.classList.contains("active");
        setMenuOpen(isOpen);
    });
}

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        setMenuOpen(false);
    });
});

document.addEventListener("click", (event) => {
    if (!navbar || !menuIcon || !navbar.classList.contains("active")) return;

    if (!navbar.contains(event.target) && !menuIcon.contains(event.target)) {
        setMenuOpen(false);
    }
});


// =========================
// STICKY HEADER & SCROLL PROGRESS
// =========================

const header = document.querySelector(".header");
const scrollProgress = document.querySelector("#scroll-progress");

function updateOnScroll() {
    const scrollY = window.scrollY;

    if (header) {
        header.classList.toggle("sticky", scrollY > 30);
    }

    if (scrollProgress) {
        const docHeight =
            document.documentElement.scrollHeight - window.innerHeight;
        const progress =
            docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
        scrollProgress.style.width = `${progress}%`;
    }
}

let scrollScheduled = false;
window.addEventListener(
    "scroll",
    () => {
        if (scrollScheduled) return;
        scrollScheduled = true;
        requestAnimationFrame(() => {
            updateOnScroll();
            scrollScheduled = false;
        });
    },
    { passive: true }
);

updateOnScroll();


// =========================
// INTERACTIVE TYPING ANIMATION
// =========================

const typingRole = document.querySelector("#typing-role");

if (typingRole) {
    const roleText = typingRole.textContent.trim();
    const cursor = document.createElement("span");
    cursor.className = "typing-cursor";
    cursor.setAttribute("aria-hidden", "true");

    let typingTimer = null;

    function runTypingAnimation() {
        if (prefersReducedMotion) {
            typingRole.textContent = roleText;
            return;
        }

        clearTimeout(typingTimer);
        typingRole.textContent = "";
        typingRole.appendChild(cursor);

        let index = 0;

        function typeNext() {
            if (index < roleText.length) {
                cursor.before(document.createTextNode(roleText.charAt(index)));
                index += 1;
                typingTimer = setTimeout(typeNext, 65);
            }
        }

        typingTimer = setTimeout(typeNext, 220);
    }

    typingRole.style.cursor = "pointer";
    typingRole.title = roleText;
    typingRole.addEventListener("click", runTypingAnimation);

    runTypingAnimation();
}


// =========================
// SCROLL REVEAL ANIMATION
// =========================

function initScrollReveal() {
    const immediateTargets = [
        { selector: ".home-content", extraClass: "reveal-left", delay: 0 },
        { selector: ".home-img", extraClass: "reveal-right", delay: 0.12 },
        { selector: ".page-top .heading", extraClass: "", delay: 0 },
        { selector: ".about-img", extraClass: "reveal-left", delay: 0.08 },
        { selector: ".about-content", extraClass: "reveal-right", delay: 0.14 },
    ];

    immediateTargets.forEach(({ selector, extraClass, delay }) => {
        document.querySelectorAll(selector).forEach((el) => {
            el.classList.add("js-reveal");
            if (extraClass) el.classList.add(extraClass);
            el.style.setProperty("--reveal-delay", `${delay}s`);

            if (prefersReducedMotion) {
                el.classList.add("is-visible");
            } else {
                requestAnimationFrame(() => {
                    requestAnimationFrame(() => el.classList.add("is-visible"));
                });
            }
        });
    });

    const scrollSelectors = [
        ".overview-card",
        ".skill-card",
        ".portfolio-box",
        ".cert-card",
        ".achievement-item",
    ];

    const elementsToObserve = [];

    scrollSelectors.forEach((selector) => {
        document.querySelectorAll(selector).forEach((el, index) => {
            el.classList.add("js-reveal");
            el.style.setProperty("--reveal-delay", `${(index % 4) * 0.08}s`);
            elementsToObserve.push(el);
        });
    });

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
        elementsToObserve.forEach((el) => el.classList.add("is-visible"));
        return;
    }

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    obs.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -30px 0px",
        }
    );

    elementsToObserve.forEach((el) => observer.observe(el));
}

initScrollReveal();


// =========================
// PROJECT CATEGORY FILTER
// =========================

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".portfolio-box");
const filterCount = document.querySelector("#filter-count");

if (filterButtons.length > 0 && projectCards.length > 0) {
    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const filter = button.getAttribute("data-filter") || "all";

            filterButtons.forEach((btn) => {
                const isActive = btn === button;
                btn.classList.toggle("active", isActive);
                btn.setAttribute("aria-pressed", String(isActive));
            });

            let visibleCount = 0;

            projectCards.forEach((card) => {
                const category = card.getAttribute("data-category");
                const shouldShow = filter === "all" || category === filter;

                card.classList.toggle("is-hidden", !shouldShow);
                if (shouldShow) {
                    card.classList.add("is-visible");
                    visibleCount += 1;
                }
            });

            if (filterCount) {
                filterCount.textContent =
                    `Menampilkan ${visibleCount} dari ${projectCards.length} proyek`;
            }
        });
    });
}


// =========================
// 3D TILT & SPOTLIGHT ON PORTFOLIO CARDS
// =========================

const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

if (hasFinePointer && !prefersReducedMotion && projectCards.length > 0) {
    projectCards.forEach((card) => {
        card.addEventListener("mousemove", (event) => {
            const rect = card.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);

            const rotateY = (x / rect.width - 0.5) * 9;
            const rotateX = (0.5 - y / rect.height) * 9;

            card.style.transform =
                `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "";
        });
    });
}


// =========================
// BUTTON RIPPLE EFFECT
// =========================

document.querySelectorAll(".btn, .social-media a").forEach((el) => {
    el.addEventListener("click", (event) => {
        if (prefersReducedMotion) return;

        const rect = el.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const ripple = document.createElement("span");

        ripple.className = "ripple";
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
        ripple.style.top = `${event.clientY - rect.top - size / 2}px`;

        el.appendChild(ripple);
        ripple.addEventListener("animationend", () => ripple.remove());
    });
});


// =========================
// INTERACTIVE PROJECT MODAL
// =========================

const projectModal = document.querySelector("#project-modal");
const modalImg = document.querySelector("#modal-img");
const modalCategory = document.querySelector("#modal-category");
const modalTitle = document.querySelector("#modal-title");
const modalDesc = document.querySelector("#modal-desc");
const modalClose = document.querySelector("#modal-close");
let lastFocusedElement = null;

function openProjectModal(card) {
    if (!projectModal || !modalImg || !modalTitle || !modalDesc) return;

    lastFocusedElement = document.activeElement;

    const img = card.querySelector("img");
    const title = card.querySelector(".portfolio-layer h3");
    const desc = card.querySelector(".portfolio-layer p");
    const categoryLabel = card.getAttribute("data-category-label") || "";

    if (img) {
        modalImg.src = img.getAttribute("src") || "";
        modalImg.alt = img.getAttribute("alt") || "";
    }
    if (modalCategory) {
        modalCategory.textContent = categoryLabel;
    }
    modalTitle.textContent = title ? title.textContent.trim() : "";
    modalDesc.textContent = desc ? desc.textContent.trim() : "";

    projectModal.classList.add("open");
    projectModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    if (modalClose) modalClose.focus();
}

function closeProjectModal() {
    if (!projectModal || !projectModal.classList.contains("open")) return;

    projectModal.classList.remove("open");
    projectModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
    }
}

projectCards.forEach((card) => {
    card.addEventListener("click", () => {
        openProjectModal(card);
    });
});

if (modalClose) {
    modalClose.addEventListener("click", closeProjectModal);
}

if (projectModal) {
    projectModal.addEventListener("click", (event) => {
        if (event.target === projectModal) {
            closeProjectModal();
        }
    });
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeProjectModal();
        setMenuOpen(false);
    }
});


// =========================
// CONTACT FORM VALIDATION
// =========================

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const charCount = document.querySelector("#char-count");
let statusTimer = null;

if (contactForm) {
    const nameInput = contactForm.querySelector("#contact-name");
    const emailInput = contactForm.querySelector("#contact-email");
    const subjectInput = contactForm.querySelector("#contact-subject");
    const messageInput = contactForm.querySelector("#contact-message");

    const validators = [
        {
            input: nameInput,
            errorEl: contactForm.querySelector("#error-name"),
            validate: (val) => {
                if (!val) return "Nama lengkap wajib diisi.";
                if (val.length < 3) return "Nama lengkap minimal 3 karakter.";
                return "";
            },
        },
        {
            input: emailInput,
            errorEl: contactForm.querySelector("#error-email"),
            validate: (val) => {
                if (!val) return "Alamat email wajib diisi.";
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) {
                    return "Format alamat email tidak valid (contoh: nama@email.com).";
                }
                return "";
            },
        },
        {
            input: subjectInput,
            errorEl: contactForm.querySelector("#error-subject"),
            validate: (val) => {
                if (!val) return "Subjek pesan wajib diisi.";
                if (val.length < 3) return "Subjek minimal 3 karakter.";
                return "";
            },
        },
        {
            input: messageInput,
            errorEl: contactForm.querySelector("#error-message"),
            validate: (val) => {
                if (!val) return "Pesan wajib diisi.";
                if (val.length < 10) return "Pesan minimal 10 karakter agar jelas.";
                return "";
            },
        },
    ];

    function validateField({ input, errorEl, validate }) {
        if (!input || !errorEl) return true;
        const message = validate(input.value.trim());
        errorEl.textContent = message;
        input.classList.toggle("input-invalid", Boolean(message));
        input.setAttribute("aria-invalid", String(Boolean(message)));
        return !message;
    }

    validators.forEach((field) => {
        if (!field.input) return;

        field.input.addEventListener("blur", () => {
            validateField(field);
        });

        field.input.addEventListener("input", () => {
            if (field.input.classList.contains("input-invalid")) {
                validateField(field);
            }
        });
    });

    if (messageInput && charCount) {
        const updateCharCount = () => {
            charCount.textContent = `${messageInput.value.length} / 500`;
        };
        messageInput.addEventListener("input", updateCharCount);
        updateCharCount();
    }

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        let firstInvalid = null;
        let allValid = true;

        validators.forEach((field) => {
            const isValid = validateField(field);
            if (!isValid) {
                allValid = false;
                if (!firstInvalid && field.input) {
                    firstInvalid = field.input;
                }
            }
        });

        if (!allValid) {
            if (formStatus) {
                formStatus.textContent = "";
                formStatus.classList.remove("show");
            }
            if (firstInvalid) firstInvalid.focus();
            return;
        }

        contactForm.reset();
        validators.forEach(({ input, errorEl }) => {
            if (input) {
                input.classList.remove("input-invalid");
                input.setAttribute("aria-invalid", "false");
            }
            if (errorEl) errorEl.textContent = "";
        });
        if (charCount) charCount.textContent = "0 / 500";

        if (formStatus) {
            clearTimeout(statusTimer);
            formStatus.textContent =
                "Pesan berhasil diisi! Terima kasih telah menghubungi.";
            formStatus.classList.add("show");

            statusTimer = setTimeout(() => {
                formStatus.classList.remove("show");
            }, 5000);
        }
    });
                                 });
