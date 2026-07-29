class InvoiceController {
    constructor() {
        this.rows = [];
        this.resetTime();
    }

    formatTime(date) {
        let showSec = StorageManager.getSettings().showSeconds;
        let opts = { hour: '2-digit', minute: '2-digit' };
        if(showSec) opts.second = '2-digit';
        return date.toLocaleTimeString('ar-SY', opts);
    }

    resetTime() {
        this.startTime = new Date();
        document.getElementById('time-start').innerText = this.formatTime(this.startTime);
        document.getElementById('end-time-container').style.display = 'none';
    }

    finalizeTime() {
        document.getElementById('end-time-container').style.display = 'inline';
        document.getElementById('time-end').innerText = this.formatTime(new Date());
    }

    addItem(itemName) {
        const id = 'row_' + Date.now() + Math.floor(Math.random() * 100);
        this.rows.push({ id: id, name: itemName, amount: 0 });
        StorageManager.incrementUsage(itemName);
        
        // بناء الجدول برمجياً بشكل مباشر لضمان عمله 100%
        const tbody = document.getElementById('invoice-body');
        const tr = document.createElement('tr');
        tr.id = id;
        
        // عمود الاسم
        const tdName = document.createElement('td');
        tdName.innerText = itemName;
        
        // عمود المبلغ
        const tdAmount = document.createElement('td');
        const input = document.createElement('input');
        input.type = 'number';
        input.className = 'amount-input';
        input.min = '0';
        input.placeholder = 'المبلغ';
        // تحديث المبلغ عند الكتابة
        input.addEventListener('input', (e) => {
            let val = parseFloat(e.target.value) || 0;
            let row = this.rows.find(r => r.id === id);
            if(row) row.amount = val;
            input.setAttribute('value', val); // مفيد للطباعة
            this.calculateTotal();
        });
        tdAmount.appendChild(input);

        // عمود الحذف
        const tdAction = document.createElement('td');
        tdAction.className = 'no-print text-center';
        const btnDelete = document.createElement('button');
        btnDelete.className = 'btn-remove';
        btnDelete.innerText = '✖';
        btnDelete.addEventListener('click', () => {
            this.rows = this.rows.filter(r => r.id !== id);
            tr.remove();
            this.calculateTotal();
        });
        tdAction.appendChild(btnDelete);

        tr.appendChild(tdName);
        tr.appendChild(tdAmount);
        tr.appendChild(tdAction);
        tbody.appendChild(tr);

        // تركيز الماوس فوراً على حقل المبلغ لسرعة الكتابة
        input.focus();
    }

    calculateTotal() {
        let total = this.rows.reduce((sum, row) => sum + row.amount, 0);
        document.getElementById('invoice-total').innerText = total.toLocaleString('ar-SY');
    }

    reset() {
        this.rows = [];
        document.getElementById('invoice-body').innerHTML = '';
        document.getElementById('invoice-total').innerText = '0';
        this.resetTime();
    }
}
