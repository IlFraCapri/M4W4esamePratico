const form = document.getElementById('product-form');
const inputId = document.getElementById('product-id');
const inputName = document.getElementById('name');
const inputDesc = document.getElementById('description');
const inputBrand = document.getElementById('brand');
const inputImg = document.getElementById('imageUrl');
const inputPrice = document.getElementById('price');
const submitBtn = document.getElementById('submit-btn');

document.addEventListener('DOMContentLoaded', async () => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    if (!id) {
        alert('Nessun ID prodotto specificato. Torno al Backoffice.');
        window.location.href = 'backoffice.html';
        return;
    }

    try {
        const product = await Api.getProductById(id);
        if (product) {
            inputId.value = product._id;
            inputName.value = product.name;
            inputDesc.value = product.description;
            inputBrand.value = product.brand;
            inputImg.value = product.imageUrl;
            inputPrice.value = product.price;

            submitBtn.textContent = 'Aggiorna Prodotto';
            submitBtn.className = 'btn btn-warning text-white w-100';
        }
    } catch (error) {
        console.error(error);
        alert('Errore caricamento prodotto: ' + error.message);
    }
});

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const productData = {
        name: inputName.value,
        description: inputDesc.value,
        brand: inputBrand.value,
        imageUrl: inputImg.value,
        price: parseFloat(inputPrice.value)
    };

    const id = inputId.value;

    try {
        await Api.updateProduct(id, productData);
        alert('Prodotto aggiornato con successo!');
        window.location.href = 'backoffice.html';
    } catch (error) {
        alert('Errore aggiornamento: ' + error.message);
    }
});
