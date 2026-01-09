// ======= تسجيل الدخول =======
if (document.getElementById('loginForm')) {
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        if (username === 'admin' && password === 'admin123') {
            window.location.href = 'dashboard.html';
        } else {
            document.getElementById('message').textContent = 'خطأ في الدخول!';
        }
    });
}

// ======= إدارة المخزون =======
if (document.getElementById('productForm')) {
    let products = JSON.parse(localStorage.getItem('products')) || [];

    function renderProducts() {
        const tbody = document.querySelector('#productTable tbody');
        tbody.innerHTML = '';
        products.forEach((p, index) => {
            tbody.innerHTML += `<tr>
                <td>${p.name}</td>
                <td>${p.price}</td>
                <td>${p.costPrice}</td>
                <td>${p.stock}</td>
                <td>
                    <button onclick="deleteProduct(${index})">حذف</button>
                </td>
            </tr>`;
        });
    }

    document.getElementById('productForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('productName').value;
        const price = parseFloat(document.getElementById('productPrice').value);
        const costPrice = parseFloat(document.getElementById('productCost').value);
        const stock = parseInt(document.getElementById('productStock').value);

        products.push({ name, price, costPrice, stock });
        localStorage.setItem('products', JSON.stringify(products));
        renderProducts();
        this.reset();
    });

    window.deleteProduct = function(index) {
        products.splice(index, 1);
        localStorage.setItem('products', JSON.stringify(products));
        renderProducts();
    };

    renderProducts();
}

// ======= المبيعات =======
if (document.getElementById('productSelect')) {
    let products = JSON.parse(localStorage.getItem('products')) || [];
    let sales = JSON.parse(localStorage.getItem('sales')) || [];
    const select = document.getElementById('productSelect');

    select.innerHTML = '';
    products.forEach((p, index) => {
        select.innerHTML += `<option value="${index}">${p.name}</option>`;
    });

    window.makeSale = function() {
        const index = document.getElementById('productSelect').value;
        const quantity = parseInt(document.getElementById('saleQuantity').value);
        if (products[index].stock >= quantity) {
            products[index].stock -= quantity;
            const totalPrice = products[index].price * quantity;
            const costPriceTotal = products[index].costPrice * quantity;
            sales.push({ 
                product: products[index].name, 
                quantity, 
                totalPrice, 
                costPrice: costPriceTotal 
            });
            localStorage.setItem('products', JSON.stringify(products));
            localStorage.setItem('sales', JSON.stringify(sales));
            document.getElementById('saleMessage').textContent = `بيع ناجح! المجموع: ${totalPrice} دينار`;
            renderSales();
        } else {
            document.getElementById('saleMessage').textContent = 'كمية غير كافية!';
        }
    };

    function renderSales() {
        const list = document.getElementById('salesList');
        list.innerHTML = '';
        sales.forEach(s => {
            list.innerHTML += `<li>${s.product} - ${s.quantity} قطعة - ${s.totalPrice} دينار</li>`;
        });
    }

    renderSales();
}

// ======= التقارير =======
if (document.getElementById('totalSales')) {
    let sales = JSON.parse(localStorage.getItem('sales')) || [];
    let products = JSON.parse(localStorage.getItem('products')) || [];

    // إجمالي المبيعات
    const totalSalesAmount = sales.reduce((sum, s) => sum + s.totalPrice, 0);
    document.getElementById('totalSales').textContent = totalSalesAmount;

    // عدد القطع المباعة
    const totalSoldPieces = sales.reduce((sum, s) => sum + s.quantity, 0);

    // عدد المشترين
    const totalBuyers = sales.length;

    // صافي الربح
    const totalProfit = sales.reduce((sum, s) => sum + (s.totalPrice - s.costPrice), 0);

    // المنتجات منخفضة المخزون
    const lowStockList = document.getElementById('lowStockList');
    lowStockList.innerHTML = '';
    products.filter(p => p.stock < 10).forEach(p => {
        lowStockList.innerHTML += `<li>${p.name} - ${p.stock} قطعة</li>`;
    });

    // قسم إضافي للتقارير
    const reportSection = document.getElementById('reportExtra');
    if (reportSection) {
        reportSection.innerHTML = `
            <h2>عدد القطع المباعة: ${totalSoldPieces}</h2>
            <h2>عدد المشترين: ${totalBuyers}</h2>
            <h2>صافي الربح: ${totalProfit} دينار</h2>
            <button id="clearSales">مسح سجل المبيعات لنهاية اليوم</button>
        `;

        document.getElementById('clearSales').addEventListener('click', function() {
            localStorage.setItem('sales', JSON.stringify([]));
            window.location.reload();
        });
    }
}
