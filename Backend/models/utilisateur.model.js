const mongoose = require ('mongoose');
const Schema = mongoose.Schema;

//Préparation du schéma de données pour les utilisateurs.
const utilisateurSchema = new Schema(
    {
        nom: {type: String, required: true},
        prenom: {type: String, required: true},
        email: {type: String, required: true, unique: true},
        password: {type: String, required: true},
        phoneNumber: {type: Number, required: true},
        imageProfil: {type: String},
        isActive: {type: Boolean, default: false},
        dateCreation: {type: Date, default: Date.now},
        resetPasswordToken: {type: String, default: null}, //Champ pour stocker le token de réinitialisation du mot de passe.
        resetPasswordExpires: {type: Date, default: null} //Champ pour stocker la date d'expiration du token de réinitialisation du mot de passe.
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Utilisateur', utilisateurSchema);