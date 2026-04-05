const mongoose = require('mongoose');

const affaireSchema = new mongoose.Schema({
  numeroAffaire: { type: String, required: true },
  objet: { type: String, default: null },

  avocat:    { type: mongoose.Schema.Types.ObjectId, ref: 'Avocat',    default: null },
  tribunal:  { type: mongoose.Schema.Types.ObjectId, ref: 'Tribunal',  default: null },
  saisies:      [{ type: mongoose.Schema.Types.ObjectId, ref: 'Saisie'      }],
  consignations:[{ type: mongoose.Schema.Types.ObjectId, ref: 'Consignation'}],

  dateConvocation:    { type: Date, default: null },
  degreJuridique: {
    type: String,
    enum: ['1er degré', '2ème degré', '3ème degré'],
    required: true
  },
  dateCloture:        { type: Date, default: null },
  clotureApresReception: { type: Boolean, default: false },
  remarques:          { type: String, default: null },

  reclamation: {
    type: {
      type: String,
      enum: ['retard', 'annulation', 'autre'],
      required: true
    },
  },

 
  typeClient: {
    type: String,
    enum: ['fournisseur', 'assurance', 'employe'],
    required: true
  },
  consultantJuridique: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'ConsultantJuridique',
    required: true 
  },

  
  referenceConvention: { type: String, default: null }
}, { timestamps: true });

module.exports = mongoose.model('Affaire', affaireSchema);
