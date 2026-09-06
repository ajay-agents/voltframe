/*

TemplateMo 618 The Catalyst

https://templatemo.com/tm-618-the-catalyst

*/

/* ===== Mobile Nav Toggle ===== */
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    navToggle.setAttribute('aria-expanded',
        navToggle.classList.contains('active'));
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
        navToggle.setAttribute('aria-expanded', 'false');
    });
});

/* ===== FAQ Accordion ===== */
function faqOpen(item) {
    const answer = item.querySelector('.faq-answer');
    item.classList.add('open');
    answer.style.maxHeight = answer.scrollHeight + 'px';
    item.querySelector('.faq-question').setAttribute('aria-expanded', 'true');
}

function faqClose(item) {
    const answer = item.querySelector('.faq-answer');
    item.classList.remove('open');
    answer.style.maxHeight = '0';
    item.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
}

document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        if (item.classList.contains('open')) {
            faqClose(item);
        } else {
            faqOpen(item);
        }
    });
});

document.getElementById('faqExpandAll').addEventListener('click', () => {
    document.querySelectorAll('.faq-item').forEach(item => faqOpen(item));
});

document.getElementById('faqCollapseAll').addEventListener('click', () => {
    document.querySelectorAll('.faq-item').forEach(item => faqClose(item));
});

/* ===== Scroll Reveal ===== */
/* 3-second fallback for iframe previews where IntersectionObserver may not fire */
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReduced) {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                entry.target.style.transitionDelay = `${i * 60}ms`;
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach(el => observer.observe(el));

    /* Fallback: force all reveals visible after 3s (iframe preview) */
    setTimeout(() => {
        reveals.forEach(el => el.classList.add('visible'));
    }, 3000);
} else {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
}

/* ===== Free Audit Modal ===== */
const auditModal         = document.getElementById('auditModal');
const auditModalBackdrop = document.getElementById('auditModalBackdrop');
const auditModalClose    = document.getElementById('auditModalClose');
const auditModalBody     = document.getElementById('auditModalBody');
const auditModalDefaultHTML = auditModalBody.innerHTML;
let auditLastFocused = null;

function openAuditModal() {
    auditLastFocused = document.activeElement;
    auditModal.classList.add('open');
    auditModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const firstField = auditModal.querySelector('input, select');
    if (firstField) firstField.focus();
}

function closeAuditModal() {
    auditModal.classList.remove('open');
    auditModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    auditModalBody.innerHTML = auditModalDefaultHTML;
    if (auditLastFocused) auditLastFocused.focus();
}

function showAuditThanks(name) {
    auditModalBody.innerHTML = '';

    const tag = document.createElement('p');
    tag.className = 'audit-modal-tag';
    tag.textContent = 'Request received';

    const title = document.createElement('h3');
    title.className = 'audit-modal-title';
    title.textContent = name ? `Thanks, ${name}!` : 'Thanks!';

    const sub = document.createElement('p');
    sub.className = 'audit-modal-sub';
    sub.textContent = "Your email app should have opened with everything pre-filled — hit send and we'll reply within 24 hours with your 3 quick wins.";

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'btn-ghost';
    closeBtn.textContent = 'Close';
    closeBtn.addEventListener('click', closeAuditModal);

    auditModalBody.append(tag, title, sub, closeBtn);
}

document.querySelectorAll('.js-audit-open').forEach(el => {
    el.addEventListener('click', (e) => {
        e.preventDefault();
        openAuditModal();
    });
});

auditModalClose.addEventListener('click', closeAuditModal);
auditModalBackdrop.addEventListener('click', closeAuditModal);

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && auditModal.classList.contains('open')) closeAuditModal();
});

auditModal.addEventListener('submit', (e) => {
    if (!e.target || e.target.id !== 'auditForm') return;
    e.preventDefault();

    const data        = new FormData(e.target);
    const name         = (data.get('name') || '').trim();
    const business     = (data.get('business') || '').trim();
    const website      = (data.get('website') || '').trim() || 'Not provided';
    const whatsapp     = (data.get('whatsapp') || '').trim();
    const businessType = data.get('businessType') || '';

    const subject = `Free 10-Minute Business Audit — ${business}`;
    const body = [
        `Name: ${name}`,
        `Business: ${business}`,
        `Website: ${website}`,
        `WhatsApp: ${whatsapp}`,
        `Business type: ${businessType}`
    ].join('\n');

    window.location.href = `mailto:voltframe.enquiry@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    showAuditThanks(name);
});
