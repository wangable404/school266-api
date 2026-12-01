const Router = require("express");
const router = new Router();
const dashboardController = require("../controllers/dashboardController");

router.post("/create", dashboardController.create);
router.get("/", dashboardController.getAll);
router.post("/save-month", dashboardController.saveMonthEndStats);
router.patch("/:id", dashboardController.updateCount);

module.exports = router;
