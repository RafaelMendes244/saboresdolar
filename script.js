// Aguarda o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', function () {

    // ===== NAVEGAÇÃO =====
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // ===== MÁSQUARA DE TELEFONE FORMULARIO =====
    const telefoneInput = document.getElementById('telefone');

    // Função para aplicar a máscara de telefone
    function aplicarMascaraTelefone(telefone) {
        let valor = telefone.value.replace(/\D/g, ''); // Remove tudo que não for número
        if (valor.length <= 2) {
            telefone.value = `(${valor}`;
        } else if (valor.length <= 7) {
            telefone.value = `(${valor.slice(0, 2)}) ${valor.slice(2)}`;
        } else {
            telefone.value = `(${valor.slice(0, 2)}) ${valor.slice(2, 7)}-${valor.slice(7, 11)}`;
        }
    }

    // Aplica a máscara no campo telefone quando o usuário digitar
    if (telefoneInput) {
        telefoneInput.addEventListener('input', function () {
            aplicarMascaraTelefone(telefoneInput);
        });
    }

    // ===== MÁSQUARA DE TELEFONE MODAL =====
    const telefoneInput = document.getElementById('order-telefone');

    // Função para aplicar a máscara de telefone
    function aplicarMascaraTelefone(telefone) {
        let valor = telefone.value.replace(/\D/g, ''); // Remove tudo que não for número
        if (valor.length <= 2) {
            telefone.value = `(${valor}`;
        } else if (valor.length <= 7) {
            telefone.value = `(${valor.slice(0, 2)}) ${valor.slice(2)}`;
        } else {
            telefone.value = `(${valor.slice(0, 2)}) ${valor.slice(2, 7)}-${valor.slice(7, 11)}`;
        }
    }

    // Aplica a máscara no campo telefone quando o usuário digitar
    if (telefoneInput) {
        telefoneInput.addEventListener('input', function () {
            aplicarMascaraTelefone(telefoneInput);
        });
    }

    // Efeito de scroll na navbar
    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Toggle do menu mobile
    navToggle.addEventListener('click', function () {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Fechar menu ao clicar em um link
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');

            // Atualizar link ativo
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Smooth scroll para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80; // Compensar altura da navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===== TABS DO CARDÁPIO =====
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', function () {
            const targetTab = this.getAttribute('data-tab');

            // Remover classe active de todos os botões e conteúdos
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Adicionar classe active ao botão clicado e conteúdo correspondente
            this.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });

    // ===== MODAL DE PEDIDO =====
    const modal = document.getElementById('order-modal');
    const modalClose = document.querySelector('.modal-close');
    const orderButtons = document.querySelectorAll('.btn-order');
    const menuItems = document.querySelectorAll('.menu-item');

    // Abrir modal ao clicar em "Pedir Agora"
    orderButtons.forEach(button => {
        button.addEventListener('click', function (e) {
            e.stopPropagation();
            const menuItem = this.closest('.menu-item');
            const productName = menuItem.getAttribute('data-product');
            const productDescription = menuItem.querySelector('.item-description').textContent;

            // Preencher informações do produto no modal
            document.getElementById('modal-product-name').textContent = productName;
            document.getElementById('modal-product-description').textContent = productDescription;

            // Mostrar modal
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    // Abrir modal ao clicar no item do menu
    menuItems.forEach(item => {
        item.addEventListener('click', function () {
            const productName = this.getAttribute('data-product');
            const productDescription = this.querySelector('.item-description').textContent;

            // Preencher informações do produto no modal
            document.getElementById('modal-product-name').textContent = productName;
            document.getElementById('modal-product-description').textContent = productDescription;

            // Mostrar modal
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    // Fechar modal
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    modalClose.addEventListener('click', closeModal);

    // Fechar modal ao clicar fora dele
    modal.addEventListener('click', function (e) {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Fechar modal com ESC
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // ===== FORMULÁRIOS =====
    const contactForm = document.getElementById('contact-form');
    const orderForm = document.getElementById('order-form');

    // Função para mostrar notificação
    function showNotification(message, type = 'success') {
        // Criar elemento de notificação
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
                <span>${message}</span>
            </div>
        `;

        // Adicionar estilos
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : '#ef4444'};
            color: white;
            padding: 16px 24px;
            border-radius: 12px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.1);
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease-in-out;
            max-width: 400px;
        `;

        document.body.appendChild(notification);

        // Animar entrada
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Remover após 5 segundos
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 5000);
    }

    // Manipular envio do formulário de contato
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const formData = new FormData(this);
            const data = Object.fromEntries(formData);

            // Validação básica
            if (!data.nome || !data.email || !data.telefone) {
                showNotification('Por favor, preencha todos os campos obrigatórios.', 'error');
                return;
            }

            // Criar mensagem para WhatsApp
            let message = `*Nova mensagem de contato:*%0A%0A`;
            message += `*Nome:* ${data.nome}%0A`;
            message += `*Email:* ${data.email}%0A`;
            message += `*Telefone:* ${data.telefone}%0A`;
            message += `*Produto de interesse:* ${data.produto || 'Não especificado'}%0A`;
            message += `*Mensagem:* ${data.mensagem || 'Nenhuma mensagem adicional'}`;

            // Redirecionar para WhatsApp
            window.open(`https://wa.me/5583991348169?text=${message}`, '_blank');

            showNotification('Redirecionando para WhatsApp para completar seu contato');
            this.reset();
        });
    }

    // Manipular envio do formulário de pedido
    if (orderForm) {
        orderForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            const productName = document.getElementById('modal-product-name').textContent;

            // Validação básica
            if (!data.nome || !data.email || !data.telefone || !data.quantidade) {
                showNotification('Por favor, preencha todos os campos obrigatórios.', 'error');
                return;
            }

            // Criar mensagem para WhatsApp
            let message = `*NOVO PEDIDO - Sabores do Lar*%0A%0A`;
            message += `*Produto:* ${productName}%0A`;
            message += `*Quantidade:* ${data.quantidade}%0A%0A`;
            message += `*Dados do cliente:*%0A`;
            message += `Nome: ${data.nome}%0A`;
            message += `Telefone: ${data.telefone}%0A`;
            message += `Email: ${data.email}%0A`;
            message += `Observações: ${data.observacoes || 'Nenhuma'}`;

            // Redirecionar para WhatsApp
            window.open(`https://wa.me/5583991348169?text=${message}`, '_blank');

            showNotification('Redirecionando para WhatsApp para confirmar seu pedido');
            this.reset();
            closeModal();
        });
    }

    // ===== ANIMAÇÕES DE SCROLL =====
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);

    // Observar elementos para animação
    document.querySelectorAll('.menu-item, .contact-method, .feature-item, .stat-item').forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });

    // ===== EFEITOS VISUAIS =====

    // Parallax suave no hero
    window.addEventListener('scroll', function () {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        }
    });

    // Contador animado para estatísticas
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);

        function updateCounter() {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start) + '+';
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target + '+';
            }
        }

        updateCounter();
    }

    // Observar estatísticas para animação de contador
    const statsObserver = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const number = entry.target.querySelector('.stat-number');
                const target = parseInt(number.textContent);
                animateCounter(number, target);
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-item').forEach(stat => {
        statsObserver.observe(stat);
    });

    // ===== MELHORIAS DE UX =====

    // Preloader simples
    window.addEventListener('load', function () {
        document.body.classList.add('loaded');
    });

    // Lazy loading para imagens
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function (entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // Melhorar acessibilidade do teclado
    document.addEventListener('keydown', function (e) {
        // Navegação por tab mais visível
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });

    document.addEventListener('mousedown', function () {
        document.body.classList.remove('keyboard-navigation');
    });

    // ===== INTEGRAÇÃO COM WHATSAPP =====

    // Atualizar links do WhatsApp com informações do produto
    function updateWhatsAppLink(productName = '') {
        const whatsappLinks = document.querySelectorAll('a[href*="wa.me"]');
        const baseMessage = 'Olá! Gostaria de fazer um pedido na Sabores do Lar.';
        const productMessage = productName ? ` Tenho interesse em: ${productName}` : '';
        const fullMessage = encodeURIComponent(baseMessage + productMessage);

        whatsappLinks.forEach(link => {
            const baseUrl = link.href.split('?')[0];
            link.href = `${baseUrl}?text=${fullMessage}`;
        });
    }

    // Atualizar link do WhatsApp quando um produto for selecionado
    orderButtons.forEach(button => {
        button.addEventListener('click', function () {
            const productName = this.closest('.menu-item').getAttribute('data-product');
            updateWhatsAppLink(productName);
        });
    });

    // ===== PERFORMANCE =====

    // Debounce para eventos de scroll
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Aplicar debounce aos eventos de scroll
    const debouncedScrollHandler = debounce(function () {
        // ScrollSpy
        const sections = document.querySelectorAll("section[id]");
        let currentSectionId = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100; // compensar altura da navbar
            const sectionHeight = section.offsetHeight;

            if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute("id");
            }
        });

        // Atualizar os links ativos
        navLinks.forEach(link => {
            link.classList.remove("active");
            const href = link.getAttribute("href").replace("#", "");
            if (href === currentSectionId) {
                link.classList.add("active");
            }
        });

    }, 10);

    window.addEventListener('scroll', debouncedScrollHandler);

    // ===== EASTER EGGS =====

    // Konami Code para efeito especial
    let konamiCode = [];
    const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA

    document.addEventListener('keydown', function (e) {
        konamiCode.push(e.keyCode);
        if (konamiCode.length > konamiSequence.length) {
            konamiCode.shift();
        }

        if (konamiCode.join(',') === konamiSequence.join(',')) {
            // Efeito especial
            document.body.style.animation = 'rainbow 2s infinite';
            showNotification('🎉 Código secreto ativado! Você ganhou 10% de desconto!');
            konamiCode = [];
        }
    });

    // Adicionar CSS para o efeito rainbow
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rainbow {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
        }
        
        .keyboard-navigation *:focus {
            outline: 3px solid var(--primary-color) !important;
            outline-offset: 2px !important;
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 12px;
        }
        
        .lazy {
            opacity: 0;
            transition: opacity 0.3s;
        }
        
        .lazy.loaded {
            opacity: 1;
        }
    `;
    document.head.appendChild(style);

    console.log('🍰 Sabores do Lar - Website carregado com sucesso!');
    console.log('💡 Dica: Tente o código Konami para uma surpresa!');
});
