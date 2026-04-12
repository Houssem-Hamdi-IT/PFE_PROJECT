const mongoose = require('mongoose');

const contratSchema = new mongoose.Schema({
    objet: { type: String, required: true },
    montant: { type: Number },
    direction: { type: String }, 
    dateSignature: { type: Date },
    dateEffet: { type: Date },
    duree: { type: String },
    dateFin: { type: Date },
    datePreavis: { type: Date },

    fichier: { type: String, default: null },
  consultantJuridique: { type: mongoose.Schema.Types.ObjectId, ref: 'ConsultantJuridique', required: true },

    avocat: { type: mongoose.Schema.Types.ObjectId, ref: 'Avocat', required: true }, 
    affaire: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Affaire',
        required: true,
        unique: false // <--- DOIT ÊTRE FALSE (ou supprimez la ligne unique)
    },
    etat: {
    type: String,
    enum: ['en attente', 'accepté', 'refusé'],
    default: 'en attente'
  }
}, { timestamps: true });

module.exports = mongoose.models.Contrat || mongoose.model('Contrat', contratSchema);

