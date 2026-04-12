const express = require('express');
const router = express.Router();
const contratController = require('../controllers/contrat.Controller');
const authenticateToken=require('../middleware/auth');
const roleMiddleware =require('../middleware/rbac');
const affaireController = require('../controllers/affaire.Controller');


router.post('/ajouterContrat',authenticateToken,roleMiddleware('Consultant Juridique') ,contratController.createContrat);
router.get('/download/:filename', contratController.telechargerPDF);
//router.get('/Pdfs',authenticateToken,roleMiddleware('Avocat'),contratController.getPdfContratsByAvocat),
//router.put('/:id/accepter', authenticateToken,roleMiddleware('Avocat'),contratController.accepterContrat);
//router.put('/:id/refuser', authenticateToken,roleMiddleware('Avocat'),contratController.refuserContrat);
//router.get('/notifications',authenticateToken,roleMiddleware('Avocat'),contratController.getNotificationsForUser);


module.exports = router;
