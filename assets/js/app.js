document.addEventListener('DOMContentLoaded', () => {
    const invoice = new InvoiceController();

    // رسم الأزرار
    function renderButtons() {
        const grid = document.getElementById('items-grid');
        grid.innerHTML = '';
        StorageManager.getSortedItems().forEach(item => {
            const btn = document.createElement('button');
            btn.className = 'item-btn';
            btn.innerText = item.name;
            btn.addEventListener('click', () => {
                invoice.addItem(item.name);
            });
            grid.appendChild(btn);
        });
    }

    // تطبيق الإعدادات
    function applySettings() {
        let sets = StorageManager.getSettings();
        document.getElementById('print-title').style.display = sets.showInvoiceTitle ? 'block' : 'none';
        
        if (sets.darkMode) {
            document.documentElement.style.setProperty('--bg', '#111827');
            document.documentElement.style.setProperty('--text-main', '#f9fafb');
        } else {
            document.documentElement.style.setProperty('--bg', '#f3f4f6');
            document.documentElement.style.setProperty('--text-main', '#1f2937');
        }
        invoice.resetTime(); // لتحديث صيغة الوقت (ثواني)
    }

    // بناء قائمة الإعدادات
    function buildSettings() {
        const container = document.getElementById('settings-container');
        const sets = StorageManager.getSettings();
        for (let key in SYSTEM_FEATURES) {
            let div = document.createElement('div');
            div.className = 'setting-item';
            div.innerHTML = `<label>${SYSTEM_FEATURES[key].label}</label>`;
            
            let checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = sets[key];
            checkbox.addEventListener('change', (e) => {
                StorageManager.updateSetting(key, e.target.checked);
                applySettings();
            });
            
            div.appendChild(checkbox);
            container.appendChild(div);
        }
    }

    // أزرار التحكم الأساسية
    document.getElementById('btn-new').addEventListener('click', () => {
        invoice.reset();
        renderButtons(); // إعادة الترتيب بعد الفاتورة
    });

    document.getElementById('btn-print').addEventListener('click', () => {
        invoice.finalizeTime();
        setTimeout(() => window.print(), 100);
    });

    document.getElementById('btn-add-custom').addEventListener('click', () => {
        let name = prompt('أدخل اسم المصروف الجديد:');
        if (name && name.trim() !== '') {
            if (StorageManager.addNewItem(name.trim())) renderButtons();
            else alert('الصنف موجود مسبقاً!');
        }
    });

    // لوحة الإعدادات الجانبية
    document.getElementById('btn-settings').addEventListener('click', () => {
        document.getElementById('settings-panel').classList.add('open');
    });
    document.getElementById('close-settings').addEventListener('click', () => {
        document.getElementById('settings-panel').classList.remove('open');
        renderButtons(); // قد يكون المستخدم قد غيّر إعداداً يؤثر على الترتيب
    });

    // تشغيل النظام
    buildSettings();
    applySettings();
    renderButtons();
});
