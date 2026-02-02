const INITIAL_PRODUCTS = [
    { _id: "1", name: "Tokyo", description: "La capitale del Giappone, un mix perfetto di tradizione e tecnologia.", brand: "JapanTrip Destination", imageUrl: "assets/Tokyo.jpg", price: 1200 },
    { _id: "2", name: "Kyoto", description: "L'antica capitale, famosa per i suoi templi buddisti, i giardini e i palazzi imperiali.", brand: "JapanTrip Destination", imageUrl: "assets/Kyoto.jpg", price: 1100 },
    { _id: "3", name: "Osaka", description: "Nota per la sua moderna architettura, la vita notturna e lo street food.", brand: "JapanTrip Destination", imageUrl: "assets/Osaka.jpg", price: 1000 },
    { _id: "4", name: "Castello di Himeji", description: "Uno dei più antichi e spettacolari castelli del Giappone.", brand: "JapanTrip Destination", imageUrl: "assets/Castello di Himeji.jpg", price: 50 },
    { _id: "5", name: "Hiroshima", description: "Città della pace, famosa per il memoriale e il santuario di Itsukushima.", brand: "JapanTrip Destination", imageUrl: "assets/Hiroshima.jpg", price: 900 },
    { _id: "6", name: "Hokkaido", description: "Isola settentrionale famosa per i vulcani, le sorgenti termali e lo sci.", brand: "JapanTrip Destination", imageUrl: "assets/Hokkaido.jpg", price: 1300 },
    { _id: "7", name: "Monte Fuji", description: "Il vulcano simbolo del Giappone.", brand: "JapanTrip Destination", imageUrl: "assets/Il Monte Fuji.jpg", price: 200 },
    { _id: "8", name: "Kanazawa", description: "Famosa per i suoi quartieri di geishe e il giardino Kenroku-en.", brand: "JapanTrip Destination", imageUrl: "assets/Kanazawa.jpg", price: 850 },
    { _id: "9", name: "Koyasan", description: "Il centro del buddismo Shingon, su una montagna sacra.", brand: "JapanTrip Destination", imageUrl: "assets/Koyasan.jpg", price: 400 },
    { _id: "10", name: "Rotta Nakasendo", description: "Antica strada che collegava Kyoto a Edo (Tokyo).", brand: "JapanTrip Destination", imageUrl: "assets/La rotta Nakasendo.jpg", price: 300 },
    { _id: "11", name: "Miyajima", description: "L'isola santuario, famosa per il torii galleggiante.", brand: "JapanTrip Destination", imageUrl: "assets/Miyajima.jpg", price: 150 },
    { _id: "12", name: "Takayama", description: "Città montana nel distretto di Hida, famosa per il suo quartiere storico.", brand: "JapanTrip Destination", imageUrl: "assets/Takayama.jpg", price: 600 }
];

const getStoredProducts = () => {
    const stored = localStorage.getItem('products');
    if (stored) {
        return JSON.parse(stored);
    } else {
        localStorage.setItem('products', JSON.stringify(INITIAL_PRODUCTS));
        return INITIAL_PRODUCTS;
    }
};

const saveStoredProducts = (products) => {
    localStorage.setItem('products', JSON.stringify(products));
};

const Api = {
    getProducts: async () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(getStoredProducts());
            }, 300);
        });
    },

    getProductById: async (id) => {
        return new Promise((resolve, reject) => {
            const products = getStoredProducts();
            const product = products.find(p => p._id === id);
            setTimeout(() => {
                if (product) {
                    resolve(product);
                } else {
                    reject(new Error("Product not found"));
                }
            }, 200);
        });
    },

    createProduct: async (productData) => {
        return new Promise((resolve) => {
            const products = getStoredProducts();
            const newProduct = {
                ...productData,
                _id: Date.now().toString(),
                createdAt: new Date().toISOString()
            };
            products.push(newProduct);
            saveStoredProducts(products);

            setTimeout(() => {
                resolve(newProduct);
            }, 300);
        });
    },

    updateProduct: async (id, productData) => {
        return new Promise((resolve, reject) => {
            const products = getStoredProducts();
            const index = products.findIndex(p => p._id === id);

            if (index !== -1) {
                products[index] = { ...products[index], ...productData };
                saveStoredProducts(products);
                setTimeout(() => resolve(products[index]), 300);
            } else {
                setTimeout(() => reject(new Error("Product not found")), 300);
            }
        });
    },

    deleteProduct: async (id) => {
        return new Promise((resolve, reject) => {
            let products = getStoredProducts();
            const initialLength = products.length;
            products = products.filter(p => p._id !== id);

            if (products.length < initialLength) {
                saveStoredProducts(products);
                setTimeout(() => resolve({ message: "Deleted" }), 300);
            } else {
                setTimeout(() => reject(new Error("Product not found")), 300);
            }
        });
    }
};
