const currentPage = window.location.pathname.split("/").pop();

const navItems = [
  { name: "Home", link: "index.html" },
  { name: "About", link: "about.html" },
  { name: "Kontakt", link: "kontakt.html" },
  { name: "Produkte", link: "produkte.html" },
  { name: "Blog", link: "blog.html" },
  { name: "FAQ", link: "faq.html" },
  { name: "Support", link: "support.html" }
];

const navHTML = `
<nav class="navbar">
  <div class="logo">MY SITE</div>

  <div class="nav-actions">
    <button class="menu-toggle" id="menuToggle" type="button" aria-label="Menue oeffnen">
      ☰
    </button>
  </div>

  <ul class="nav-links" id="navLinks">
    ${navItems.map(item => `
      <li>
        <a href="${item.link}" class="${currentPage === item.link ? 'active' : ''}">
          ${item.name}
        </a>
      </li>
    `).join('')}
  </ul>
</nav>
`;

document.getElementById("nav").innerHTML = navHTML;
