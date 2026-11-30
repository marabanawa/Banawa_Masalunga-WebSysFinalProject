document.addEventListener('DOMContentLoaded', async () => {
    const stats = await DB.getStats();
    const sales = await DB.getSales();
    const container = document.getElementById('dashboard-content');

    let chartHTML = '';
    if (sales && sales.length > 0) {
        const recentSales = sales.slice(0, 7).reverse(); 
        const maxSale = Math.max(...recentSales.map(s => s.total)) || 1;

        chartHTML = recentSales.map(sale => {
            const heightPercent = Math.max((sale.total / maxSale) * 100, 10);
            return `
                <div style="display: flex; flex-direction: column; align-items: center; justify-content: flex-end; flex: 1; height: 100%; gap: 10px;">
                    <div style="font-size: 0.75rem; color: var(--text-muted); font-weight: bold;">₱${sale.total}</div>
                    <div style="width: 100%; max-width: 40px; height: ${heightPercent}%; background: var(--primary); border-radius: 4px 4px 0 0; transition: 0.3s;" title="Sale ID: ${sale.id}"></div>
                    <div style="font-size: 0.7rem; color: var(--text-muted); text-align: center;">${sale.id}</div>
                </div>
            `;
        }).join('');
    } else {
        chartHTML = '<p style="margin: auto; color: var(--text-muted);">No sales data yet.</p>';
    }

    container.innerHTML = `
        <h2 style="margin-bottom: 20px;">Dashboard Overview</h2>
        <div class="dashboard-grid">
            <div class="stat-card">
                <div class="stat-icon blue"><i class="fa-solid fa-box"></i></div>
                <div class="stat-info"><h4>Total Products</h4><h2>${stats.totalProducts}</h2></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon green"><i class="fa-solid fa-peso-sign"></i></div>
                <div class="stat-info"><h4>Today's Sales</h4><h2>₱${stats.todaySales.toLocaleString()}</h2></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon orange"><i class="fa-solid fa-triangle-exclamation"></i></div>
                <div class="stat-info"><h4>Low-Stock</h4><h2>${stats.lowStockCount}</h2></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon red"><i class="fa-solid fa-chart-line"></i></div>
                <div class="stat-info"><h4>Monthly Revenue</h4><h2>₱${stats.monthlyRevenue.toLocaleString()}</h2></div>
            </div>
        </div>

        <div class="chart-section" style="grid-template-columns: 1fr;"> 
            <div class="card">
                <div class="card-header"><h3>Sales Trend (Recent Transactions)</h3></div>
                <div style="height: 300px; display: flex; align-items: flex-end; justify-content: space-around; padding: 20px 0; border-bottom: 2px solid var(--border); border-left: 2px solid var(--border);">
                    ${chartHTML}
                </div>
            </div>
        </div>

        <div class="card" style="margin-top: 20px;">
            <div class="card-header"><h3>Top Selling Products</h3></div>
            <ul style="list-style: none;">
                ${stats.topSelling.map(p => `
                    <li style="display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid var(--border);">
                        <span><i class="fa-solid fa-box" style="color: var(--primary);"></i> ${p.name}</span>
                        <b>${p.stock} in stock</b>
                    </li>
                `).join('')}
            </ul>
        </div>
    `;
});