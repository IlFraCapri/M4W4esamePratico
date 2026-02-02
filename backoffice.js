const form = document.getElementById('product-form');
const tableBody = document.getElementById('products-table');
const submitBtn = document.getElementById('submit-btn');

const inputName = document.getElementById('name');
const inputDesc = document.getElementById('description');
const inputBrand = document.getElementById('brand');
const inputImg = document.getElementById('imageUrl');
const inputPrice = document.getElementById('price');

const loadProducts = async () => {
    try {
        const products = await Api.getProducts();
        renderTable(products);
    } catch (error) {
        console.error(error);
        tableBody.innerHTML = `<tr><td colspan="5" class="text-danger text-center">Errore caricamento: ${error.message}</td></tr>`;
    }
};

const renderTable = (products) => {
    tableBody.innerHTML = '';

    if (products.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="5" class="text-center">Nessun prodotto disponibile.</td></tr>';
        return;
    }

    products.forEach(product => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>
                <img src="${product.imageUrl}" alt="img" style="width: 50px; height: 50px; object-fit: cover; border-radius: 4px;"
                onerror="this.src='https://placehold.co/50x50?text=Err'">
            </td>
            <td class="fw-bold">${product.name}</td>
            <td>€ ${product.price}</td>
            <td>${product.brand}</td>
            <td>
                <a href="editProduct.html?id=${product._id}" class="btn btn-sm btn-info text-white me-1">
                    <i class="fas fa-edit"></i>
                </a>
                <button class="btn btn-sm btn-danger delete-btn" data-id="${product._id}">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tableBody.appendChild(tr);
    });

    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', handleDelete);
    });
};

const handleDelete = async (e) => {
    const id = e.currentTarget.dataset.id;
    if (confirm('Sei sicuro di voler eliminare questo prodotto?')) {
        try {
            await Api.deleteProduct(id);
            loadProducts();
        } catch (error) {
            alert('Errore eliminazione: ' + error.message);
        }
    }
};

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const productData = {
        name: inputName.value,
        description: inputDesc.value,
        brand: inputBrand.value,
        imageUrl: inputImg.value,
        price: parseFloat(inputPrice.value)
    };

    try {
        await Api.createProduct(productData);
        alert('Prodotto creato con successo!');
        form.reset();
        loadProducts();
    } catch (error) {
        alert('Errore salvataggio: ' + error.message);
    }
});

loadProducts();
