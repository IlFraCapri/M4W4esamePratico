document.addEventListener('DOMContentLoaded', async () => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const container = document.getElementById('product-details');

    if (!id) {
        window.location.assign('index.html');
        return;
    }

    try {
        const product = await Api.getProductById(id);

        container.innerHTML = `
            <div class="col-md-6 mb-4">
                <img src="${product.imageUrl}" class="img-fluid rounded shadow" alt="${product.name}"
                     onerror="this.src='https://placehold.co/600x400?text=No+Image'">
            </div>
            <div class="col-md-6">
                <h1 class="display-5 font-weight-bold text-primary">${product.name}</h1>
                <h3 class="text-secondary">${product.brand}</h3>
                <hr>
                <p class="lead">${product.description}</p>
                <h2 class="text-danger font-weight-bold mb-4">€ ${product.price}</h2>
                
                <div class="d-block">
                    <button class="btn btn-primary btn-lg px-4 mr-2" type="button">
                        <i class="fas fa-cart-plus mr-2"></i> Aggiungi al Carrello
                    </button>
                </div>
                
                <div class="mt-4">
                    <small class="text-muted">ID: ${product._id}</small>
                </div>
            </div>
        `;

    } catch (error) {
        console.error(error);
        container.innerHTML = `
            <div class="alert alert-danger">
                Impossibile caricare il prodotto. <a href="index.html" class="alert-link">Torna alla Home</a>.
            </div>
        `;
    }
});
