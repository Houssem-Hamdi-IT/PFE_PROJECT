const express = require('express');
const router = express.Router();
const consultantJuridiqueController = require('../controllers/consultantJuridique.Controller');
const uploadImage = require('../middleware/multer');

//Route pour l'inscription d'un npuveau consultant juridique.
router.post('/register', uploadImage.single('imageProfile'), consultantJuridiqueController.registreConsultantJuridique);

//Route poue la modification d'un consultant juridique.
router.put('/update/:id', uploadImage.single('imageProfile'), consultantJuridiqueController.updateConsultantJuridique);

//Route pour la suppression d'un consultant juridique.
router.delete('/delete/:id', consultantJuridiqueController.deleteConsultantJuridique);

module.exports = router;