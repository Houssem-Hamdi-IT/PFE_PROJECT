const Contrat = require('../models/Contrat.model');
const Avocat = require('../models/avocat.model');
const ConsultantJuridique = require('../models/consultantJuridique.model');
const Utilisateur = require('../models/user.model'); // Nommé Utilisateur pour correspondre aux refs
const Affaire = require('../models/Affaire.model');
const path = require('path');
const fs = require('fs');
const generateContractPdf = require('../utils/generateContractPdf');
const Notification = require('../models/Notification.model');

const contratController = {};

contratController.createContrat = async (req, res) => {
  try {
    const {
      avocatNom,
      avocatPrenom,
      consultantJuridiqueNom,
      consultantJuridiquePrenom,
      numeroAffaire,
      etat,
      ...contratData
    } = req.body;

    if (!avocatNom || !avocatPrenom || !consultantJuridiqueNom || !consultantJuridiquePrenom || !numeroAffaire) {
      return res.status(400).json({ message: 'Champs requis manquants.' });
    }

    // Utilisation de Utilisateur (ex-User)
    const uAvocat = await Utilisateur.findOne({ nom: avocatNom, prenom: avocatPrenom });
    if (!uAvocat) return res.status(404).json({ message: "Utilisateur avocat introuvable." });

    const avocat = await Avocat.findOne({ utilisateur: uAvocat._id });
    if (!avocat) return res.status(404).json({ message: "Profil avocat introuvable." });

    const uConsultant = await Utilisateur.findOne({ nom: consultantJuridiqueNom, prenom: consultantJuridiquePrenom });
    if (!uConsultant) return res.status(404).json({ message: "Utilisateur consultant introuvable." });

    const consultant = await ConsultantJuridique.findOne({ utilisateur: uConsultant._id });
    if (!consultant) return res.status(404).json({ message: "Profil consultantJuridique introuvable." });

    const affairesTrouvees = await Affaire.find({ numeroAffaire: { $in: Array.isArray(numeroAffaire) ? numeroAffaire : [numeroAffaire] } });
    if (affairesTrouvees.length === 0) return res.status(404).json({ message: "Affaire introuvable." });

    // Création du contrat
    const contrat = new Contrat({
      ...contratData,
      avocat: avocat._id,
      consultantJuridique: consultant._id,
      affaire: affairesTrouvees[0]._id, 
      // Gestion de la casse pour l'état (souvenez-vous du bug précédent)
      etat: ['en attente', 'accepté', 'refusé'].includes(etat?.toLowerCase()) ? etat.toLowerCase() : 'en attente'
    });

    await contrat.save();

    // PDF Generation
    try {
      const fileName = `contrat_${contrat._id}.pdf`;
      const filePath = path.join(__dirname, '../pdfs', fileName);
      // On passe uAvocat et uConsultant si le PDF a besoin des noms/prénoms
      await generateContractPdf(contrat, uAvocat, uConsultant, affairesTrouvees, filePath);
      contrat.fichier = fileName;
      await contrat.save();
    } catch (pdfError) {
      console.error('Erreur PDF:', pdfError);
    }

    // SÉCURITÉ PUSH : Lier à l'avocat
    if (avocat.contrats) {
        avocat.contrats.push(contrat._id);
    } else {
        avocat.contrats = [contrat._id];
    }
    await avocat.save();

    /* Notification
    await Notification.create({
      destinataire: uAvocat._id,
      message: `Un nouveau contrat (Affaire: ${numeroAffaire}) a été créé pour vous.`,
    });*/

    return res.status(201).json(contrat);

  } catch (err) {
    console.error('Erreur création contrat :', err);
    return res.status(500).json({ message: 'Erreur interne.', error: err.message });
  }
};

contratController.refuserContrat = async (req, res) => {
  const { id } = req.params;
  try {
    const contrat = await Contrat.findByIdAndUpdate(
      id,
      { etat: 'refusé' },
      { new: true }
    );
    if (!contrat) return res.status(404).json({ message: 'Contrat introuvable' });
    res.json({ message: 'Contrat refusé avec succès', contrat });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur', error: err.message });
  }
};

contratController.getNotificationsForUser = async (req, res) => {
  try {
    console.log('User ID from token:', req.user.userId);

    const notifications = await Notification.find({ destinataire: req.user.userId }).sort({ date: -1 });
    return res.status(200).json(notifications);
  } catch (err) {
    console.error('Erreur lors de la récupération des notifications :', err);
    return res.status(500).json({ message: 'Erreur serveur.' });
  }
};

contratController.telechargerPDF = async (req, res) => {
  try {
    const nomFichier = req.params.filename;
    // On remonte d'un niveau car le contrôleur est dans /controllers et le dossier est dans /pdfs
    const cheminFichier = path.join(__dirname, '../pdfs', nomFichier);

    if (fs.existsSync(cheminFichier)) {
      // res.download force le navigateur à ouvrir la boîte de dialogue "Enregistrer sous"
      return res.download(cheminFichier);
    } else {
      return res.status(404).json({ message: "Fichier non trouvé sur le serveur." });
    }
  } catch (error) {
    res.status(500).json({ message: "Erreur lors du téléchargement", error: error.message });
  }
};

 module.exports = contratController;