const consultantJuridique = require('../models/consultantJuridique.model');
const Utilisateur = require('../models/utilisateur.model');
const bcryptjs = require('bcryptjs');
const uploadImage = require('../middleware/multer');
const consultantJuridiqueController = {};

consultantJuridiqueController.registreConsultantJuridique = async (req, res) => {
    try
    {
        const {
            nom,
            prenom,
            email,
            password,
            phoneNumber,
            cin,
            matricule,
            ficheCarriere,
            decisionPromotions
        } = req.body;

        //Vérification si l'utilisateur existe déjà.
        const existingUser = await Utilisateur.findOne({email});
        if (existingUser) {
            return res.status(400).json({message : "L'utilisateur existe déjà !"});
        }

        //Hachage du mot de passe.
        const hashedPassword = await bcryptjs.hash(password, 10);

        //Importation de l'image de profil.
        let imageProfile = '';
        if (req.file){
            imageProfile = 'http://localhost:3030/uploads/' + req.file.filename;
        }

        //Création d'un nouveau utilisateur.
        const newUtilisateur = new Utilisateur(
            {
                nom,
                prenom,
                email,
                password: hashedPassword,
                phoneNumber,
                imageProfile,
                isActive: false
            }
        );
        await newUtilisateur.save();

        //Création d'un nouveau consultant juridique.
        const newConsultantJuridique = new consultantJuridique(
            {
                utilisateur: newUtilisateur._id,
                cin,
                matricule,
                ficheCarriere,
                decisionPromotions
            }
        );
        await newConsultantJuridique.save();

        res.status(201).json({message : "Consultant juridique inscrit avec succès !", utilisateur: newUtilisateur, consultantJuridique: newConsultantJuridique});
    }
    catch (error) {
        res.status(500).json({message : "Erreur lors de l'inscription du consultant juridique.", error});
    }
};

module.exports = consultantJuridiqueController;