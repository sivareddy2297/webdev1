const router = require("express").Router();
const noteCtrl = require("../controllers/note.controller");
const auth = require("../middleware/auth.middleware");

router.post("/", auth, noteCtrl.createNote);
router.get("/", auth, noteCtrl.getNotes);

module.exports = router;