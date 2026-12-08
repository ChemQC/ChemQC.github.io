// initialization

const RESPONSIVE_WIDTH = 1024

let headerWhiteBg = false
let isHeaderCollapsed = true
const collapseBtn = document.getElementById("collapse-btn")
const collapseHeaderItems = document.getElementById("collapsed-header-items")
const themeToggle = document.getElementById("theme-toggle")

themeToggle.addEventListener("click", () => {
    const light = document.documentElement.dataset.theme !== "light"
    document.documentElement.dataset.theme = light ? "light" : "dark"
    try {
        localStorage.setItem("theme", light ? "light" : "dark")
    } catch (error) {}
})



function onHeaderClickOutside(e) {

    if (!collapseHeaderItems.contains(e.target) && !themeToggle.contains(e.target)) {
        toggleHeader()
    }

}


function toggleHeader() {
    if (isHeaderCollapsed) {
        // collapseHeaderItems.classList.remove("max-md:tw-opacity-0")
        collapseHeaderItems.classList.add("opacity-100",)
        collapseHeaderItems.style.width = "60vw"
        collapseBtn.setAttribute("aria-expanded", "true")
        collapseBtn.classList.add("max-lg:tw-fixed")
        isHeaderCollapsed = false

        setTimeout(() => window.addEventListener("click", onHeaderClickOutside), 1)

    } else {
        collapseHeaderItems.classList.remove("opacity-100")
        collapseHeaderItems.style.width = "0vw"
        collapseBtn.setAttribute("aria-expanded", "false")
        collapseBtn.classList.remove("max-lg:tw-fixed")
        isHeaderCollapsed = true
        window.removeEventListener("click", onHeaderClickOutside)

    }
}

function responsive() {
    if (window.innerWidth >= RESPONSIVE_WIDTH) {
        if (!isHeaderCollapsed) toggleHeader()
        collapseHeaderItems.style.width = ""
    }
}

window.addEventListener("resize", responsive)

collapseHeaderItems.addEventListener("click", event => {
    if (window.innerWidth < RESPONSIVE_WIDTH && !isHeaderCollapsed && event.target.closest("a")) {
        toggleHeader()
    }
})


document.querySelectorAll('.faq-accordion').forEach(button => {
    button.addEventListener('click', () => {
        button.setAttribute('aria-expanded', button.getAttribute('aria-expanded') === 'false')
    })
})

// Showcase details are rendered by Astro in the current locale.
const lightbox = document.getElementById('showcase-lightbox')
const lightboxImage = lightbox.querySelector('.lightbox-image')
const lightboxTitle = lightbox.querySelector('#lightbox-title')
const lightboxDescription = lightbox.querySelector('.lightbox-description')

document.querySelectorAll('.showcase-item').forEach(item => {
    item.addEventListener('click', () => {
        const image = item.querySelector('.showcase-image')
        lightboxImage.src = image.src
        lightboxImage.alt = image.alt
        lightboxTitle.textContent = image.alt
        lightboxDescription.textContent = item.querySelector('.showcase-detail').content.textContent
        lightbox.showModal()
    })
})

lightbox.addEventListener('click', event => {
    if (event.target === lightbox) lightbox.close()
})

if (window.gsap && window.ScrollTrigger) {
    /**
     * Animations
     */

    gsap.registerPlugin(ScrollTrigger)


    gsap.to(".reveal-up", {
        opacity: 0,
        y: "100%",
    })

    gsap.to("#dashboard", {
        boxShadow: "0px 15px 25px -5px #7e22ceaa",
        duration: 0.3,
        scrollTrigger: {
            trigger: "#hero-section",
            start: "60% 60%",
            end: "80% 80%",
            // markers: true
        }

    })

    // straightens the slanting image
    gsap.to("#dashboard", {

        scale: 1,
        translateY: 0,
        // translateY: "0%",
        rotateX: "0deg",
        scrollTrigger: {
            trigger: "#hero-section",
            start: window.innerWidth > RESPONSIVE_WIDTH ? "top 95%" : "top 70%",
            end: "bottom bottom",
            scrub: 1,
            // markers: true,
        }

    })

    // ------------- reveal section animations ---------------

    const sections = gsap.utils.toArray("section")

    sections.forEach((sec) => {

        const revealUptimeline = gsap.timeline({paused: true,
                                                scrollTrigger: {
                                                                trigger: sec,
                                                                start: "10% 80%", // top of trigger hits the top of viewport
                                                                end: "20% 90%",
                                                                // markers: true,
                                                                // scrub: 1,
                                                            }})

        revealUptimeline.to(sec.querySelectorAll(".reveal-up"), {
            opacity: 1,
            duration: 0.8,
            y: "0%",
            stagger: 0.2,
        })


    })
}
