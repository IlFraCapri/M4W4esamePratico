
document.addEventListener('DOMContentLoaded', async () => {
    const productList = document.getElementById('product-list');

    try {
        const products = await Api.getProducts();

        const productsToShow = products.slice(0, 12);

        productList.innerHTML = '';

        productsToShow.forEach(product => {
            const col = document.createElement('div');
            col.className = 'col-lg-3 col-md-4 col-sm-6 mb-4';

            col.innerHTML = `
                <div class="card h-100 shadow-sm">
                    <img src="${product.imageUrl}" class="card-img-top" alt="${product.name}" 
                        style="height: 200px; object-fit: cover;"
                        onerror="this.src='https://placehold.co/300x200?text=No+Image'">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title text-truncate">${product.name}</h5>
                        <p class="card-text text-truncate" style="max-height: 3em; overflow: hidden;">${product.description}</p>
                        <div class="mt-auto">
                            <p class="font-weight-bold text-danger mb-2">€ ${product.price}</p>
                            <a href="details.html?id=${product._id}" class="btn btn-primary w-100">Dettagli</a>
                        </div>
                    </div>
                </div>
            `;
            productList.appendChild(col);
        });

    } catch (error) {
        console.error(error);
        productList.innerHTML = `
            <div class="col-12">
                <div class="alert alert-danger">
                    Si è verificato un errore nel caricamento dei prodotti.
                </div>
            </div>
        `;
    }
});
