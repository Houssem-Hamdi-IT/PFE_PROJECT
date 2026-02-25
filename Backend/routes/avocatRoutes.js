const express = require('express');
const router = express.Router();
const avocatController = require('../controllers/avocat.Controller');
const uploadImage = require('../middleware/multer');

//Route pour l'inscription d'un nouveau avocat.
router.post('/register', uploadImage.single('imageProfile'), avocatController.registreAvocat);

module.exports = router;