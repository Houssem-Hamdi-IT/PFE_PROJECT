const mongoose = require ('mongoose');
const Schema = mongoose.Schema;

//Préparation du schéma de données pour les avocats.
const avocatSchema = new Schema(
    {
        utilisateur: {type: Schema.Types.ObjectId, ref: 'User', required: true},
         contrats: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Contrat' }] , //Référence à l'utilisateur associé à l'avocat.
            affairesAttribuees: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Affaire' }],

         adresse: {type: String, required: true},
        dateDebutConvention: {type: Date, default: null},
        dateFinConvention: {type: Date, default: null},
        region: {type: String},
        honoraires: {type: Number},
        degreJuridication: {
            type: String,
            enum: ['Première Instance', 'Appel', 'Cassation'],
            default: 'Première Instance'
        }
    },
    
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Avocat', avocatSchema);