const Router = require('express')
const router = new Router();
const galleryContorller = require('../controllers/galleryController')

router.post('/create', galleryContorller.create)
router.get('/', galleryContorller.getAll)
router.put('/:id', galleryContorller.partialUpdate)
router.delete('/:id', galleryContorller.delete)

module.exports = router