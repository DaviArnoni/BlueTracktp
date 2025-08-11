// Variáveis globais
let isMenuOpen = false
let activeSection = "inicio"

// Inicialização quando o DOM estiver carregado
document.addEventListener("DOMContentLoaded", () => {
  initializeNavigation()
  initializeFAQ()
  initializeForm()
  initializeScrollDetection()
})

// Navegação
function initializeNavigation() {
  const navToggle = document.getElementById("navToggle")
  const navMobile = document.getElementById("navMobile")
  const navLinks = document.querySelectorAll("[data-section]")

  // Toggle do menu mobile
  navToggle.addEventListener("click", () => {
    isMenuOpen = !isMenuOpen
    navMobile.classList.toggle("active", isMenuOpen)

    // Animação do hambúrguer
    const hamburgers = navToggle.querySelectorAll(".hamburger")
    hamburgers.forEach((line, index) => {
      if (isMenuOpen) {
        if (index === 0) line.style.transform = "rotate(45deg) translate(5px, 5px)"
        if (index === 1) line.style.opacity = "0"
        if (index === 2) line.style.transform = "rotate(-45deg) translate(7px, -6px)"
      } else {
        line.style.transform = "none"
        line.style.opacity = "1"
      }
    })
  })

  // Scroll suave para seções
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      const sectionId = this.getAttribute("data-section")
      scrollToSection(sectionId)
    })
  })
}

// Função de scroll suave
function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId)
  if (element) {
    const headerHeight = document.querySelector(".header").offsetHeight
    const elementPosition = element.offsetTop - headerHeight

    window.scrollTo({
      top: elementPosition,
      behavior: "smooth",
    })

    // Fechar menu mobile se estiver aberto
    if (isMenuOpen) {
      const navMobile = document.getElementById("navMobile")
      const navToggle = document.getElementById("navToggle")

      isMenuOpen = false
      navMobile.classList.remove("active")

      // Reset hambúrguer
      const hamburgers = navToggle.querySelectorAll(".hamburger")
      hamburgers.forEach((line) => {
        line.style.transform = "none"
        line.style.opacity = "1"
      })
    }
  }
}

// Detecção de seção ativa no scroll
function initializeScrollDetection() {
  window.addEventListener("scroll", () => {
    const sections = ["inicio", "atendimento", "faq"]
    const scrollPosition = window.scrollY + 100

    for (const section of sections) {
      const element = document.getElementById(section)
      if (element) {
        const offsetTop = element.offsetTop
        const offsetHeight = element.offsetHeight

        if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
          if (activeSection !== section) {
            activeSection = section
            updateActiveNavLink(section)
          }
          break
        }
      }
    }
  })
}

// Atualizar link ativo na navegação
function updateActiveNavLink(sectionId) {
  const navLinks = document.querySelectorAll(".nav-link")
  navLinks.forEach((link) => {
    link.classList.remove("active")
    if (link.getAttribute("data-section") === sectionId) {
      link.classList.add("active")
    }
  })
}

// FAQ
function initializeFAQ() {
  const faqItems = document.querySelectorAll(".faq-item")

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question")

    question.addEventListener("click", () => {
      const isActive = item.classList.contains("active")

      // Fechar todos os outros itens
      faqItems.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.classList.remove("active")
        }
      })

      // Toggle do item atual
      item.classList.toggle("active", !isActive)
    })
  })
}

// Formulário de contato
function initializeForm() {
  const form = document.getElementById("contactForm")

  form.addEventListener("submit", (e) => {
    e.preventDefault()

    // Simular envio do formulário
    const formData = new FormData(form)
    const data = Object.fromEntries(formData)

    // Validação básica
    if (!data.name || !data.email || !data.phone) {
      alert("Por favor, preencha todos os campos obrigatórios.")
      return
    }

    // Simular sucesso
    alert("Formulário enviado com sucesso! Entraremos em contato em breve.")
    form.reset()
  })
}

// Smooth scroll para navegadores que não suportam
function smoothScrollPolyfill() {
  if (!("scrollBehavior" in document.documentElement.style)) {
    const script = document.createElement("script")
    script.src = "https://cdn.jsdelivr.net/gh/cferdinandi/smooth-scroll@15.0.0/dist/smooth-scroll.polyfills.min.js"
    document.head.appendChild(script)
  }
}

// Executar polyfill se necessário
smoothScrollPolyfill()
