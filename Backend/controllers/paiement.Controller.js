const Consignation = require('../models/Consignation.model');
const stripe = require('../utils/stripeClient');

const paiementController = {};

const Affaire = require('../models/Affaire.model');

paiementController.getConsignationByNumeroAffaire = async (req, res) => {
  try {
    const { numAffaire } = req.params;

    // 1️⃣ Chercher l'affaire par son numéro
    const affaire = await Affaire.findOne({ numeroAffaire: numAffaire });
    if (!affaire) {
      return res.status(404).json({ error: 'Affaire introuvable' });
    }

    // 2️⃣ Chercher la consignation liée à cette affaire
    const consignation = await Consignation.findOne({ affaire: affaire._id });
    if (!consignation) {
      return res.status(404).json({ error: 'Consignation introuvable pour cette affaire' });
    }

    // 3️⃣ Retourner les infos
    res.json({
      montant: consignation.montant,
      paymentStatus: consignation.paymentStatus,
      consignationId: consignation._id,
      affaire: affaire.numeroAffaire
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};




paiementController.createPaymentIntentForConsignation = async (req, res) => {
  try {
    const { consignationId } = req.body;
    if (!consignationId) {
      return res.status(400).json({ error: 'consignationId requis' });
    }

    // ➜ Lire la consignation en DB
    const consignation = await Consignation.findById(consignationId);
    if (!consignation) {
      return res.status(404).json({ error: 'Consignation non trouvée' });
    }

    if (consignation.paymentStatus === 'paid') {
      return res.status(400).json({ error: 'Cette consignation est déjà payée' });
    }

    // ➜ Stripe attend des centimes
    const amount = Math.round(consignation.montant * 100);

    // ➜ Créer le PaymentIntent
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: 'usd',
      payment_method_types: ['card'],
    });

    res.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
      montant: consignation.montant
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur création PaymentIntent' });
  }
};


paiementController.confirmPayment = async (req, res) => {
  try {
    const { paymentIntentId, consignationId } = req.body;
    if (!paymentIntentId || !consignationId) {
      return res.status(400).json({ error: 'paymentIntentId et consignationId requis' });
    }

    // ➜ Vérifier le statut du paiement chez Stripe
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
    if (paymentIntent.status !== 'succeeded') {
      return res.status(400).json({ error: 'Le paiement n\'est pas encore confirmé par Stripe' });
    }

    // ➜ Marquer la consignation comme payée
    await Consignation.findByIdAndUpdate(consignationId, { paymentStatus: 'paid' });

    res.json({ status: 'COMPLETED' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur confirmation paiement' });
  }
};

module.exports = paiementController;
