document.addEventListener('DOMContentLoaded', async () => {
    const stats = await DB.getStats();
    const sales = await DB.getSales();
    const container = document.getElementById('dashboard-content');

    let chartHTML = '<p style="margin: auto; color: var(--text-muted);">No sales data yet to generate chart.</p>';
    
    if (sales && sales.length > 0) {
        const recentSales = sales.slice(0, 7).reverse();
        const maxSale = Math.max(...recentSales.map(s => s.total)) || 1; // Prevent division by zero

        chartHTML = recentSales.map(sale => {
            // Calculate height percentage (min 10% so the bar is always visible)
            const heightPercent = Math.max((sale.total / maxSale) * 100, 10);
            
            return `
                <div class="chart-bar" style="height: ${heightPercent}%; flex: 1;" title="Sale ID: ${sale.id} | Total: ₱${sale.total}">
                    <span style="position: absolute; bottom: -25px; font-size: 0.7rem; color: var(--text-muted); transform: rotate(-45deg);">${sale.id}</span>
                </div>
            `;
        }).join('');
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

        <div class="chart-section">
            <div class="card">
                <div class="card-header"><h3>Sales Trend (Recent Transactions)</h3></div>
                <div class="chart-placeholder" style="gap: 20px; padding-top: 20px; padding-bottom: 30px;">
                    ${chartHTML}
                </div>
            </div>
            
            <div class="card">
                <div class="card-header"><h3>Top Selling Products</h3></div>
                <ul style="list-style: none; line-height: 2.5;">
                    ${stats.topSelling.map(p => `
                        <li style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--border); padding-bottom: 5px; margin-bottom: 5px;">
                            <span><i class="fa-solid fa-box" style="color: var(--primary);"></i> ${p.name}</span>
                            <b>${p.stock} in stock</b>
                        </li>
                    `).join('')}
                </ul>
            </div>
        </div>
    `;
});