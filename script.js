/* ===== DARK MODE ===== */

// تطبيق الوضع المحفوظ فوراً قبل أي شي
if (localStorage.getItem('darkMode') === 'enabled') {
    document.body.classList.add('dark-mode');
}

// إضافة زر الـ dark mode تلقائياً في كل صفحة
(function injectDarkModeBtn() {
    const navLinks = document.querySelector('.nav-links');
    if (!navLinks) return;

    // تجنب التكرار لو الزر موجود أصلاً
    if (document.getElementById('toggleBtn')) {
        const existingBtn = document.getElementById('toggleBtn');
        existingBtn.style.cursor = 'pointer';
        existingBtn.textContent = document.body.classList.contains('dark-mode') ? '☀️ الوضع الفاتح' : '🌙 الوضع الداكن';
        existingBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            localStorage.setItem('darkMode', isDark ? 'enabled' : 'disabled');
            existingBtn.textContent = isDark ? '☀️ الوضع الفاتح' : '🌙 الوضع الداكن';
        });
        return;
    }

    const li = document.createElement('li');
    const btn = document.createElement('a');
    btn.id = 'toggleBtn';
    btn.style.cursor = 'pointer';
    btn.textContent = document.body.classList.contains('dark-mode') ? '☀️ الوضع الفاتح' : '🌙 الوضع الداكن';
    li.appendChild(btn);

    // نضيفه قبل آخر عنصر (زر تواصل معنا)
    const lastItem = navLinks.lastElementChild;
    navLinks.insertBefore(li, lastItem);

    btn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isDark ? 'enabled' : 'disabled');
        btn.textContent = isDark ? '☀️ الوضع الفاتح' : '🌙 الوضع الداكن';
    });
})();

/* ===== HAMBURGER MENU (كل الصفحات) ===== */
const menuBtn = document.getElementById('menuBtn');
if (menuBtn) {
    menuBtn.addEventListener('click', function () {
        const m = document.getElementById('mobileMenu');
        if (!m) return;
        const open = m.classList.toggle('open');
        this.setAttribute('aria-expanded', open);
    });
}

/* ===== BOXES PAGE ===== */
if (document.getElementById('details-oddbox') || document.getElementById('details-flourish')) {
    function toggleDetails(id) {
        const panel = document.getElementById('details-' + id);
        const btnEl = document.getElementById('btn-' + id);
        if (!panel || !btnEl) return;
        const isOpen = panel.classList.toggle('open');
        btnEl.setAttribute('aria-expanded', isOpen);
        const arrow = btnEl.querySelector('.arrow-icon');
        const label = btnEl.querySelector('span');
        arrow.style.transform = isOpen ? 'rotate(180deg)' : 'rotate(0deg)';
        label.textContent = isOpen ? 'إخفاء المحتويات' : 'عرض المحتويات';
        if (isOpen) setTimeout(() => panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 100);
    }
    function scrollToBox(id, btn) {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    }
    window.addEventListener('load', () => {
        const hash = window.location.hash.replace('#', '');
        if (['oddbox', 'flourish', 'cottage'].includes(hash)) {
            setTimeout(() => {
                toggleDetails(hash);
                document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
            }, 500);
        }
    });
}

/* ===== ORDER PAGE ===== */
if (document.getElementById('orderForm')) {
    let selectedBox = { name: 'Oddbox 🥦', price: 15 };
    let selectedDuration = { label: 'شهر واحد', months: 1, discount: 0 };

    function selectBox(el) {
        document.querySelectorAll('.box-option').forEach(b => {
            b.classList.remove('selected');
            b.setAttribute('aria-checked', 'false');
        });
        el.classList.add('selected');
        el.setAttribute('aria-checked', 'true');
        const names = { oddbox: 'Oddbox 🥦', flourish: 'Flourish 🌻', cottage: 'Cottage 🌸' };
        selectedBox = { name: names[el.dataset.box], price: parseInt(el.dataset.price) };
        updateSummary();
    }
    function selectDuration(el) {
        document.querySelectorAll('.duration-opt').forEach(b => b.classList.remove('selected'));
        el.classList.add('selected');
        selectedDuration = { label: el.textContent, months: parseInt(el.dataset.months), discount: parseInt(el.dataset.discount) };
        updateSummary();
    }
    function updateSummary() {
        document.getElementById('sum-box').textContent = selectedBox.name;
        document.getElementById('sum-duration').textContent = selectedDuration.label;
        document.getElementById('sum-discount').textContent = selectedDuration.discount + '%';
        const total = selectedBox.price * selectedDuration.months * (1 - selectedDuration.discount / 100);
        document.getElementById('sum-total').textContent = total.toFixed(2) + ' دينار';
    }
    document.querySelectorAll('.box-option').forEach(el => {
        el.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectBox(el); }
        });
    });
    document.getElementById('orderForm').addEventListener('submit', function (e) {
        e.preventDefault();
        let valid = true;
        this.querySelectorAll('[required]').forEach(f => {
            if (!f.value.trim()) { f.style.borderColor = 'var(--error)'; valid = false; }
            else f.style.borderColor = '';
        });
        if (!valid) { alert('يرجى ملء جميع الحقول المطلوبة.'); return; }
        this.style.display = 'none';
        document.getElementById('successMsg').classList.add('show');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    const params = new URLSearchParams(window.location.search);
    const box = params.get('box');
    if (box) {
        const el = document.querySelector(`.box-option[data-box="${box}"]`);
        if (el) selectBox(el);
    }
}

/* ===== COMPETITIONS PAGE ===== */
if (document.getElementById('d1')) {
    function updateCountdown() {
        const target = new Date('2026-04-30T00:00:00');
        const diff = target - new Date();
        if (diff <= 0) {
            ['d1', 'h1', 'm1', 's1'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.textContent = '00';
            });
            return;
        }
        document.getElementById('d1').textContent = String(Math.floor(diff / 86400000)).padStart(2, '0');
        document.getElementById('h1').textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0');
        document.getElementById('m1').textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
        document.getElementById('s1').textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);

    function notify(btn) {
        btn.textContent = '✅ سيتم إشعارك!';
        btn.style.background = 'var(--clay)';
        btn.style.color = 'var(--white)';
        btn.style.borderColor = 'var(--clay)';
        btn.disabled = true;
    }
    function handleFiles(input) {
        const files = Array.from(input.files);
        const grid = document.getElementById('previewGrid');
        const container = document.getElementById('previewContainer');
        const countEl = document.getElementById('fileCount');
        const icon = document.getElementById('uploadIcon');
        const text = document.getElementById('uploadText');
        grid.innerHTML = '';
        if (files.length === 0) { container.style.display = 'none'; return; }
        files.forEach(file => {
            const reader = new FileReader();
            reader.onload = e => {
                const img = document.createElement('img');
                img.src = e.target.result;
                img.style.cssText = 'width:90px;height:90px;object-fit:cover;border-radius:12px;border:2px solid var(--sand-dark);';
                grid.appendChild(img);
            };
            reader.readAsDataURL(file);
        });
        container.style.display = 'block';
        countEl.textContent = `تم اختيار ${files.length} صورة`;
        icon.textContent = '✅';
        text.textContent = 'تم اختيار الصور – اضغط مجدداً للتغيير';
    }
    function submitPhotos() {
        const input = document.getElementById('photoUpload');
        const modal = document.getElementById('thankYouModal');
        if (modal) modal.style.display = 'flex';
        if (input) input.value = '';
        const previewContainer = document.getElementById('previewContainer');
        const previewGrid = document.getElementById('previewGrid');
        const uploadIcon = document.getElementById('uploadIcon');
        const uploadText = document.getElementById('uploadText');
        if (previewContainer) previewContainer.style.display = 'none';
        if (previewGrid) previewGrid.innerHTML = '';
        if (uploadIcon) uploadIcon.textContent = '☁️';
        if (uploadText) uploadText.textContent = 'اضغط لاختيار الصور';
    }
    function closeModal() {
        const modal = document.getElementById('thankYouModal');
        if (modal) modal.style.display = 'none';
    }
}

/* ===== SURVEY PAGE ===== */
if (document.getElementById('surveyMain')) {
    let current = 1;
    const total = 6;
    const labels = ['', 'يحتاج تحسين 😕', 'مقبول 😐', 'جيد 😊', 'جيد جداً 😄', 'ممتاز! 🌟'];

    document.querySelectorAll('.star').forEach(star => {
        star.addEventListener('click', () => {
            const val = parseInt(star.dataset.val);
            document.querySelectorAll('.star').forEach(s => {
                const sv = parseInt(s.dataset.val);
                s.style.filter = sv >= val ? 'none' : 'grayscale(1)';
                s.style.opacity = sv >= val ? '1' : '0.3';
                s.style.transform = sv >= val ? 'scale(1.1)' : '';
            });
            document.getElementById('star-label').textContent = labels[val];
        });
        star.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); star.click(); }
        });
    });

    function selectOption(btn, group) {
        btn.closest('.options-list').querySelectorAll('.option-btn').forEach(b => {
            b.classList.remove('selected');
            b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('selected');
        btn.setAttribute('aria-pressed', 'true');
    }

    function updateProgress() {
        const pct = Math.round((current / total) * 100);
        document.getElementById('progressFill').style.width = pct + '%';
        document.getElementById('progressText').textContent = `السؤال ${current} من ${total}`;
        document.getElementById('btnBack').style.visibility = current > 1 ? 'visible' : 'hidden';
        const nextBtn = document.getElementById('btnNext');
        if (current === total) { nextBtn.textContent = '✅ إرسال الاستطلاع'; nextBtn.className = 'btn-submit'; }
        else { nextBtn.textContent = 'التالي ←'; nextBtn.className = 'btn-next'; }
    }

    function nextQ() {
        if (current < total) {
            document.querySelector(`.question-block[data-q="${current}"]`).classList.remove('active');
            current++;
            document.querySelector(`.question-block[data-q="${current}"]`).classList.add('active');
            updateProgress();
        } else {
            document.getElementById('surveyMain').style.display = 'none';
            document.getElementById('thanksScreen').classList.add('show');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }

    function prevQ() {
        if (current > 1) {
            document.querySelector(`.question-block[data-q="${current}"]`).classList.remove('active');
            current--;
            document.querySelector(`.question-block[data-q="${current}"]`).classList.add('active');
            updateProgress();
        }
    }
}

/* ===== CHAT PAGE ===== */
if (document.getElementById('messagesArea')) {
    function now() {
        const d = new Date();
        return d.getHours().toString().padStart(2, '0') + ':' + d.getMinutes().toString().padStart(2, '0');
    }
    function addMsg(text, type) {
        const area = document.getElementById('messagesArea');
        const typing = document.getElementById('typingIndicator');
        const msg = document.createElement('div');
        msg.className = 'msg ' + type;
        const isAgent = type === 'agent';
        msg.innerHTML = `
          <div class="msg-avatar" style="background:${isAgent ? 'var(--clay)' : 'var(--charcoal-mid)'};">${isAgent ? '🌿' : '👤'}</div>
          <div><div class="msg-bubble">${text}</div><div class="msg-time">${now()}</div></div>`;
        area.insertBefore(msg, typing);
        area.scrollTop = area.scrollHeight;
    }
    const responses = {
        'صناديق': 'نملك ثلاثة صناديق رائعة:\n🥦 <b>Oddbox</b> – خضار غير تقليدية، أسبوعي\n🌻 <b>Flourish</b> – موسمي 4 مرات/سنة مع أدوات\n🌸 <b>Cottage</b> – شهري بزهور برية ريفية\nيمكنك الاطلاع عليها في <a href="boxes.html" style="color:var(--clay-light);">صفحة الصناديق</a>!',
        'أسعار': 'أسعارنا تنافسية! 💚\n🥦 Oddbox: من 15 دينار/أسبوع\n🌻 Flourish: من 45 دينار/موسم\n🌸 Cottage: من 25 دينار/شهر\nكما نوفر خصومات عند الاشتراك لفترة أطول!',
        'توصيل': '🚚 نوفر التوصيل لجميع مدن الأردن!\n• Oddbox: أسبوعي\n• Flourish: موسمي\n• Cottage: شهري\nنتواصل معك قبل كل توصيل لتأكيد الوقت المناسب.',
        'هدايا': '🎁 نعم! نوفر صناديق مخصصة للهدايا والشركات.\nتواصل معنا عبر <a href="contact.html" style="color:var(--clay-light);">صفحة التواصل</a>!',
        'اشتراك': '📋 الاشتراك سهل جداً!\n1. اذهب لـ <a href="order.html" style="color:var(--clay-light);">صفحة الحجز</a>\n2. اختر صندوقك\n3. أدخل بياناتك\nسيتواصل معك فريقنا خلال 24 ساعة!',
    };
    function getResponse(text) {
        const t = text.toLowerCase();
        if (t.includes('صندوق') || t.includes('أنواع') || t.includes('متاح')) return responses['صناديق'];
        if (t.includes('سعر') || t.includes('تكلف') || t.includes('كم') || t.includes('دينار')) return responses['أسعار'];
        if (t.includes('توصيل') || t.includes('شحن')) return responses['توصيل'];
        if (t.includes('هدية') || t.includes('شركة')) return responses['هدايا'];
        if (t.includes('اشترك') || t.includes('اشتراك')) return responses['اشتراك'];
        return 'شكراً على سؤالك! 🌱 سيتواصل معك أحد أعضاء فريقنا المتخصص قريباً. يمكنك أيضاً التواصل عبر <a href="contact.html" style="color:var(--clay-light);">صفحة التواصل</a>.';
    }
    function sendMessage() {
        const input = document.getElementById('chatInput');
        const text = input.value.trim();
        if (!text) return;
        addMsg(text, 'user');
        input.value = '';
        input.style.height = '';
        const typing = document.getElementById('typingIndicator');
        typing.classList.add('show');
        document.getElementById('messagesArea').scrollTop = 9999;
        setTimeout(() => { typing.classList.remove('show'); addMsg(getResponse(text), 'agent'); }, 1500 + Math.random() * 800);
    }
    function sendQuick(btn) { document.getElementById('chatInput').value = btn.textContent; sendMessage(); }
    function handleKey(e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } }
    function autoResize(el) { el.style.height = 'auto'; el.style.height = Math.min(el.scrollHeight, 120) + 'px'; }
}

/* ===== CONTACT PAGE ===== */
if (document.getElementById('contactForm')) {
    const textarea = document.getElementById('cmsg');
    const counter = document.getElementById('charCount');
    if (textarea && counter) {
        textarea.addEventListener('input', () => {
            counter.textContent = textarea.value.length;
        });
    }

    document.getElementById('contactForm').addEventListener('submit', function (e) {
        e.preventDefault();
        let valid = true;

        document.querySelectorAll('.form-group').forEach(g => g.classList.remove('has-error'));

        const name = document.getElementById('cname');
        if (!name.value.trim()) {
            document.getElementById('fg-name').classList.add('has-error');
            valid = false;
        }

        const email = document.getElementById('cemail');
        const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value.trim() || !emailReg.test(email.value)) {
            document.getElementById('fg-email').classList.add('has-error');
            valid = false;
        }

        const subject = document.getElementById('csubject');
        if (!subject.value) {
            document.getElementById('fg-subject').classList.add('has-error');
            valid = false;
        }

        if (textarea && !textarea.value.trim()) {
            document.getElementById('fg-msg').classList.add('has-error');
            valid = false;
        }

        if (!valid) return;

        const btn = document.getElementById('submitBtn');
        btn.classList.add('loading');

        setTimeout(() => {
            document.getElementById('contactForm').style.display = 'none';
            document.getElementById('contactSuccess').classList.add('show');
        }, 1200);
    });
}
