const router = require("express").Router();
const ctrl = require("../controllers/userController");
const auth = require("../middlewares/authMiddleware");
const role = require("../middlewares/roleMiddleware");

router.get("/:id", auth, (req, res, next) => {
    if (req.user.role !== "ADMIN" && req.user.id !== +req.params.id) {
        return res.status(403).json({ message: "Forbidden" });
    }
    next();
}, ctrl.getUser);

router.get("/", auth, role("ADMIN"), ctrl.getAll);

router.patch("/:id/block", auth, (req, res, next) => {
    if (req.user.role !== "ADMIN" && req.user.id !== +req.params.id) {
        return res.status(403).json({ message: "Forbidden" });
    }
    next();
}, ctrl.block);

module.exports = router;