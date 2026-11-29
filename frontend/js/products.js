document.addEventListener('DOMContentLoaded', async () => {
    const products = await DB.getProducts();
    const tbody = document.getElementById('product-list-body');
    
    if (products.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align: center;">No products found. Add one!</td></tr>`;
        return;
    }

    tbody.innerHTML = products.map(product => {
        let statusClass = "in-stock", statusText = "In Stock";
        if (product.stock === 0) { statusClass = "out-stock"; statusText = "Out of Stock"; }
        else if (product.stock <= product.minStock) { statusClass = "low-stock"; statusText = "Low Stock"; }
        
        let imgTag = product.image ? `<img src="${product.image}" style="width: 30px; height: 30px; border-radius: 4px; object-fit: cover;">` : `<i class="fa-solid fa-box"></i>`;

        return `
            <tr>
                <td>${imgTag} ${product.name}</td>
                <td>${product.category}</td>
                <td>₱${product.price}</td>
                <td>${product.stock}</td>
                <td><span class="badge ${statusClass}">${statusText}</span></td>
                <td>
                    <i class="fa-solid fa-edit" style="cursor: pointer; color: var(--primary); margin-right: 15px;" onclick="editProduct(${product.id}, '${product.name}', ${product.price})"></i> 
                    <i class="fa-solid fa-trash" style="cursor: pointer; color: var(--danger);" onclick="deleteProduct(${product.id})"></i>
                </td>
            </tr>
        `;
    }).join('');
});

async function deleteProduct(id) {
    if(confirm("Are you sure you want to permanently delete this product?")) {
        const response = await fetch(`http://localhost:3000/api/products/${id}`, { method: 'DELETE' });
        if(response.ok) {
            alert("Product deleted successfully!");
            window.location.reload();
        } else {
            alert("Failed to delete product.");
        }
    }
}

async function editProduct(id, currentName, currentPrice) {
    const newPrice = prompt(`Edit price for ${currentName}:`, currentPrice);
    if(newPrice !== null && newPrice !== "" && !isNaN(newPrice)) {
        const response = await fetch(`http://localhost:3000/api/products/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ price: Number(newPrice) })
        });
        if(response.ok) {
            alert("Product price updated!");
            window.location.reload();
        } else {
            alert("Failed to update product.");
        }
    }
}