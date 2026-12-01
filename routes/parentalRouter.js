const Router = require('express')
const router = new Router();
const parentalController = require('../controllers/parentalController')

router.post('/create', parentalController.create)
router.get('/', parentalController.getAll)
router.put('/:id', parentalController.update);
router.patch('/:id', parentalController.update);
router.delete('/:id', parentalController.delete);

module.exports = router