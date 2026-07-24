const mongoose = require('mongoose');
const ProductModel = require('./models/product.model');

const URI = 'mongodb+srv://lautaro-baez:1234hola@backend-1.be1wyjz.mongodb.net/?appName=backend-1';

const seedProducts = async () => {
    try {
        await mongoose.connect(URI);
        console.log('Conectado a la base de datos para inyectar datos...');

        await ProductModel.deleteMany({});
        console.log('Productos antiguos eliminados.');

        const productsToInsert = [];
        for (let i = 1; i <= 15; i++) {
            productsToInsert.push({
                title: `Producto de Prueba ${i}`,
                description: `Esta es la descripción del producto número ${i}`,
                code: `COD-${i}`,
                price: Math.floor(Math.random() * 5000) + 100,
                status: true,
                stock: Math.floor(Math.random() * 50) + 1,
                category: i % 2 === 0 ? 'Electrónica' : 'Ropa',
                thumbnails: []
            });
        }

        await ProductModel.insertMany(productsToInsert);
        console.log('¡15 productos insertados con éxito!');

        mongoose.disconnect();
        console.log('Proceso terminado. Ya puedes iniciar tu servidor.');

    } catch (error) {
        console.error('Error inyectando datos:', error);
        mongoose.disconnect();
    }
};

seedProducts();