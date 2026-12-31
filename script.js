
/* =====================================
   SRIDATTA KASHYAP
   INTERACTIVE PORTFOLIO ENGINE
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    // REGISTER GSAP
    if (typeof gsap !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);
    }

    const hasGSAP = typeof gsap !== "undefined";


    // =================================
    // 1. CUSTOM CURSOR
    // =================================

    const cursor = document.querySelector("#cursor");
    const ring = document.querySelector("#cursor-ring");

    const desktop = window.matchMedia("(pointer: fine)").matches;

    if (cursor && ring && desktop) {

        let mouseX = 0;
        let mouseY = 0;

        let ringX = 0;
        let ringY = 0;

        document.addEventListener("mousemove", (e) => {

            mouseX = e.clientX;
            mouseY = e.clientY;

            cursor.style.left = mouseX + "px";
            cursor.style.top = mouseY + "px";

        });

        function animateCursor() {

            ringX += (mouseX - ringX) * 0.13;
            ringY += (mouseY - ringY) * 0.13;

            ring.style.left = ringX + "px";
            ring.style.top = ringY + "px";

            requestAnimationFrame(animateCursor);

        }

        animateCursor();

        document.querySelectorAll("a, .project-card").forEach(item => {

            item.addEventListener("mouseenter", () => {
                document.body.classList.add("cursor-active");
            });

            item.addEventListener("mouseleave", () => {
                document.body.classList.remove("cursor-active");
            });

        });

    }


    // =================================
    // 2. SMOOTH NAVIGATION
    // =================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", (e) => {

            const target = document.querySelector(
                link.getAttribute("href")
            );

            if (target) {

                e.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // =================================
    // 3. GSAP ANIMATIONS
    // =================================

    if (hasGSAP) {

        // HERO INTRO

        const heroTimeline = gsap.timeline({
            defaults: {
                ease: "power3.out"
            }
        });

        heroTimeline
            .from(".hero-top", {
                opacity: 0,
                y: -20,
                duration: 1
            })
            .from(".hero-title", {
                opacity: 0,
                y: 100,
                duration: 1.3
            }, "-=0.5")
            .from(".hero-bottom", {
                opacity: 0,
                y: 35,
                duration: 1
            }, "-=0.7")
            .from(".hero-footer", {
                opacity: 0,
                duration: 1
            }, "-=0.5");


        // TEXT REVEALS

        const revealElements = document.querySelectorAll(
            ".intro-heading, .work-heading, .about-content h2, .contact h2"
        );

        revealElements.forEach(element => {

            gsap.fromTo(element,
                {
                    opacity: 0,
                    y: 65
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1.1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: element,
                        start: "top 85%",
                        once: true
                    }
                }
            );

        });


        // INTRO PARALLAX

        gsap.to(".intro-heading", {
            y: -35,
            ease: "none",
            scrollTrigger: {
                trigger: ".intro",
                start: "top bottom",
                end: "bottom top",
                scrub: 1
            }
        });


        // SECTION LABEL REVEALS

        document.querySelectorAll(".section-label").forEach(label => {

            gsap.from(label, {
                opacity: 0,
                x: -30,
                duration: 1,
                scrollTrigger: {
                    trigger: label,
                    start: "top 90%",
                    once: true
                }
            });

        });


        // PROJECT CARD REVEALS

        gsap.from(".project-card", {
            opacity: 0,
            y: 70,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".gallery-window",
                start: "top 85%",
                once: true
            }
        });


        // =================================
        // 4. HORIZONTAL PROJECT GALLERY
        // =================================

        const gallery = document.querySelector(".gallery-window");
        const track = document.querySelector(".gallery-track");

        const mm = gsap.matchMedia();

        if (gallery && track) {

            // DESKTOP: PINNED HORIZONTAL SCROLL

            mm.add("(min-width: 769px)", () => {

                const getDistance = () => {
                    return Math.max(
                        0,
                        track.scrollWidth - gallery.clientWidth
                    );
                };

                const horizontalTween = gsap.to(track, {
                    x: () => -getDistance(),
                    ease: "none",
                    scrollTrigger: {
                        trigger: gallery,
                        start: "top top",
                        end: () => "+=" + getDistance(),
                        scrub: 1,
                        pin: true,
                        anticipatePin: 1,
                        invalidateOnRefresh: true
                    }
                });

                return () => {
                    horizontalTween.scrollTrigger?.kill();
                    horizontalTween.kill();
                    gsap.set(track, { clearProps: "transform" });
                };

            });


            // MOBILE: NATIVE TOUCH SWIPING

            mm.add("(max-width: 768px)", () => {

                gallery.style.overflowX = "auto";
                gallery.style.overflowY = "hidden";
                gallery.style.webkitOverflowScrolling = "touch";

                track.style.width = "max-content";

                return () => {
                    gallery.style.overflowX = "";
                    gallery.style.overflowY = "";
                    gallery.style.webkitOverflowScrolling = "";
                };

            });

        }


        // =================================
        // 5. ABOUT SECTION REVEAL
        // =================================

        gsap.from(".about-text", {
            opacity: 0,
            x: 45,
            duration: 1.2,
            scrollTrigger: {
                trigger: ".about-content",
                start: "top 80%",
                once: true
            }
        });


        // SKILLS ANIMATION

        gsap.from(".skills span", {
            opacity: 0,
            y: 20,
            stagger: 0.08,
            duration: 0.6,
            scrollTrigger: {
                trigger: ".skills",
                start: "top 90%",
                once: true
            }
        });


        // =================================
        // 6. CONTACT ANIMATION
        // =================================

        gsap.from(".contact-button", {
            opacity: 0,
            y: 30,
            duration: 1,
            scrollTrigger: {
                trigger: ".contact-button",
                start: "top 90%",
                once: true
            }
        });


        // =================================
        // 7. FOOTER ANIMATION
        // =================================

        gsap.from(".footer", {
            opacity: 0,
            y: 30,
            duration: 0.8,
            scrollTrigger: {
                trigger: ".footer",
                start: "top 95%",
                once: true
            }
        });


        // REFRESH SCROLL POSITIONS

        window.addEventListener("load", () => {
            ScrollTrigger.refresh();
        });

    }

    console.log("SK Portfolio — Interactive engine loaded.");

});
