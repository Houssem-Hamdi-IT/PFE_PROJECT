const express = require('express');
const router = express.Router();
const avocatController = require('../controllers/avocat.Controller');
const uploadImage = require('../middleware/multer');

// ⚠️ NOM EXACT DU CHAMP: imageProfile
router.post('/register-avocat', uploadImage.single('imageprofile'), avocatController.registreAvocat);

// Récupérer tous les avocats
router.get('/Avocats', avocatController.getAllAvocatSorted);

module.exports = router;