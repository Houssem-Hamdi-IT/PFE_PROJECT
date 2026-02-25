const mongoose = require ('mongoose');
const Schema = mongoose.Schema;

//Préparation du schéma de données pour les consultants juridiques.
const consultantJuridiqueSchema = new Schema(
    {
        utilisateur: {type: Schema.Types.ObjectId, ref: 'Utilisateur', required: true}, //Référence à l'utilisateur associé au consultant juridique.
        cin: {type: String},
        matricule: {type: String},
        ficheCarriere: {type: String},
        decisionPromotions: {type: String}
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('ConsultantJuridique', consultantJuridiqueSchema);