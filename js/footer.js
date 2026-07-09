class SiteFooter extends HTMLElement {
    connectedCallback() {
        // Caminho relativo à raiz do projeto (use base="../" em páginas em subpastas)
        const base = this.getAttribute('base') || '';

        this.innerHTML = `
        <!-- Divisor Estilizado -->
        <div class="w-full bg-neutral-950 py-12 flex items-center justify-center relative z-20 overflow-hidden">
            <div class="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-white/10"></div>
            <div class="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-transparent via-fuchsia-500/40 to-transparent w-3/4 mx-auto"></div>
            <div class="relative bg-neutral-950 p-3 border border-white/10 rounded-full flex items-center justify-center shadow-2xl">
                <div class="w-2.5 h-2.5 bg-fuchsia-500 rounded-full shadow-[0_0_15px_rgba(210,245,60,0.6)] animate-pulse"></div>
            </div>
        </div>

        <!-- ============================================================
         FOOTER
         ============================================================ -->
        <footer class="relative bg-neutral-950 text-white overflow-hidden border-t border-white/5">
            <!-- Luz ambiente de fundo -->
            <div class="absolute -top-20 left-1/2 -translate-x-1/2 w-[70vw] h-[300px] bg-fuchsia-950/15 rounded-full blur-[130px] pointer-events-none opacity-40 mix-blend-screen"></div>

            <div class="relative max-w-[90rem] mx-auto px-6 md:px-12 pt-16 md:pt-24 z-10">
                <div class="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-14 md:pb-16">
                    <!-- Marca + tagline -->
                    <div class="md:col-span-5">
                        <a href="${base}index.html#hero" class="flex items-center gap-3 mb-6 w-fit">
                            <div class="w-9 h-9 rounded-full bg-gradient-to-br from-fuchsia-500 via-indigo-500 to-cyan-400 flex items-center justify-center text-white font-bricolage text-sm font-semibold">
                                G
                            </div>
                            <span class="font-bricolage text-xl tracking-tight font-medium">Giovani</span>
                        </a>
                        <p class="text-white/50 leading-relaxed text-sm md:text-base font-light max-w-sm">
                            Desenvolvedor Full Stack &amp; Designer. Construindo produtos digitais ponta a ponta —
                            de sites a SaaS e aplicativos.
                        </p>
                        <div class="flex items-center gap-2 mt-6 text-[10px] font-mono-aurora uppercase tracking-widest text-white/40">
                            <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                            <span>Disponível para novos projetos</span>
                        </div>
                    </div>

                    <!-- Navegação -->
                    <div class="md:col-span-3 md:col-start-7">
                        <span class="block text-[10px] font-mono-aurora uppercase tracking-widest text-white/40 mb-5">Navegação</span>
                        <ul class="space-y-3 text-sm text-white/60">
                            <li><a href="${base}index.html#hero" class="hover:text-white transition-colors inline-flex items-center gap-2 group"><span class="w-0 group-hover:w-4 h-px bg-fuchsia-500 transition-all duration-300"></span>Início</a></li>
                            <li><a href="${base}index.html#sobre" class="hover:text-white transition-colors inline-flex items-center gap-2 group"><span class="w-0 group-hover:w-4 h-px bg-fuchsia-500 transition-all duration-300"></span>Sobre</a></li>
                            <li><a href="${base}projetos.html" class="hover:text-white transition-colors inline-flex items-center gap-2 group"><span class="w-0 group-hover:w-4 h-px bg-fuchsia-500 transition-all duration-300"></span>Projetos</a></li>
                            <li><a href="${base}index.html#contato" class="hover:text-white transition-colors inline-flex items-center gap-2 group"><span class="w-0 group-hover:w-4 h-px bg-fuchsia-500 transition-all duration-300"></span>Contato</a></li>
                        </ul>
                    </div>

                    <!-- Redes / contato -->
                    <div class="md:col-span-3">
                        <span class="block text-[10px] font-mono-aurora uppercase tracking-widest text-white/40 mb-5">Conecte-se</span>
                        <a href="mailto:giovani.giacomettigemeos2@gmail.com" class="group inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors mb-6">
                            <iconify-icon icon="solar:letter-linear" width="16" class="text-fuchsia-400"></iconify-icon>
                            giovani.giacomettigemeos2@gmail.com
                        </a>
                        <div class="flex items-center gap-3">
                            <a href="https://api.whatsapp.com/send/?phone=5513997744613&text=Ol%C3%A1%2C+vi+seu+Portif%C3%B3lio+e+gostaria+de+saber+mais&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" class="w-10 h-10 rounded-xl bg-white/5 ring-1 ring-white/10 flex items-center justify-center text-white/60 hover:text-emerald-400 hover:ring-emerald-500/30 hover:bg-emerald-500/10 transition-all">
                                <iconify-icon icon="ic:baseline-whatsapp" width="20"></iconify-icon>
                            </a>
                            <a href="https://www.instagram.com/giovani_b2/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" class="w-10 h-10 rounded-xl bg-white/5 ring-1 ring-white/10 flex items-center justify-center text-white/60 hover:text-fuchsia-400 hover:ring-fuchsia-500/30 hover:bg-fuchsia-500/10 transition-all">
                                <iconify-icon icon="mdi:instagram" width="20"></iconify-icon>
                            </a>
                            <a href="https://www.linkedin.com/in/giovani-giacometti-598930230/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" class="w-10 h-10 rounded-xl bg-white/5 ring-1 ring-white/10 flex items-center justify-center text-white/60 hover:text-sky-400 hover:ring-sky-500/30 hover:bg-sky-500/10 transition-all">
                                <iconify-icon icon="mdi:linkedin" width="20"></iconify-icon>
                            </a>
                        </div>
                    </div>
                </div>

                <!-- Barra inferior -->
                <div class="border-t border-white/5 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40">
                    <span>© <span class="footer-year">2026</span> Giovani Giacometti. Todos os direitos reservados.</span>
                    <a href="#" class="footer-top group inline-flex items-center gap-2 hover:text-white transition-colors">
                        <span>Voltar ao topo</span>
                        <span class="w-8 h-8 rounded-full bg-white/5 ring-1 ring-white/10 flex items-center justify-center group-hover:bg-white/10 group-hover:-translate-y-0.5 transition-all">
                            <iconify-icon icon="solar:arrow-up-linear" width="16"></iconify-icon>
                        </span>
                    </a>
                </div>
            </div>
        </footer>`;

        // Ano dinâmico
        const yearEl = this.querySelector('.footer-year');
        if (yearEl) yearEl.textContent = new Date().getFullYear();

        // Voltar ao topo (suave, funciona em qualquer página)
        const topBtn = this.querySelector('.footer-top');
        if (topBtn) {
            topBtn.addEventListener('click', (e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
    }
}

customElements.define('site-footer', SiteFooter);
