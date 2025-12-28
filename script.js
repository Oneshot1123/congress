// Small script to toggle mobile nav
document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('nav-toggle');
    var nav = document.getElementById('site-nav');
    if (!btn || !nav) return;
    btn.addEventListener('click', function () {
        if (nav.style.display === 'block') nav.style.display = '';
        else nav.style.display = 'block';
    });

    // Accordion/panel toggles — supports the new .panel/.panel-row markup as well as legacy .item
    var toggles = document.querySelectorAll('.accordion .toggle');
    toggles.forEach(function (t) {
        t.addEventListener('click', function (e) {
            var btn = e.currentTarget;
            // support either .panel-row (new) or .item (legacy)
            var row = btn.closest('.panel-row') || btn.closest('.item');
            if (!row) return;
            var isOpen = row.classList.contains('open');
            if (isOpen) {
                row.classList.remove('open');
                btn.textContent = '+';
                btn.setAttribute('aria-expanded', 'false');
                // hide following panel-content if present
                var next = row.nextElementSibling;
                if (next && next.classList.contains('panel-content')) next.style.display = 'none';
                // legacy: hide .content sibling
                if (next && next.classList.contains('content')) next.style.display = 'none';
            } else {
                row.classList.add('open');
                btn.textContent = '−';
                btn.setAttribute('aria-expanded', 'true');
                var nextOpen = row.nextElementSibling;
                if (nextOpen && nextOpen.classList.contains('panel-content')) nextOpen.style.display = 'block';
                if (nextOpen && nextOpen.classList.contains('content')) nextOpen.style.display = 'block';
            }
        });
    });
});