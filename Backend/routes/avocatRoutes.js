const express = require('express');
const router = express.Router();
const avocatController = require('../controllers/avocat.Controller');
const uploadImage = require('../middleware/multer');

//Route pour l'inscription d'un nouveau avocat.
router.post('/register', uploadImage.single('imageProfile'), avocatController.registreAvocat);

//Route pour la mise à jour des informations d'un avocat.
router.put('/update/:id', uploadImage.single('imageProfile'), avocatController.updateAvocat);

//Route pour la suppression d'un avocat.
router.delete('/delete/:id', avocatController.deleteAvocat);

module.exports = router;