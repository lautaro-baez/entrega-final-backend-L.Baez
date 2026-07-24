const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const URI = 'mongodb+srv://lautaro-baez:1234hola@backend-1.be1wyjz.mongodb.net/?appName=backend-1';
        
        await mongoose.connect(URI);
        console.log('Base de datos conectada exitosamente a MongoDB Local');
    } catch (error) {
        console.error('Error conectando a la base de datos:', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;