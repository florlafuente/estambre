// <estambre-tema>: switcher claro/oscuro. Mejora progresiva: sin JS el elemento
// queda vacío y manda la preferencia del sistema.
// Guarda la elección en localStorage. Para que no parpadee al cargar, la página
// tiene que aplicar data-tema en <html> antes de pintar (ver README).
class EstambreTema extends HTMLElement {
  connectedCallback() {
    const raiz = document.documentElement;
    const claro = this.getAttribute('texto-claro') ?? 'modo claro';
    const oscuro = this.getAttribute('texto-oscuro') ?? 'modo oscuro';
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'e-tema';
    const esOscuro = () =>
      (raiz.dataset.tema ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'oscuro' : 'claro')) === 'oscuro';
    const pintar = () => { boton.textContent = esOscuro() ? claro : oscuro; };
    boton.addEventListener('click', () => {
      raiz.dataset.tema = esOscuro() ? 'claro' : 'oscuro';
      try { localStorage.setItem('tema', raiz.dataset.tema); } catch {}
      pintar();
    });
    pintar();
    this.replaceChildren(boton);
  }
}

if (!customElements.get('estambre-tema')) customElements.define('estambre-tema', EstambreTema);
