class NavBar extends HTMLElement {
    connectedCallback() {
        // Resolve o caminho do SVG relativo à raiz do projeto
        const base = this.getAttribute('base') || '';

        this.innerHTML = `
        <div class="fixed animate-slide-up [animation-delay:0.4s] z-50 opacity-0 px-4 top-6 right-0 left-0 flex flex-col items-center">
            <nav class="flex transition-all duration-300 bg-neutral-900/60 w-full max-w-4xl border-white/10 border rounded-full pt-2 pr-3 pb-2 pl-2 shadow-2xl backdrop-blur-xl items-center justify-between">
                <a href="${base}index.html" class="flex items-center gap-3 pl-3">
                    <div class="w-8 h-8 rounded-full bg-gradient-to-br from-fuchsia-500 via-indigo-500 to-cyan-400 flex items-center justify-center text-white font-bricolage text-sm font-semibold">
                        G
                    </div>
                    <span class="font-bricolage text-lg tracking-tight font-medium">Giovani</span>
                </a>
                <div class="hidden md:flex items-center gap-7 text-sm font-medium text-white/60">
                    <a href="${base}index.html#hero" class="hover:text-white transition-colors">Início</a>
                    <a href="${base}index.html#sobre" class="hover:text-white transition-colors">Sobre</a>
                    <a href="${base}projetos.html" class="hover:text-white transition-colors">Projetos</a>
                    <a href="${base}index.html#contato" class="hover:text-white transition-colors">Contato</a>
                </div>
                <a href="${base}index.html#contato" class="hidden md:inline-flex btn-gradient items-center rounded-full p-[3px] text-sm">
                    <span class="btn-gradient-inner rounded-full px-5 py-2.5 flex items-center gap-2">
                        Fale comigo
                        <iconify-icon icon="solar:arrow-right-linear" width="16"></iconify-icon>
                    </span>
                </a>
                <button class="nav-toggle md:hidden flex justify-center items-center w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors" aria-label="Abrir menu">
                    <img class="nav-icon w-4 h-4 transition-all duration-300" src="${base}assets/icone/menu sanduiche.svg" alt="Menu" />
                    <span class="nav-close hidden text-white/80 text-lg leading-none">✕</span>
                </button>
            </nav>
            <div class="nav-mobile hidden w-full max-w-4xl mt-2 rounded-2xl bg-neutral-900 border border-white/10 backdrop-blur-xl shadow-2xl overflow-hidden">
                <div class="flex flex-col p-4 gap-1 text-sm font-medium text-white/60">
                    <a href="${base}index.html#hero" class="nav-mobile-link px-4 py-3 rounded-xl hover:bg-white/5 hover:text-white transition-colors">Início</a>
                    <a href="${base}index.html#sobre" class="nav-mobile-link px-4 py-3 rounded-xl hover:bg-white/5 hover:text-white transition-colors">Sobre</a>
                    <a href="${base}projetos.html" class="nav-mobile-link px-4 py-3 rounded-xl hover:bg-white/5 hover:text-white transition-colors">Projetos</a>
                    <a href="${base}index.html#contato" class="nav-mobile-link px-4 py-3 rounded-xl hover:bg-white/5 hover:text-white transition-colors">Contato</a>
                    <div class="pt-2 mt-1 border-t border-white/10">
                        <a href="${base}index.html#contato" class="nav-mobile-link btn-gradient inline-flex items-center w-full rounded-full p-[3px] text-sm mt-1">
                            <span class="btn-gradient-inner rounded-full px-5 py-2.5 flex items-center gap-2 w-full justify-center">
                                Fale comigo
                                <iconify-icon icon="solar:arrow-right-linear" width="16"></iconify-icon>
                            </span>
                        </a>
                    </div>
                </div>
            </div>
        </div>`;

        const toggle = this.querySelector('.nav-toggle');
        const mobileMenu = this.querySelector('.nav-mobile');
        const navIcon = this.querySelector('.nav-icon');
        const navClose = this.querySelector('.nav-close');

        const close = () => {
            mobileMenu.classList.add('hidden');
            navIcon.classList.remove('hidden');
            navClose.classList.add('hidden');
        };

        toggle.addEventListener('click', () => {
            const isOpen = !mobileMenu.classList.contains('hidden');
            if (isOpen) {
                close();
            } else {
                mobileMenu.classList.remove('hidden');
                navIcon.classList.add('hidden');
                navClose.classList.remove('hidden');
            }
        });

        this.querySelectorAll('.nav-mobile-link').forEach(link => {
            link.addEventListener('click', close);
        });
    }
}

customElements.define('nav-bar', NavBar);
