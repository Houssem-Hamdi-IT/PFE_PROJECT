const express = require('express');
const router=express.Router();
const affaireController=require('../controllers/affaire.Controller');
const roleMiddleware =require('../middleware/rbac');
const authenticateToken=require('../middleware/auth');



router.post('/add_Affaire',authenticateToken, affaireController.addAffaire);
router.post('/assign_avocat',authenticateToken,roleMiddleware('Consultant'),affaireController.assignAvocatToAffaire);
router.get('/allAffaires',authenticateToken,roleMiddleware('Consultant'),affaireController.getAllAffaires);


router.get('/avocats-eligibles/:affaireId', authenticateToken,roleMiddleware('Consultant'),affaireController.getAvocatsEligibles);
router.post('/assign-tribunal',authenticateToken,roleMiddleware('Consultant'),affaireController.assignTribunalToAffaire);
router.get('/rechercheAffaire/:numeroAffaire',authenticateToken,roleMiddleware('Consultant'),affaireController.searchAffaire);
router.get('/compatibles/:affaireId',authenticateToken,roleMiddleware('Consultant'),affaireController.getTribunauxCompatible);
router.post('/assign-consignation',authenticateToken,roleMiddleware('Consultant'),affaireController.assigneConsignation);
router.post('/assign-saisie',authenticateToken,roleMiddleware('Consultant'),affaireController.assigneSaisie);
router.post('/assign-jugement',authenticateToken,roleMiddleware('Consultant'),affaireController.assigneJugement);
router.get('/mes-affaires',authenticateToken,roleMiddleware('Avocat'),affaireController.getAffairesByAvocat);
router.delete('/supprimerAffaire/:affaireId',affaireController.supprimerAffaire);
router.get('/degre-juridique',authenticateToken,roleMiddleware('Admin'),affaireController.countByDegreJuridique);
router.get('/count-by-degre-avec-affaires',authenticateToken,roleMiddleware('Admin'),affaireController.countAvocatsByDegreWithAffaires);
router.get('/payments',authenticateToken,roleMiddleware('Admin'),affaireController.getPaymentStatistics);
router.get('/typeClient',authenticateToken,roleMiddleware('Admin'),affaireController.getAffairesCountByTypeClient);
router.get('/statutAffaire',authenticateToken,roleMiddleware('Admin'),affaireController.getAffairesStatusCount);
router.get('/avocats',authenticateToken, roleMiddleware('Consultant'),affaireController.getAllAvocatsWithAffaireCount);



module.exports = router;




