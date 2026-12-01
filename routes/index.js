const Router = require('express')
const router = new Router()
const achivmentsRouter = require('./achivmentsRouter')
const clubsRouter = require('./clubsRouter')
const eventsRouter = require('./eventsRouter')
const galleryRouter = require('./galleryRouter')
const dashboardRouter = require('./dashboardRouter')
const parentalRouter = require('./parentalRouter')

router.use('/achivments', achivmentsRouter)
router.use('/dashboard', dashboardRouter)
router.use('/clubs', clubsRouter)
router.use('/events', eventsRouter)
router.use('/gallery', galleryRouter)
router.use('/parents', parentalRouter)

module.exports = router;