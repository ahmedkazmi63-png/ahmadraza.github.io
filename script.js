/**
 * Interactive Portfolio Controller
 * Syed Muhammad Ahmad Raza | ahmedkazmi63@gmail.com
 */

/* 1. Interactive Particle Network + Mouse Glow & Click Pulse */
(function initInteractiveBackground() {
    const canvas = document.getElementById("bgCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes = [];
    let ripples = [];
    const mouse = { x: null, y: null, radius: 155 };

    function resize() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const count = Math.min(72, Math.max(28, Math.floor((width * height) / 21000)));
        nodes = Array.from({ length: count }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.48,
            vy: (Math.random() - 0.5) * 0.48,
            r: 1.2 + Math.random() * 1.7,
            tint: Math.random() > 0.45 ? "56, 189, 248" : "129, 140, 248"
        }));
    }

    function render() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < nodes.length; i++) {
            const p = nodes[i];
            if (!reduceMotion) {
                p.x += p.vx;
                p.y += p.vy;
                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;
            }

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${p.tint}, 0.65)`;
            ctx.fill();

            for (let j = i + 1; j < nodes.length; j++) {
                const q = nodes[j];
                const dist = Math.hypot(p.x - q.x, p.y - q.y);
                if (dist < 135) {
                    const alpha = (1 - dist / 135) * 0.16;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(q.x, q.y);
                    ctx.strokeStyle = `rgba(148, 163, 184, ${alpha.toFixed(3)})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }

            if (mouse.x !== null && mouse.y !== null) {
                const dist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
                if (dist < mouse.radius) {
                    const alpha = (1 - dist / mouse.radius) * 0.42;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.strokeStyle = `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
                    ctx.lineWidth = 1.1;
                    ctx.stroke();
                }
            }
        }

        // Click ripples
        for (let i = ripples.length - 1; i >= 0; i--) {
            const rp = ripples[i];
            rp.r += 3.2;
            rp.alpha -= 0.015;
            if (rp.alpha <= 0) {
                ripples.splice(i, 1);
                continue;
            }
            ctx.beginPath();
            ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(56, 189, 248, ${rp.alpha.toFixed(3)})`;
            ctx.lineWidth = 1.5;
            ctx.stroke();
        }

        if (!reduceMotion) requestAnimationFrame(render);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    }, { passive: true });
    window.addEventListener("mouseleave", () => {
        mouse.x = null;
        mouse.y = null;
    });
    window.addEventListener("click", (e) => {
        if (!reduceMotion) ripples.push({ x: e.clientX, y: e.clientY, r: 6, alpha: 0.45 });
    });

    resize();
    render();
})();


/* 2. Typewriter Role Rotator */
(function initRoleTypewriter() {
    const el = document.getElementById("typedRole");
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const roles = [
        "AI Engineer Intern · Mediatiz Foundation",
        "RAG & LLM Pipeline Developer",
        "BSCS Student · NUML Islamabad",
        "FastAPI & React.js Builder"
    ];

    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    function tick() {
        const current = roles[roleIdx];
        if (deleting) {
            charIdx -= 1;
            el.textContent = current.slice(0, charIdx);
            if (charIdx <= 0) {
                deleting = false;
                roleIdx = (roleIdx + 1) % roles.length;
                setTimeout(tick, 320);
                return;
            }
            setTimeout(tick, 32);
        } else {
            charIdx += 1;
            el.textContent = current.slice(0, charIdx);
            if (charIdx >= current.length) {
                deleting = true;
                setTimeout(tick, 2200);
                return;
            }
            setTimeout(tick, 55);
        }
    }

    setTimeout(tick, 2200);
})();


/* 3. Card Mouse Spotlight Effect */
(function initCardSpotlights() {
    document.querySelectorAll(".spotlight-card").forEach((card) => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
            card.style.setProperty("--my", `${e.clientY - rect.top}px`);
        });
    });
})();


/* 4. Header, Scroll Progress, Scroll Spy, Floating Top & Mobile Menu */
(function initNavigation() {
    const header = document.getElementById("siteHeader");
    const progress = document.getElementById("scrollProgress");
    const floatTop = document.getElementById("floatTop");
    const navMenu = document.getElementById("navMenu");
    const menuToggle = document.getElementById("menuToggle");
    const links = Array.from(document.querySelectorAll(".nav-link"));
    const sections = Array.from(document.querySelectorAll("main .section"));

    function onScroll() {
        const y = window.scrollY;
        header?.classList.toggle("scrolled", y > 16);
        floatTop?.classList.toggle("visible", y > 480);

        if (progress) {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const pct = docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0;
            progress.style.width = `${pct}%`;
        }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navMenu.classList.toggle("open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        links.forEach((link) => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    const spy = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            links.forEach((link) => link.classList.toggle("active", link.dataset.section === id));
        });
    }, { rootMargin: "-35% 0px -55% 0px" });

    sections.forEach((sec) => spy.observe(sec));
})();


/* 5. Scroll Reveal */
(function initReveal() {
    const items = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
        });
    }, { threshold: 0.1 });

    items.forEach((el) => observer.observe(el));
})();


/* 6. Interactive RAG Architecture Drawer & Skill Category Filters */
(function initInteractiveSections() {
    const toggleBtn = document.getElementById("togglePipelineBtn");
    const drawer = document.getElementById("pipelineDrawer");

    toggleBtn?.addEventListener("click", () => {
        if (!drawer) return;
        const willOpen = drawer.hasAttribute("hidden");
        if (willOpen) {
            drawer.removeAttribute("hidden");
            toggleBtn.textContent = "Hide Architecture Flow ▴";
            toggleBtn.setAttribute("aria-expanded", "true");
        } else {
            drawer.setAttribute("hidden", "");
            toggleBtn.textContent = "Show Architecture Flow ▾";
            toggleBtn.setAttribute("aria-expanded", "false");
        }
    });

    const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
    const skillCards = Array.from(document.querySelectorAll("#skillsGrid .skill-card"));

    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const target = btn.dataset.filter;
            filterBtns.forEach((b) => {
                const active = b === btn;
                b.classList.toggle("active", active);
                b.setAttribute("aria-selected", String(active));
            });

            skillCards.forEach((card) => {
                const show = target === "all" || card.dataset.category === target;
                card.classList.toggle("is-hidden", !show);
                if (show) card.classList.add("is-visible");
            });
        });
    });
})();


/* 7. Document Preview Modal (Certificate & Resume PDF) + DP Lightbox */
(function initModals() {
    const docModal = document.getElementById("docModal");
    const docTitle = document.getElementById("docModalTitle");
    const docIframe = document.getElementById("docIframe");
    const docExt = document.getElementById("docExternalLink");
    const docClose = document.getElementById("docModalClose");
    const docBackdrop = document.getElementById("docModalBackdrop");

    function openDocModal(title, url) {
        if (!docModal || !docIframe) return;
        if (docTitle) docTitle.textContent = title;
        if (docExt) docExt.href = url;
        docIframe.src = url;
        docModal.removeAttribute("hidden");
        void docModal.offsetWidth;
        docModal.classList.add("open");
        document.body.style.overflow = "hidden";
        docClose?.focus();
    }

    function closeDocModal() {
        if (!docModal) return;
        docModal.classList.remove("open");
        document.body.style.overflow = "";
        setTimeout(() => {
            docModal.setAttribute("hidden", "");
            if (docIframe) docIframe.src = "";
        }, 280);
    }

    document.getElementById("previewResumeBtn")?.addEventListener("click", () => {
        openDocModal("Syed Muhammad Ahmad Raza — Resume (CV)", "assets/Syed_Muhammad_Ahmad_Raza_Resume.pdf");
    });

    ["heroCertBtn", "openCertModalBtn"].forEach((id) => {
        document.getElementById(id)?.addEventListener("click", () => {
            openDocModal("Mediatiz Foundation — Internship Certificate", "assets/Mediatiz_Internship_Certificate.pdf");
        });
    });

    docClose?.addEventListener("click", closeDocModal);
    docBackdrop?.addEventListener("click", closeDocModal);

    // DP Lightbox
    const dpBtn = document.getElementById("dpBtn");
    const dpImage = dpBtn?.querySelector("img");
    const lightbox = document.getElementById("dpLightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lbClose = document.getElementById("lightboxClose");
    const lbBackdrop = document.getElementById("lightboxBackdrop");

    function openLightbox() {
        if (!dpBtn || !lightbox || dpBtn.classList.contains("no-image") || !dpImage?.getAttribute("src")) return;
        if (lightboxImg) lightboxImg.src = dpImage.src;
        lightbox.removeAttribute("hidden");
        void lightbox.offsetWidth;
        lightbox.classList.add("open");
        document.body.style.overflow = "hidden";
        lbClose?.focus();
    }

    function closeLightbox() {
        if (!lightbox) return;
        lightbox.classList.remove("open");
        document.body.style.overflow = "";
        setTimeout(() => lightbox.setAttribute("hidden", ""), 300);
        dpBtn?.focus();
    }

    dpBtn?.addEventListener("click", openLightbox);
    lbClose?.addEventListener("click", closeLightbox);
    lbBackdrop?.addEventListener("click", closeLightbox);

    document.addEventListener("keydown", (e) => {
        if (e.key !== "Escape") return;
        if (docModal?.classList.contains("open")) closeDocModal();
        if (lightbox?.classList.contains("open")) closeLightbox();
    });
})();


/* 8. Copy Chips, Print Summary CV, Contact Form & Footer Year */
(function initUtilities() {
    const toastEl = document.getElementById("toast");
    let toastTimer = null;

    function showToast(msg) {
        if (!toastEl) return;
        toastEl.textContent = msg;
        toastEl.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2500);
    }

    document.querySelectorAll("[data-copy]").forEach((btn) => {
        btn.addEventListener("click", async () => {
            const val = btn.dataset.copy;
            try {
                await navigator.clipboard.writeText(val);
                showToast(`Copied: ${val}`);
            } catch {
                showToast(val);
            }
        });
    });

    document.getElementById("resumePrintBtn")?.addEventListener("click", () => window.print());

    function getFormValues() {
        return {
            name: document.getElementById("senderName")?.value.trim() || "",
            email: document.getElementById("senderEmail")?.value.trim() || "",
            subject: document.getElementById("msgSubject")?.value.trim() || "",
            body: document.getElementById("msgBody")?.value.trim() || ""
        };
    }

    function buildGmailUrl({ name, email, subject, body }) {
        const fullBody = name || email
            ? `From: ${name} (${email})\n\n${body}`
            : body;
        const params = new URLSearchParams({
            view: "cm",
            fs: "1",
            to: "ahmedkazmi63@gmail.com",
            su: subject || "Portfolio Inquiry",
            body: fullBody
        });
        return `https://mail.google.com/mail/?${params.toString()}`;
    }

    function setFormStatus(type, html) {
        const statusEl = document.getElementById("formStatus");
        if (!statusEl) return;
        statusEl.className = `form-status ${type}`;
        statusEl.innerHTML = html;
        statusEl.removeAttribute("hidden");
    }

    document.getElementById("gmailSendBtn")?.addEventListener("click", () => {
        const vals = getFormValues();
        if (!vals.subject && !vals.body) {
            showToast("Enter a subject or message first");
            document.getElementById("msgSubject")?.focus();
            return;
        }
        window.open(buildGmailUrl(vals), "_blank", "noopener,noreferrer");
        setFormStatus("info", "Opened a pre-filled draft in Gmail Web.");
    });

    document.getElementById("contactForm")?.addEventListener("submit", async (e) => {
        e.preventDefault();
        const vals = getFormValues();
        const submitBtn = document.getElementById("submitMsgBtn");
        const gmailHref = buildGmailUrl(vals);

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = "Sending...";
        }

        try {
            const response = await fetch("https://formsubmit.co/ajax/ahmedkazmi63@gmail.com", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify({
                    name: vals.name,
                    email: vals.email,
                    _replyto: vals.email,
                    _subject: `[Portfolio] ${vals.subject}`,
                    message: vals.body,
                    _captcha: "false"
                })
            });

            const data = await response.json().catch(() => ({}));
            if (response.ok && (data.success === "true" || data.success === true)) {
                showToast("Message sent to ahmedkazmi63@gmail.com");
                setFormStatus(
                    "success",
                    `Message submitted! Note: If this is your first submission via FormSubmit, check <strong>ahmedkazmi63@gmail.com</strong> (including Spam) once to confirm/activate delivery, or <a href="${gmailHref}" target="_blank" rel="noopener noreferrer">open in Gmail Web ↗</a>.`
                );
                e.target.reset();
            } else {
                throw new Error(data.message || "Form service returned an error");
            }
        } catch {
            showToast("Direct send unavailable — use Gmail Web below");
            setFormStatus(
                "error",
                `Direct browser delivery could not complete right now. <a href="${gmailHref}" target="_blank" rel="noopener noreferrer">Click here to send via Gmail Web ↗</a> or email <strong>ahmedkazmi63@gmail.com</strong> directly.`
            );
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = "Send Message";
            }
        }
    });

    const yearEl = document.getElementById("footerYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
