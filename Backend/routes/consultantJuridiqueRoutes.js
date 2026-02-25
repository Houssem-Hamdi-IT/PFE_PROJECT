const express = require('express');
const router = express.Router();
const consultantJuridiqueController = require('../controllers/consultantJuridique.Controller');
const uploadImage = require('../middleware/multer');

//Route pour l'inscription d'un npuveau consultant juridique.
router.post('/register', uploadImage.single('imageProfile'), consultantJuridiqueController.registreConsultantJuridique);

module.exports = router;