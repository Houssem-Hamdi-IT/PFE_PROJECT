const mongoose = require ('mongoose');
const Schema = mongoose.Schema;

//Préparation du schéma de données pour les rôles.
const roleSchema = new Schema(
    {
        nom: {type: String, required: true, unique: true},
        description: {type: String, required: true}
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Role', roleSchema);