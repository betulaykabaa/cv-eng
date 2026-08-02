// Betulay Kaba, portfolio
// Minimal interactions: mobile nav + footer year.

(function () {
    'use strict';

    // Footer year
    var year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();

    // Mobile navigation
    var toggle = document.getElementById('navToggle');
    var nav = document.getElementById('siteNav');

    if (toggle && nav) {
        toggle.addEventListener('click', function () {
            var open = nav.classList.toggle('open');
            toggle.classList.toggle('open', open);
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        });

        nav.addEventListener('click', function (e) {
            if (e.target.tagName === 'A') {
                nav.classList.remove('open');
                toggle.classList.remove('open');
                toggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // Copy email to clipboard
    var copyBtn = document.getElementById('copyEmail');
    var copyText = document.getElementById('copyEmailText');
    var copyHint = document.getElementById('copyHint');
    var EMAIL = 'betulaykaba.work@gmail.com';
    var revertTimer = null;

    function showCopied() {
        copyText.textContent = 'Copied!';
        copyBtn.classList.add('copied');
        if (copyHint) copyHint.textContent = 'Email address copied to clipboard';
        clearTimeout(revertTimer);
        revertTimer = setTimeout(function () {
            copyText.textContent = EMAIL;
            copyBtn.classList.remove('copied');
            if (copyHint) copyHint.textContent = 'Click to copy';
        }, 1800);
    }

    function fallbackCopy() {
        var ta = document.createElement('textarea');
        ta.value = EMAIL;
        ta.setAttribute('readonly', '');
        ta.style.position = 'absolute';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (err) { /* ignore */ }
        document.body.removeChild(ta);
        showCopied();
    }

    if (copyBtn && copyText) {
        copyBtn.addEventListener('click', function () {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(EMAIL).then(showCopied, fallbackCopy);
            } else {
                fallbackCopy();
            }
        });
    }
})();
