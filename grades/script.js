document.addEventListener('DOMContentLoaded', () => {

    // --- Navbar: show the bottom rule once the page has scrolled ---
    const navbar = document.getElementById('navbar');
    if (navbar) {
        const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 40);
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    // --- Mobile menu toggle ---
    const mobileToggle = document.querySelector('.nav-mobile-toggle');
    const menuParts = document.querySelectorAll('.nav-links, .nav-actions');
    const setMenu = (open) => {
        menuParts.forEach(el => el.classList.toggle('open', open));
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', String(open));
    };
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            setMenu(mobileToggle.getAttribute('aria-expanded') !== 'true');
        });
    }

    // --- Smooth scrolling for anchor links ---
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const target = document.querySelector(targetId);
            if (!target) return;
            e.preventDefault();
            setMenu(false);
            target.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
            history.replaceState(null, '', targetId);
        });
    });

    // --- Dark mode comparison: one frame, one switch ---
    const dm = document.getElementById('dm');
    if (dm) {
        const control = dm.querySelector('.dm-control');
        const toggle = dm.querySelector('.dm-switch');
        const label = dm.querySelector('.dm-label');
        const captions = {
            dark: dm.querySelector('.dm-dark figcaption').textContent,
            light: dm.querySelector('.dm-light figcaption').textContent,
        };
        const set = (dark) => {
            dm.dataset.mode = dark ? 'dark' : 'light';
            toggle.setAttribute('aria-checked', String(dark));
            label.textContent = dark ? captions.dark : captions.light;
        };
        dm.classList.add('is-live');
        control.hidden = false;
        set(true);
        toggle.addEventListener('click', () => set(toggle.getAttribute('aria-checked') !== 'true'));
    }


    // --- Werkzeuge: Tabs statt langer Liste ---
    const tools = document.getElementById('tools');
    if (tools) {
        const items = Array.from(tools.querySelectorAll('.tool'));
        const tabs = document.createElement('div');
        tabs.className = 'tool-tabs';
        tabs.setAttribute('role', 'tablist');
        const pick = (i) => items.forEach((item, j) => {
            item.classList.toggle('is-active', i === j);
            tabs.children[j].setAttribute('aria-selected', String(i === j));
        });
        items.forEach((item, i) => {
            const tab = document.createElement('button');
            tab.type = 'button';
            tab.className = 'tool-tab';
            tab.setAttribute('role', 'tab');
            tab.innerHTML = item.querySelector('h3 svg').outerHTML;
            tab.append(item.dataset.title);
            tab.addEventListener('click', () => pick(i));
            tabs.append(tab);
        });
        tools.prepend(tabs);
        tools.classList.add('is-tabs');
        pick(0);
    }

    // --- Themes: Theme und hell/dunkel wählen ---
    const gallery = document.getElementById('theme-gallery');
    if (gallery) {
        const controls = gallery.querySelector('.theme-controls');
        const img = gallery.querySelector('.theme-stage img');
        const sw = gallery.querySelector('.dm-switch');
        const label = gallery.querySelector('.dm-label');
        const show = () => {
            const theme = gallery.dataset.theme;
            const dark = gallery.dataset.mode === 'dark';
            const chip = gallery.querySelector('.theme-chip[data-theme="' + theme + '"]');
            gallery.querySelectorAll('.theme-chip').forEach((c) => c.setAttribute('aria-checked', String(c === chip)));
            sw.setAttribute('aria-checked', String(dark));
            label.textContent = dark ? 'Dunkel' : 'Hell';
            img.classList.add('is-loading');
            img.onload = () => img.classList.remove('is-loading');
            img.src = 'images/v4/theme-' + theme + '-' + (dark ? 'dark' : 'light') + '.webp?v=4';
            img.alt = chip.textContent.trim() + ', ' + (dark ? 'dunkel' : 'hell');
        };
        controls.hidden = false;
        gallery.querySelectorAll('.theme-chip').forEach((chip) => chip.addEventListener('click', () => { gallery.dataset.theme = chip.dataset.theme; show(); }));
        sw.addEventListener('click', () => { gallery.dataset.mode = gallery.dataset.mode === 'dark' ? 'light' : 'dark'; show(); });
    }

    // --- FAQ: opening one question closes the others ---
    const faqs = document.querySelectorAll('.faq-item');
    faqs.forEach(item => {
        item.addEventListener('toggle', () => {
            if (!item.open) return;
            faqs.forEach(other => { if (other !== item) other.open = false; });
        });
    });
});
