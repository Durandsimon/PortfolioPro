class CustomAccordeon extends HTMLElement {
  connectedCallback() {
    if (this._initialized) return;
    this._initialized = true;

    const text = this.getAttribute("text") || "";
    const icon = this.getAttribute("icon") || "expand_more";
    const body = this.innerHTML;

    this.classList.add("accordion", "is-closed");
    this.innerHTML = `
      <button type="button" class="button accordion-header" aria-expanded="false">
        <span>${text}</span>
        <span class="material-symbols-outlined" aria-hidden="true">${icon}</span>
      </button>
      <div class="accordion-content" hidden>${body}</div>
    `;

    this._header = this.querySelector(".accordion-header");
    this._content = this.querySelector(".accordion-content");

    this._onToggle = () => {
      const willOpen = this._content.hidden;
      this._content.hidden = !willOpen;
      this.classList.toggle("is-closed", !willOpen);
      this._header.setAttribute("aria-expanded", String(willOpen));
    };

    this._header.addEventListener("click", this._onToggle);
  }

  disconnectedCallback() {
    if (this._header && this._onToggle) {
      this._header.removeEventListener("click", this._onToggle);
    }
  }
}

if (!customElements.get("custom-accordeon")) {
  customElements.define("custom-accordeon", CustomAccordeon);
}