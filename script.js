const menuButton = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

if (menuButton && mainNav) {
    const closeMenu = () => {
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Abrir menu');
        mainNav.classList.remove('is-open');
    };

    menuButton.addEventListener('click', () => {
        const willOpen = menuButton.getAttribute('aria-expanded') !== 'true';
        menuButton.setAttribute('aria-expanded', String(willOpen));
        menuButton.setAttribute('aria-label', willOpen ? 'Fechar menu' : 'Abrir menu');
        mainNav.classList.toggle('is-open', willOpen);
    });

    mainNav.addEventListener('click', event => {
        if (event.target.closest('a')) closeMenu();
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 820) closeMenu();
    });
}

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px' });
    revealItems.forEach(item => revealObserver.observe(item));
} else {
    revealItems.forEach(item => item.classList.add('is-visible'));
}

document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const answer = document.getElementById(question.getAttribute('aria-controls'));
        if (!answer) return;
        const open = question.getAttribute('aria-expanded') !== 'true';
        question.setAttribute('aria-expanded', String(open));
        answer.classList.toggle('is-open', open);
    });
});

const blogFilters = document.querySelectorAll('.blog-filter');
const blogCards = document.querySelectorAll('.editorial-section .post-card');

blogFilters.forEach(button => {
    button.addEventListener('click', () => {
        const selectedFilter = button.dataset.filter;

        blogFilters.forEach(filterButton => {
            const isSelected = filterButton === button;
            filterButton.classList.toggle('is-active', isSelected);
            filterButton.setAttribute('aria-pressed', String(isSelected));
        });

        blogCards.forEach(card => {
            const categories = (card.dataset.category || '').split(' ');
            const shouldShow = selectedFilter === 'todos' || categories.includes(selectedFilter);
            card.hidden = !shouldShow;

            if (shouldShow) {
                card.classList.remove('filter-pop');
                requestAnimationFrame(() => card.classList.add('filter-pop'));
            }
        });
    });
});
