const Router = require("express");
const router = new Router();
const clubsController = require("../controllers/clubsController");

router.post("/create", clubsController.create);
router.get("/", clubsController.getAll);
router.put("/:id", clubsController.update);
router.patch("/:id", clubsController.update);
router.delete("/:id", clubsController.delete);

module.exports = router;
