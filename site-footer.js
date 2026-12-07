class SiteFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <footer class="site-footer">
        <div class="site-footer__inner">
          <div class="site-footer__contact">
            <a class="site-footer__name" href="index.html">&copy; 2026 Lara Alves</a>
          </div>
          <nav class="site-footer__socials" aria-label="Redes sociais">
            <a href="https://www.instagram.com/seuusuario/" aria-label="Instagram" title="Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.5-3a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z" />
              </svg>
            </a>
            <a href="https://www.behance.net/laraalvese1" aria-label="Behance" title="Behance">Bē</a>
            <a href="https://www.linkedin.com/mwlite/profile/in/lara-alves-84646a441/?lipi=urn%3Ali%3Apage%3Ap_mwlite_job_home%3BWm1l%2F5KVTzawrhWoDEqJKA%3D%3D" aria-label="LinkedIn" title="LinkedIn">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M5.2 3a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4ZM3.3 9h3.8v12H3.3V9Zm6.2 0h3.6v1.65h.05A3.95 3.95 0 0 1 16.7 8.7c4 0 4.7 2.63 4.7 6.05V21h-3.8v-5.54c0-1.32-.02-3.02-1.84-3.02-1.84 0-2.12 1.43-2.12 2.92V21H9.5V9Z" />
              </svg>
            </a>
          </nav>
          <a class="site-footer__top" href="#page-top" aria-label="Voltar ao topo" title="Voltar ao topo">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M12 4 4.5 11.5l1.4 1.4 5.1-5.1V20h2V7.8l5.1 5.1 1.4-1.4L12 4Z" />
            </svg>
          </a>
        </div>
      </footer>
    `;

    this.querySelector(".site-footer__top").addEventListener("click", (event) => {
      event.preventDefault();
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }
}

customElements.define("site-footer", SiteFooter);
