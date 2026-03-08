// // Navigation mobile toggle
// const navToggle = document.getElementById("nav-toggle")
// const navMenu = document.getElementById("nav-menu")

// navToggle.addEventListener("click", () => {
//   navMenu.classList.toggle("active")
//   navToggle.classList.toggle("active")
// })

// // Fermer le menu mobile lors du clic sur un lien
// document.querySelectorAll(".nav-link").forEach((link) => {
//   link.addEventListener("click", () => {
//     navMenu.classList.remove("active")
//     navToggle.classList.remove("active")
//   })
// })

// // Navigation scrolling effect
// const navbar = document.getElementById("navbar")

// window.addEventListener("scroll", () => {
//   if (window.scrollY > 50) {
//     navbar.classList.add("scrolled")
//   } else {
//     navbar.classList.remove("scrolled")
//   }
// })

// // Smooth scrolling pour les liens d'ancrage
// document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
//   anchor.addEventListener("click", function (e) {
//     e.preventDefault()
//     const target = document.querySelector(this.getAttribute("href"))
//     if (target) {
//       const offsetTop = target.offsetTop - 70 // Hauteur de la navbar
//       window.scrollTo({
//         top: offsetTop,
//         behavior: "smooth",
//       })
//     }
//   })
// })

// // Animation au scroll
// const observerOptions = {
//   threshold: 0.1,
//   rootMargin: "0px 0px -50px 0px",
// }

// const observer = new IntersectionObserver((entries) => {
//   entries.forEach((entry) => {
//     if (entry.isIntersecting) {
//       entry.target.classList.add("fade-in-up")
//     }
//   })
// }, observerOptions)

// // Observer les éléments à animer
// document.querySelectorAll(".skill-category, .project-card, .stat, .contact-item").forEach((el) => {
//   observer.observe(el)
// })

// // Animation des statistiques (compteur)
// const animateStats = () => {
//   const stats = document.querySelectorAll(".stat-number")

//   stats.forEach((stat) => {
//     const target = Number.parseInt(stat.textContent)
//     const increment = target / 100
//     let current = 0

//     const updateStat = () => {
//       if (current < target) {
//         current += increment
//         stat.textContent =
//           Math.ceil(current) + (stat.textContent.includes("+") ? "+" : "") + (stat.textContent.includes("%") ? "%" : "")
//         requestAnimationFrame(updateStat)
//       } else {
//         stat.textContent =
//           target + (stat.textContent.includes("+") ? "+" : "") + (stat.textContent.includes("%") ? "%" : "")
//       }
//     }

//     updateStat()
//   })
// }

// // Observer pour les statistiques
// const statsObserver = new IntersectionObserver(
//   (entries) => {
//     entries.forEach((entry) => {
//       if (entry.isIntersecting) {
//         animateStats()
//         statsObserver.unobserve(entry.target)
//       }
//     })
//   },
//   { threshold: 0.5 },
// )

// const aboutSection = document.querySelector(".about")
// if (aboutSection) {
//   statsObserver.observe(aboutSection)
// }

// // Gestion du formulaire de contact
// const contactForm = document.getElementById("contact-form")

// contactForm.addEventListener("submit", (e) => {
//   e.preventDefault()

//   // Récupération des données du formulaire
//   const formData = new FormData(contactForm)
//   const name = formData.get("name")
//   const email = formData.get("email")
//   const subject = formData.get("subject")
//   const message = formData.get("message")

//   // Simulation d'envoi (remplacer par votre logique d'envoi)
//   showNotification("Message envoyé avec succès! Je vous répondrai bientôt.", "success")

//   // Reset du formulaire
//   contactForm.reset()
// })

// // Fonction pour afficher les notifications
// function showNotification(message, type = "info") {
//   // Créer l'élément de notification
//   const notification = document.createElement("div")
//   notification.className = `notification notification-${type}`
//   notification.textContent = message

//   // Styles pour la notification
//   Object.assign(notification.style, {
//     position: "fixed",
//     top: "20px",
//     right: "20px",
//     padding: "1rem 1.5rem",
//     borderRadius: "10px",
//     color: "white",
//     fontWeight: "500",
//     zIndex: "10000",
//     transform: "translateX(400px)",
//     transition: "transform 0.3s ease",
//     maxWidth: "300px",
//   })

//   // Couleur selon le type
//   if (type === "success") {
//     notification.style.background = "linear-gradient(135deg, #4CAF50, #45a049)"
//   } else if (type === "error") {
//     notification.style.background = "linear-gradient(135deg, #f44336, #da190b)"
//   } else {
//     notification.style.background = "linear-gradient(135deg, #2196F3, #0b7dda)"
//   }

//   // Ajouter au DOM
//   document.body.appendChild(notification)

//   // Animation d'entrée
//   setTimeout(() => {
//     notification.style.transform = "translateX(0)"
//   }, 100)

//   // Suppression automatique
//   setTimeout(() => {
//     notification.style.transform = "translateX(400px)"
//     setTimeout(() => {
//       document.body.removeChild(notification)
//     }, 300)
//   }, 4000)
// }


// // Effet de parallaxe léger pour le hero
// window.addEventListener("scroll", () => {
//   const scrolled = window.pageYOffset
//   const hero = document.querySelector(".hero")
//   if (hero) {
//     hero.style.transform = `translateY(${scrolled * 0.5}px)`
//   }
// })

// // Animation des compétences au hover
// document.querySelectorAll(".skill-item").forEach((skill) => {
//   skill.addEventListener("mouseenter", () => {
//     skill.style.transform = "scale(1.05) rotateY(5deg)"
//   })

//   skill.addEventListener("mouseleave", () => {
//     skill.style.transform = "scale(1) rotateY(0deg)"
//   })
// })

// // Effet de typing pour le titre principal
// const heroTitle = document.querySelector(".hero-title")
// if (heroTitle) {
//   const text = heroTitle.innerHTML
//   heroTitle.innerHTML = ""

//   let i = 0
//   const typeWriter = () => {
//     if (i < text.length) {
//       heroTitle.innerHTML += text.charAt(i)
//       i++
//       setTimeout(typeWriter, 50)
//     }
//   }

//   // Démarrer l'animation après un court délai
//   setTimeout(typeWriter, 1000)
// }

// // Gestion des liens de projets (simulation)
// document.querySelectorAll(".project-link").forEach((link) => {
//   link.addEventListener("click", (e) => {
//     e.preventDefault()
//     const isGithub = link.querySelector(".fa-github")
//     const message = isGithub ? "Redirection vers GitHub..." : "Ouverture du projet en direct..."
//     showNotification(message, "info")
//   })
// })

// // Animation des éléments au scroll avec délai
// const animateOnScroll = () => {
//   const elements = document.querySelectorAll(".skill-category, .project-card, .stat")

//   elements.forEach((element, index) => {
//     const elementTop = element.getBoundingClientRect().top
//     const elementVisible = 150

//     if (elementTop < window.innerHeight - elementVisible) {
//       setTimeout(() => {
//         element.classList.add("fade-in-up")
//       }, index * 100)
//     }
//   })
// }

// window.addEventListener("scroll", animateOnScroll)

// // Initialisation
// document.addEventListener("DOMContentLoaded", () => {
//   // Ajouter une classe pour les animations CSS
//   document.body.classList.add("loaded")

//   // Animation initiale du hero
//   setTimeout(() => {
//     document.querySelector(".hero-content").classList.add("fade-in-up")
//   }, 500)
// })

// // Gestion du thème (optionnel - pour une future fonctionnalité)
// const toggleTheme = () => {
//   document.body.classList.toggle("dark-theme")
//   localStorage.setItem("theme", document.body.classList.contains("dark-theme") ? "dark" : "light")
// }

// // Restaurer le thème sauvegardé
// const savedTheme = localStorage.getItem("theme")
// if (savedTheme === "dark") {
//   document.body.classList.add("dark-theme")
// }

// // Animation spéciale pour les compétences
// const animateSkills = () => {
//   const skillItems = document.querySelectorAll(".skill-item")

//   skillItems.forEach((item, index) => {
//     setTimeout(() => {
//       item.classList.add("animate")
//     }, index * 50)
//   })
// }

// // Observer pour les compétences avec animation spéciale
// const skillsObserver = new IntersectionObserver(
//   (entries) => {
//     entries.forEach((entry) => {
//       if (entry.isIntersecting) {
//         animateSkills()
//         skillsObserver.unobserve(entry.target)
//       }
//     })
//   },
//   { threshold: 0.3 },
// )

// const skillsSection = document.querySelector(".skills")
// if (skillsSection) {
//   skillsObserver.observe(skillsSection)
// }

// // Effet de hover amélioré pour les compétences
// document.querySelectorAll(".skill-item").forEach((skill) => {
//   skill.addEventListener("mouseenter", () => {
//     // Ajouter un effet de pulsation
//     skill.style.animation = "pulse 0.6s ease-in-out"
//   })

//   skill.addEventListener("mouseleave", () => {
//     skill.style.animation = ""
//   })

//   // Effet de clic
//   skill.addEventListener("click", () => {
//     const skillName = skill.querySelector("span").textContent
//     showNotification(`Compétence sélectionnée: ${skillName}`, "info")
//   })
// })

// // Animation de pulsation CSS
// const pulseKeyframes = `
//   @keyframes pulse {
//     0% { transform: scale(1); }
//     50% { transform: scale(1.05); }
//     100% { transform: scale(1); }
//   }
// `

// // Ajouter les keyframes au document
// const styleSheet = document.createElement("style")
// styleSheet.textContent = pulseKeyframes
// document.head.appendChild(styleSheet)

// // Filtre des compétences (fonctionnalité bonus)
// const createSkillFilter = () => {
//   const skillsContainer = document.querySelector(".skills .container")
//   const filterContainer = document.createElement("div")
//   filterContainer.className = "skill-filter"
//   filterContainer.innerHTML = `
//     <div class="filter-buttons">
//       <button class="filter-btn active" data-filter="all">Toutes</button>
//       <button class="filter-btn" data-filter="frontend">Frontend</button>
//       <button class="filter-btn" data-filter="backend">Backend</button>
//       <button class="filter-btn" data-filter="database">Base de données</button>
//       <button class="filter-btn" data-filter="tools">Outils</button>
//       <button class="filter-btn" data-filter="design">Design</button>
//     </div>
//   `

//   // Insérer avant la grille des compétences
//   const skillsGrid = document.querySelector(".skills-grid")
//   skillsContainer.insertBefore(filterContainer, skillsGrid)

//   // Styles pour les boutons de filtre
//   const filterStyles = `
//     .skill-filter {
//       margin-bottom: 2rem;
//       text-align: center;
//     }
    
//     .filter-buttons {
//       display: flex;
//       justify-content: center;
//       flex-wrap: wrap;
//       gap: 0.5rem;
//       margin-bottom: 1rem;
//     }
    
//     .filter-btn {
//       padding: 0.5rem 1rem;
//       border: 2px solid var(--primary-color);
//       background: transparent;
//       color: var(--primary-color);
//       border-radius: 25px;
//       cursor: pointer;
//       transition: all 0.3s ease;
//       font-weight: 500;
//     }
    
//     .filter-btn:hover,
//     .filter-btn.active {
//       background: var(--gradient);
//       color: white;
//       transform: translateY(-2px);
//     }
    
//     @media (max-width: 768px) {
//       .filter-buttons {
//         justify-content: center;
//       }
      
//       .filter-btn {
//         padding: 0.4rem 0.8rem;
//         font-size: 0.9rem;
//       }
//     }
//   `

//   const filterStyleSheet = document.createElement("style")
//   filterStyleSheet.textContent = filterStyles
//   document.head.appendChild(filterStyleSheet)

//   // Logique de filtrage
//   const filterButtons = document.querySelectorAll(".filter-btn")
//   const skillCategories = document.querySelectorAll(".skill-category")

//   filterButtons.forEach((btn) => {
//     btn.addEventListener("click", () => {
//       // Retirer la classe active de tous les boutons
//       filterButtons.forEach((b) => b.classList.remove("active"))
//       // Ajouter la classe active au bouton cliqué
//       btn.classList.add("active")

//       const filter = btn.dataset.filter

//       skillCategories.forEach((category, index) => {
//         if (filter === "all") {
//           category.style.display = "block"
//           setTimeout(() => {
//             category.style.opacity = "1"
//             category.style.transform = "translateY(0)"
//           }, index * 100)
//         } else {
//           const categoryMap = {
//             frontend: 0,
//             backend: 1,
//             database: 2,
//             tools: 3,
//             design: 4,
//           }

//           if (index === categoryMap[filter]) {
//             category.style.display = "block"
//             category.style.opacity = "1"
//             category.style.transform = "translateY(0)"
//           } else {
//             category.style.opacity = "0"
//             category.style.transform = "translateY(20px)"
//             setTimeout(() => {
//               category.style.display = "none"
//             }, 300)
//           }
//         }
//       })
//     })
//   })
// }

// // Initialiser le filtre des compétences
// document.addEventListener("DOMContentLoaded", () => {
//   setTimeout(createSkillFilter, 1000)
// })


// Navigation mobile toggle
const navToggle = document.getElementById("nav-toggle")
const navMenu = document.getElementById("nav-menu")

navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active")
  navToggle.classList.toggle("active")
})

// Fermer le menu mobile lors du clic sur un lien
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active")
    navToggle.classList.remove("active")
  })
})

// Navigation scrolling effect
const navbar = document.getElementById("navbar")

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled")
  } else {
    navbar.classList.remove("scrolled")
  }
})

// Smooth scrolling pour les liens d'ancrage
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      const offsetTop = target.offsetTop - 70 // Hauteur de la navbar
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      })
    }
  })
})

// Animation au scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("fade-in-up")
    }
  })
}, observerOptions)


// Observer les éléments à animer
document.querySelectorAll(".skill-category, .project-card, .stat, .contact-item").forEach((el) => {
  observer.observe(el)
})

// Animation des statistiques (compteur)
const animateStats = () => {
  const stats = document.querySelectorAll(".stat-number")

  stats.forEach((stat) => {
    const target = Number.parseInt(stat.textContent)
    const increment = target / 100
    let current = 0

    const updateStat = () => {
      if (current < target) {
        current += increment
        stat.textContent =
          Math.ceil(current) + (stat.textContent.includes("+") ? "+" : "") + (stat.textContent.includes("%") ? "%" : "")
        requestAnimationFrame(updateStat)
      } else {
        stat.textContent =
          target + (stat.textContent.includes("+") ? "+" : "") + (stat.textContent.includes("%") ? "%" : "")
      }
    }

    updateStat()
  })
}

// Observer pour les statistiques
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateStats()
        statsObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.5 },
)

const aboutSection = document.querySelector(".about")
if (aboutSection) {
  statsObserver.observe(aboutSection)
}

// Gestion du formulaire de contact
const contactForm = document.getElementById("contact-form")

contactForm.addEventListener("submit", (e) => {
  e.preventDefault()

  // Récupération des données du formulaire
  const formData = new FormData(contactForm)
  const name = formData.get("name")
  const email = formData.get("email")
  const subject = formData.get("subject")
  const message = formData.get("message")

  // Simulation d'envoi (remplacer par votre logique d'envoi)
  showNotification("Message envoyé avec succès! Je vous répondrai bientôt.", "success")

  // Reset du formulaire
  contactForm.reset()
})

// Fonction pour afficher les notifications
function showNotification(message, type = "info") {
  // Créer l'élément de notification
  const notification = document.createElement("div")
  notification.className = `notification notification-${type}`
  notification.textContent = message

  // Styles pour la notification
  Object.assign(notification.style, {
    position: "fixed",
    top: "20px",
    right: "20px",
    padding: "1rem 1.5rem",
    borderRadius: "10px",
    color: "white",
    fontWeight: "500",
    zIndex: "10000",
    transform: "translateX(400px)",
    transition: "transform 0.3s ease",
    maxWidth: "300px",
  })

  // Couleur selon le type
  if (type === "success") {
    notification.style.background = "linear-gradient(135deg, #4CAF50, #45a049)"
  } else if (type === "error") {
    notification.style.background = "linear-gradient(135deg, #f44336, #da190b)"
  } else {
    notification.style.background = "linear-gradient(135deg, #2196F3, #0b7dda)"
  }

  // Ajouter au DOM
  document.body.appendChild(notification)

  // Animation d'entrée
  setTimeout(() => {
    notification.style.transform = "translateX(0)"
  }, 100)

  // Suppression automatique
  setTimeout(() => {
    notification.style.transform = "translateX(400px)"
    setTimeout(() => {
      document.body.removeChild(notification)
    }, 300)
  }, 4000)
}


// // Effet de parallaxe léger pour le hero
// window.addEventListener("scroll", () => {
//   const scrolled = window.pageYOffset
//   const hero = document.querySelector(".hero")
//   if (hero) {
//     hero.style.transform = `translateY(${scrolled * 0.5}px)`
//   }
// })


// Animation des compétences au hover
document.querySelectorAll(".skill-item").forEach((skill) => {
  skill.addEventListener("mouseenter", () => {
    skill.style.transform = "scale(1.05) rotateY(5deg)"
  })

  skill.addEventListener("mouseleave", () => {
    skill.style.transform = "scale(1) rotateY(0deg)"
  })
})


// Gestion des liens de projets (simulation)
document.querySelectorAll(".project-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault()
    const isGithub = link.querySelector(".fa-github")
    const message = isGithub ? "Redirection vers GitHub..." : "Ouverture du projet en direct..."
    showNotification(message, "info")
  })
})

// Animation des éléments au scroll avec délai
const animateOnScroll = () => {
  const elements = document.querySelectorAll(".skill-category, .project-card, .stat")

  elements.forEach((element, index) => {
    const elementTop = element.getBoundingClientRect().top
    const elementVisible = 150

    if (elementTop < window.innerHeight - elementVisible) {
      setTimeout(() => {
        element.classList.add("fade-in-up")
      }, index * 100)
    }
  })
}

window.addEventListener("scroll", animateOnScroll)

// Initialisation
document.addEventListener("DOMContentLoaded", () => {
  // Ajouter une classe pour les animations CSS
  document.body.classList.add("loaded")

  // Animation initiale du hero
  setTimeout(() => {
    document.querySelector(".hero-content").classList.add("fade-in-up")
  }, 500)
})

// Gestion du thème (optionnel - pour une future fonctionnalité)
const toggleTheme = () => {
  document.body.classList.toggle("dark-theme")
  localStorage.setItem("theme", document.body.classList.contains("dark-theme") ? "dark" : "light")
}


// Restaurer le thème sauvegardé
const savedTheme = localStorage.getItem("theme")
if (savedTheme === "dark") {
  document.body.classList.add("dark-theme")
}

// Animation spéciale pour les compétences
const animateSkills = () => {
  const skillItems = document.querySelectorAll(".skill-item")

  skillItems.forEach((item, index) => {
    setTimeout(() => {
      item.classList.add("animate")
    }, index * 50)
  })
}

// Observer pour les compétences avec animation spéciale
const skillsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateSkills()
        skillsObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.3 },
)

const skillsSection = document.querySelector(".skills")
if (skillsSection) {
  skillsObserver.observe(skillsSection)
}

// Effet de hover amélioré pour les compétences
document.querySelectorAll(".skill-item").forEach((skill) => {


  skill.addEventListener("mouseleave", () => {
    skill.style.animation = ""
  })

  // Effet de clic
  skill.addEventListener("click", () => {
    const skillName = skill.querySelector("span").textContent
    showNotification(`Compétence sélectionnée: ${skillName}`, "info")
  })
})

//Animation de pulsation CSS
const pulseKeyframes = `
  @keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.05); }
    100% { transform: scale(1); }
  }
`

// Ajouter les keyframes au document
const styleSheet = document.createElement("style")
styleSheet.textContent = pulseKeyframes
document.head.appendChild(styleSheet)

// Filtre des compétences (fonctionnalité bonus)
const createSkillFilter = () => {
  const skillsContainer = document.querySelector(".skills .container")
  const filterContainer = document.createElement("div")
  filterContainer.className = "skill-filter"
  filterContainer.innerHTML = `
    <div class="filter-buttons">
      <button class="filter-btn active" data-filter="all">Toutes</button>
      <button class="filter-btn" data-filter="frontend">Frontend</button>
      <button class="filter-btn" data-filter="backend">Backend</button>
      <button class="filter-btn" data-filter="database">Base de données</button>
      <button class="filter-btn" data-filter="tools">Outils</button>
      <button class="filter-btn" data-filter="design">Design</button>
    </div>
  `

  // Insérer avant la grille des compétences
  const skillsGrid = document.querySelector(".skills-grid")
  skillsContainer.insertBefore(filterContainer, skillsGrid)

  // Styles pour les boutons de filtre
  const filterStyles = `
    .skill-filter {
      margin-bottom: 2rem;
      text-align: center;
    }
    
    .filter-buttons {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-bottom: 1rem;
    }
    
    .filter-btn {
      padding: 0.5rem 1rem;
      border: 2px solid var(--primary-color);
      background: transparent;
      color: var(--primary-color);
      border-radius: 25px;
      cursor: pointer;
      transition: all 0.3s ease;
      font-weight: 500;
    }
    
    .filter-btn:hover,
    .filter-btn.active {
      background: var(--gradient);
      color: white;
      transform: translateY(-2px);
    }
    
    @media (max-width: 768px) {
      .filter-buttons {
        justify-content: center;
      }
      
      .filter-btn {
        padding: 0.4rem 0.8rem;
        font-size: 0.9rem;
      }
    }
  `

  const filterStyleSheet = document.createElement("style")
  filterStyleSheet.textContent = filterStyles
  document.head.appendChild(filterStyleSheet)

  // Logique de filtrage
  const filterButtons = document.querySelectorAll(".filter-btn")
  const skillCategories = document.querySelectorAll(".skill-category")

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Retirer la classe active de tous les boutons
      filterButtons.forEach((b) => b.classList.remove("active"))
      // Ajouter la classe active au bouton cliqué
      btn.classList.add("active")

      const filter = btn.dataset.filter

      skillCategories.forEach((category, index) => {
        if (filter === "all") {
          category.style.display = "block"
          setTimeout(() => {
            category.style.opacity = "1"
            category.style.transform = "translateY(0)"
          }, index * 100)
        } else {
          const categoryMap = {
            frontend: 0,
            backend: 1,
            database: 2,
            tools: 3,
            design: 4,
          }

          if (index === categoryMap[filter]) {
            category.style.display = "block"
            category.style.opacity = "1"
            category.style.transform = "translateY(0)"
          } else {
            category.style.opacity = "0"
            category.style.transform = "translateY(20px)"
            setTimeout(() => {
              category.style.display = "none"
            }, 300)
          }
        }
      })
    })
  })
}

// Initialiser le filtre des compétences
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(createSkillFilter, 1000)
})