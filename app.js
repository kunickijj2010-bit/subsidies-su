// ═══════════════════ APP LOGIC ═══════════════════
let selected = [];

const TAB_TITLES = [
    'Особенности и условия применения субсидии',
    'Требуемые документы и их примеры',
    'Процесс бронирования и внесения квоты',
    'Регламенты ОВР'
];

function toggleGuild(header) {
    const guild = header.closest('.guild');
    guild.classList.toggle('open');
}

function onCategoryChange(cb) {
    const id = cb.dataset.id;
    if (cb.checked) {
        if (selected.length >= 2) { cb.checked = false; return; }
        selected.push({ id, label: cb.dataset.label, guild: cb.dataset.guild });
    } else {
        selected = selected.filter(s => s.id !== id);
    }
    updateSelectionUI();
}

function updateSelectionUI() {
    document.getElementById('selCount').textContent = selected.length;
    const badge = document.getElementById('selectionBadge');
    badge.classList.toggle('has-sel', selected.length > 0);
    document.getElementById('btnProceed').disabled = selected.length === 0;

    // Disable unchecked boxes if 2 selected
    document.querySelectorAll('.class-card input[type="checkbox"]').forEach(cb => {
        if (!cb.checked) cb.disabled = selected.length >= 2;
    });
}

function goToDetails() {
    if (selected.length === 0) return;
    document.getElementById('screen-select').classList.remove('active');
    document.getElementById('screen-detail').classList.add('active');
    renderDetail();
    updateQuickNav();
    window.scrollTo(0, 0);
}

function goBack() {
    document.getElementById('screen-detail').classList.remove('active');
    document.getElementById('screen-select').classList.add('active');
    window.scrollTo(0, 0);
}

function renderDetail() {
    const cols = document.getElementById('detailColumns');
    cols.innerHTML = '';
    cols.className = 'detail-columns' + (selected.length === 1 ? ' single' : '');

    selected.forEach(sel => {
        const col = document.createElement('div');
        col.className = 'detail-column';

        // Header
        col.innerHTML = `<div class="col-header">
            <div class="col-guild">${sel.guild}</div>
            <div class="col-title">${sel.label}</div>
        </div>`;

        // 4 tabs
        const tabKeys = ['tab1', 'tab2', 'tab3', 'tab4'];
        tabKeys.forEach((key, i) => {
            const data = DATA[sel.id];
            if (!data || !data[key]) return;

            const tab = document.createElement('div');
            tab.className = 'info-tab';
            tab.innerHTML = `
                <div class="tab-header" onclick="this.parentElement.classList.toggle('open')">
                    <div class="tab-num">${i + 1}</div>
                    <div class="tab-title">${TAB_TITLES[i]}</div>
                    <div class="tab-arrow">▼</div>
                </div>
                <div class="tab-body">
                    <div class="tab-content">${data[key]()}</div>
                </div>`;
            col.appendChild(tab);
        });

        cols.appendChild(col);
    });
}

// ═══════════════════ LIGHTBOX ═══════════════════
function openLightbox(src) {
    const overlay = document.getElementById('lightbox');
    const img = document.getElementById('lightboxImg');
    img.src = src;
    overlay.style.display = 'flex';
    // Force reflow for animation
    void overlay.offsetWidth;
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const overlay = document.getElementById('lightbox');
    overlay.classList.remove('active');
    setTimeout(() => {
        overlay.style.display = 'none';
        document.body.style.overflow = '';
    }, 300);
}

// Delegated click on any .doc-image
document.addEventListener('click', e => {
    const img = e.target.closest('.doc-image');
    if (img) {
        e.preventDefault();
        openLightbox(img.src);
    }
});

// Close on Escape
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
});

// ═══════════════════ QUICK NAVIGATION ═══════════════════
function toggleQuickNav() {
    document.getElementById('quickNav').classList.toggle('open');
}

function qnSelect(btn) {
    const id = btn.dataset.qn;
    const isActive = btn.classList.contains('active');

    if (isActive) {
        // Deselect
        selected = selected.filter(s => s.id !== id);
        btn.classList.remove('active');
    } else {
        // Select — max 2
        if (selected.length >= 2) return;
        selected.push({ id, label: btn.dataset.qnlabel, guild: btn.dataset.qnguild });
        btn.classList.add('active');
    }

    // Sync screen-1 checkboxes
    document.querySelectorAll('#screen-select input[type="checkbox"]').forEach(cb => {
        cb.checked = selected.some(s => s.id === cb.dataset.id);
        if (!cb.checked) cb.disabled = selected.length >= 2;
        else cb.disabled = false;
    });

    updateQuickNav();
    if (selected.length > 0) {
        renderDetail();
        window.scrollTo(0, 0);
    }
}

function updateQuickNav() {
    const count = selected.length;
    const badge = document.getElementById('quickNavBadge');
    const qnCount = document.getElementById('qnCount');
    if (badge) badge.textContent = count;
    if (qnCount) qnCount.textContent = count;

    document.querySelectorAll('.qn-btn').forEach(btn => {
        const id = btn.dataset.qn;
        const isActive = selected.some(s => s.id === id);
        btn.classList.toggle('active', isActive);
        btn.classList.toggle('disabled', !isActive && count >= 2);
    });
}

// Close sidebar when clicking outside
document.addEventListener('click', e => {
    const nav = document.getElementById('quickNav');
    if (nav && nav.classList.contains('open') && !nav.contains(e.target)) {
        nav.classList.remove('open');
    }
});
