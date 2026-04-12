const express = require('express');
const router=express.Router();
const affaireController=require('../controllers/affaire.Controller');
const roleMiddleware =require('../middleware/rbac');
const authenticateToken=require('../middleware/auth');



router.post('/add_Affaire',authenticateToken, affaireController.addAffaire);
router.post('/assign_avocat',authenticateToken,roleMiddleware('Consultant'),affaireController.assignAvocatToAffaire);
router.get('/allAffaires',authenticateToken,roleMiddleware('Consultant Juridique'),affaireController.getAllAffaires);
router.get('/avocats-eligibles/:affaireId', authenticateToken,roleMiddleware('Consultant'),affaireController.getAvocatsEligibles);
router.post('/assign-tribunal',authenticateToken,roleMiddleware('Consultant'),affaireController.assignTribunalToAffaire);
router.get('/rechercheAffaire/:numeroAffaire',authenticateToken,roleMiddleware('Consultant'),affaireController.searchAffaire);
router.get('/compatibles/:affaireId',authenticateToken,roleMiddleware('Consultant'),affaireController.getTribunauxCompatible);
module.exports = router;




