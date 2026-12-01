const Router = require('express')
const router = new Router();
const achivmentsContorller = require('../controllers/achivmentsController')

router.post('/create', achivmentsContorller.create)
router.get('/', achivmentsContorller.getAll)
router.patch('/:id', achivmentsContorller.partialUpdate)
router.delete('/:id', achivmentsContorller.delete)

module.exports = router