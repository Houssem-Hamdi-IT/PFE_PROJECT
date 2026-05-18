const express = require('express');
const router=express.Router();
const uploadImage = require('../middleware/multer');  // Assure-toi d'importer multer ici
const dossierController=require('../controllers/dossier.Controller');
const authenticateToken=require('../middleware/auth');
const roleMiddleware =require('../middleware/rbac');



router.post('/ajouter-Dossier', authenticateToken,uploadImage.array('imagesFichier', 10),roleMiddleware('Avocat'),dossierController.AjouterDossier);
router.get('/Dossiers',authenticateToken,roleMiddleware('Consultant'),dossierController.AfficherTousLesDossiers),
router.get('/dossier/:id',authenticateToken,roleMiddleware('Consultant'),dossierController.AfficherDetailsDossier);
module.exports = router;

