(function () {
    const btn = document.getElementById('menu-btn');
    const menu = document.getElementById('mobile-menu');
    const openClass = 'max-h-[400px]';
    const closedClass = 'max-h-[0px]';

    if (!menu.classList.contains(closedClass)) {
        menu.classList.add(closedClass, 'opacity-0');
    }

    btn.addEventListener('click', () => {
        const isClosed = menu.classList.contains(closedClass);
        if (isClosed) {
            menu.classList.remove(closedClass, 'opacity-0');
            menu.classList.add(openClass, 'opacity-100');
            btn.setAttribute('aria-expanded', 'true');
        } else {
            menu.classList.remove(openClass, 'opacity-100');
            menu.classList.add(closedClass, 'opacity-0');
            btn.setAttribute('aria-expanded', 'false');
        }
    });

    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove(openClass, 'opacity-100');
            menu.classList.add(closedClass, 'opacity-0');
            btn.setAttribute('aria-expanded', 'false');
        });
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768) {
            menu.classList.remove(openClass, 'opacity-100');
            menu.classList.add(closedClass, 'opacity-0');
            btn.setAttribute('aria-expanded', 'false');
        }
    });
})();
