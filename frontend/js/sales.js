document.addEventListener('DOMContentLoaded', async () => {
    const tbody = document.getElementById('sales-history-body');
    
    try {
        const sales = await DB.getSales(); 
        
        if (!sales || sales.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6" style="text-align: center;">No sales recorded yet. Go to "New Sale" to make one.</td></tr>`;
            return;
        }

        tbody.innerHTML = sales.map(sale => `
            <tr>
                <td>${sale.id}</td>
                <td>${sale.date}</td>
                <td>${sale.items} item(s)</td>
                <td>₱${sale.total.toLocaleString()}</td>
                <td>${sale.payment}</td>
                <td><span class="badge in-stock">${sale.status}</span></td>
            </tr>
        `).join('');
        
    } catch (error) {
        console.error("SALES ERROR:", error);
        tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: red;">ERROR: Could not connect to the backend. Is "npm start" running?</td></tr>`;
    }
});