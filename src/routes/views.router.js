const { Router } = require('express');
const ProductModel = require('../models/product.model');
const CartModel = require('../models/cart.model');

const router = Router();

router.get('/products', async (req, res) => {
    try {
        const { limit = 10, page = 1, sort, query } = req.query;
        let filter = {};
        if (query) {
            if (query === 'true' || query === 'false') filter.status = query === 'true';
            else filter.category = query;
        }

        let options = { page: parseInt(page), limit: parseInt(limit), lean: true };
        if (sort) options.sort = { price: sort === 'asc' ? 1 : -1 };

        const result = await ProductModel.paginate(filter, options);

        res.render('products', {
            status: 'success',
            payload: result.docs,
            totalPages: result.totalPages,
            prevPage: result.prevPage,
            nextPage: result.nextPage,
            page: result.page,
            hasPrevPage: result.hasPrevPage,
            hasNextPage: result.hasNextPage
        });
    } catch (error) {
        res.status(500).send('Error interno del servidor');
    }
});

router.get('/products/:pid', async (req, res) => {
    try {
        const product = await ProductModel.findById(req.params.pid).lean();
        if (!product) return res.status(404).send('Producto no encontrado');
        
        res.render('productDetail', { product });
    } catch (error) {
        res.status(500).send('Error interno del servidor');
    }
});

router.get('/carts/:cid', async (req, res) => {
    try {
        const cart = await CartModel.findById(req.params.cid).populate('products.product').lean();
        if (!cart) return res.status(404).send('Carrito no encontrado');

        res.render('cart', { cart });
    } catch (error) {
        res.status(500).send('Error interno del servidor');
    }
});

module.exports = router;