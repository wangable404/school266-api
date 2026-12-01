const Router = require('express')
const router = new Router();
const eventsController = require('../controllers/eventsController')

router.post('/create', eventsController.create)
router.get('/', eventsController.getAll)
router.put('/:id', eventsController.update);
router.patch('/:id', eventsController.update);
router.delete('/:id', eventsController.delete);

module.exports = router