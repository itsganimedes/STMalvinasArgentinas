document.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('nav');
    if (!nav) return;

    const handleScroll = () => {
        const currentScroll = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
        nav.classList.toggle('scrolled', currentScroll > 80);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
});