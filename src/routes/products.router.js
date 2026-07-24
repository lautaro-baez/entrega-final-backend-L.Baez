const { Router } = require('express');
const ProductModel = require('../models/product.model');

const router = Router();

router.get('/', async (req, res) => {
    try {
        let { limit = 10, page = 1, sort, query } = req.query;
        limit = parseInt(limit);
        page = parseInt(page);

        let filter = {};
        if (query) {
            if (query === 'true' || query === 'false') {
                filter.status = query === 'true';
            } else {
                filter.category = query;
            }
        }

        let options = {
            page,
            limit,
            lean: true
        };

        if (sort) {
            options.sort = { price: sort === 'asc' ? 1 : -1 };
        }

        const result = await ProductModel.paginate(filter, options);

        const baseUrl = req.protocol + '://' + req.get('host') + req.baseUrl;
        const queryParams = Object.keys(req.query)
            .filter(key => key !== 'page')
            .map(key => `${key}=${req.query[key]}`)
            .join('&');
            
        const buildLink = (p) => `${baseUrl}?page=${p}${queryParams ? '&' + queryParams : ''}`;

        res.json({
            status: 'success',
            payload: result.docs,
            totalPages: result.totalPages,
            prevPage: result.prevPage,
            nextPage: result.nextPage,
            page: result.page,
            hasPrevPage: result.hasPrevPage,
            hasNextPage: result.hasNextPage,
            prevLink: result.hasPrevPage ? buildLink(result.prevPage) : null,
            nextLink: result.hasNextPage ? buildLink(result.nextPage) : null
        });
    } catch (error) {
        res.status(500).json({ status: 'error', error: error.message });
    }
});


module.exports = router;