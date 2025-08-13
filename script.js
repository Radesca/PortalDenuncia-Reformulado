document.addEventListener("DOMContentLoaded", () => {
  // Mobile Menu Toggle
  const mobileMenuBtn = document.querySelector(".mobile-menu-btn")
  const body = document.body

  if (mobileMenuBtn) {
    // Create mobile nav if it doesn't exist
    if (!document.querySelector(".mobile-nav")) {
      const mobileNav = document.createElement("div")
      mobileNav.className = "mobile-nav"

      // Clone navigation links
      const navLinks = document.querySelectorAll(".nav-link")
      navLinks.forEach((link) => {
        const mobileLink = link.cloneNode(true)
        mobileNav.appendChild(mobileLink)
      })

      // Add CTA button
      const ctaButton = document.querySelector(".header-cta")
      if (ctaButton) {
        const mobileCta = ctaButton.cloneNode(true)
        mobileCta.style.marginTop = "2rem"
        mobileNav.appendChild(mobileCta)
      }

      document.body.appendChild(mobileNav)
    }

    const mobileNav = document.querySelector(".mobile-nav")

    mobileMenuBtn.addEventListener("click", () => {
      mobileNav.classList.toggle("active")
      body.style.overflow = mobileNav.classList.contains("active") ? "hidden" : ""

      // Animate hamburger menu
      const spans = mobileMenuBtn.querySelectorAll("span")
      if (mobileNav.classList.contains("active")) {
        spans[0].style.transform = "rotate(45deg) translate(5px, 5px)"
        spans[1].style.opacity = "0"
        spans[2].style.transform = "rotate(-45deg) translate(7px, -6px)"
      } else {
        spans[0].style.transform = "none"
        spans[1].style.opacity = "1"
        spans[2].style.transform = "none"
      }
    })

    // Close mobile menu when clicking on links
    const mobileLinks = document.querySelectorAll(".mobile-nav a")
    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("active")
        body.style.overflow = ""

        const spans = mobileMenuBtn.querySelectorAll("span")
        spans[0].style.transform = "none"
        spans[1].style.opacity = "1"
        spans[2].style.transform = "none"
      })
    })
  }

  // Smooth scrolling for anchor links
  const anchorLinks = document.querySelectorAll('a[href^="#"]')
  anchorLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()
      const targetId = this.getAttribute("href")
      const targetElement = document.querySelector(targetId)

      if (targetElement) {
        const headerHeight = document.querySelector(".header").offsetHeight
        const targetPosition = targetElement.offsetTop - headerHeight

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        })
      }
    })
  })

  // Header background on scroll
  const header = document.querySelector(".header")
  let lastScrollY = window.scrollY

  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY

    if (currentScrollY > 100) {
      header.style.backgroundColor = "rgba(255, 255, 255, 0.98)"
      header.style.boxShadow = "0 4px 6px -1px rgba(0, 24, 34, 0.1)"
    } else {
      header.style.backgroundColor = "rgba(255, 255, 255, 0.95)"
      header.style.boxShadow = "none"
    }

    lastScrollY = currentScrollY
  })

  // Intersection Observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  // Observe elements for animation
  const animatedElements = document.querySelectorAll(".feature-card, .benefit-card, .pricing-card, .demo-feature")
  animatedElements.forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(30px)"
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    observer.observe(el)
  })

  // Add floating animation to hero card
  const heroCard = document.querySelector(".hero-card")
  if (heroCard) {
    heroCard.classList.add("float")
  }

  // Add pulse animation to CTA buttons
  const ctaButtons = document.querySelectorAll(".btn-primary")
  ctaButtons.forEach((btn) => {
    btn.addEventListener("mouseenter", function () {
      this.classList.add("pulse")
    })

    btn.addEventListener("mouseleave", function () {
      this.classList.remove("pulse")
    })
  })

  // WhatsApp button pulse animation
  const whatsappBtn = document.querySelector(".whatsapp-button")
  if (whatsappBtn) {
    setInterval(() => {
      whatsappBtn.classList.add("pulse")
      setTimeout(() => {
        whatsappBtn.classList.remove("pulse")
      }, 1000)
    }, 3000)
  }

  // Add loading states to buttons
  const buttons = document.querySelectorAll(".btn")
  buttons.forEach((btn) => {
    btn.addEventListener("click", function () {
      if (this.href && this.href.includes("wa.me")) {
        this.style.opacity = "0.8"
        setTimeout(() => {
          this.style.opacity = "1"
        }, 1000)
      }
    })
  })

  // Lazy loading for images
  const images = document.querySelectorAll("img[data-src]")
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target
        img.src = img.dataset.src
        img.classList.remove("lazy")
        imageObserver.unobserve(img)
      }
    })
  })

  images.forEach((img) => imageObserver.observe(img))

  // Add click tracking for analytics (placeholder)
  const trackableElements = document.querySelectorAll("[data-track]")
  trackableElements.forEach((el) => {
    el.addEventListener("click", function () {
      const action = this.dataset.track
      console.log("Tracking:", action)
      // Add your analytics tracking code here
    })
  })

  // Performance optimization: Debounce scroll events
  function debounce(func, wait) {
    let timeout
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout)
        func(...args)
      }
      clearTimeout(timeout)
      timeout = setTimeout(later, wait)
    }
  }

  // Apply debounce to scroll handler
  const debouncedScrollHandler = debounce(() => {
    // Additional scroll-based functionality can be added here
  }, 100)

  window.addEventListener("scroll", debouncedScrollHandler)

  // Add keyboard navigation support
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      // Close mobile menu if open
      const mobileNav = document.querySelector(".mobile-nav")
      if (mobileNav && mobileNav.classList.contains("active")) {
        mobileNav.classList.remove("active")
        document.body.style.overflow = ""
      }
    }
  })

  // Add focus management for accessibility
  const focusableElements = document.querySelectorAll("a, button, input, textarea, select")
  focusableElements.forEach((el) => {
    el.addEventListener("focus", function () {
      this.style.outline = "2px solid #001822"
      this.style.outlineOffset = "2px"
    })

    el.addEventListener("blur", function () {
      this.style.outline = ""
      this.style.outlineOffset = ""
    })
  })
})

// Função para sanitizar entradas de texto
function sanitizeInput(input) {
  return input.replace(
    /[<>&"']/g,
    (match) =>
      ({
        "<": "&lt;",
        ">": "&gt;",
        "&": "&amp;",
        '"': "&quot;",
        "'": "&#x27;",
      })[match],
  )
}

// Função para validar e enviar o formulário de contato
function validateAndSubmitContact(event) {
  event.preventDefault()

  // Limpar estados de validação anteriores
  const inputs = document.querySelectorAll(
    "#contactForm .form-input, #contactForm .form-textarea, #contactForm .legal-checkbox",
  )
  inputs.forEach((input) => {
    input.classList.remove("is-invalid")
  })

  // Validar campos obrigatórios
  let isValid = true

  const nameInput = document.getElementById("contactName")
  if (!nameInput.checkValidity()) {
    nameInput.classList.add("is-invalid")
    isValid = false
  }

  const emailInput = document.getElementById("contactEmail")
  if (!emailInput.checkValidity()) {
    emailInput.classList.add("is-invalid")
    isValid = false
  }

  const phoneInput = document.getElementById("contactPhone")
  if (!phoneInput.checkValidity()) {
    phoneInput.classList.add("is-invalid")
    isValid = false
  }

  // Validar aceite dos termos
  const acceptTerms = document.getElementById("acceptTerms")
  if (!acceptTerms.checked) {
    acceptTerms.classList.add("is-invalid")
    isValid = false
  }

  // Validar aceite da política de privacidade
  const acceptPrivacy = document.getElementById("acceptPrivacy")
  if (!acceptPrivacy.checked) {
    acceptPrivacy.classList.add("is-invalid")
    isValid = false
  }

  // Verificar reCAPTCHA
  const captchaResponse = window.grecaptcha.getResponse()
  const captchaError = document.getElementById("captcha-error")
  if (captchaResponse.length === 0) {
    captchaError.style.display = "block"
    isValid = false
  } else {
    captchaError.style.display = "none"
  }

  if (isValid) {
    // Sanitizar dados antes de enviar
    const sanitizedName = sanitizeInput(nameInput.value)
    const sanitizedEmail = sanitizeInput(emailInput.value)
    const sanitizedPhone = sanitizeInput(phoneInput.value)
    const sanitizedCompany = sanitizeInput(document.getElementById("contactCompany").value)
    const sanitizedMessage = sanitizeInput(document.getElementById("contactMessage").value)

    // Preparar dados para envio
    const formData = {
      name: sanitizedName,
      email: sanitizedEmail,
      phone: sanitizedPhone,
      company: sanitizedCompany,
      message: sanitizedMessage,
      acceptedTerms: acceptTerms.checked,
      acceptedPrivacy: acceptPrivacy.checked,
      acceptedMarketing: document.getElementById("acceptMarketing").checked,
      type: "contact_form",
      timestamp: new Date().toISOString(),
    }

    // Simular envio (você pode integrar com seu webhook aqui)
    console.log("Dados do formulário:", formData)

    // Mostrar mensagem de sucesso
    alert("Mensagem enviada com sucesso! Entraremos em contato em breve.")

    // Limpar formulário
    document.getElementById("contactForm").reset()

    // Resetar reCAPTCHA
    window.grecaptcha.reset()
  }
}

// Additional utility functions
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  })
}

function copyToClipboard(text) {
  navigator.clipboard
    .writeText(text)
    .then(() => {
      console.log("Text copied to clipboard")
    })
    .catch((err) => {
      console.error("Could not copy text: ", err)
    })
}

// Export functions for potential use in other scripts
window.PortalDenuncias = {
  scrollToTop,
  copyToClipboard,
}
