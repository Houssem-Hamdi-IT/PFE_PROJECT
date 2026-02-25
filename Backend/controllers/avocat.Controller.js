const Avocat = require('../models/avocat.model');
const Utilisateur = require('../models/utilisateur.model');
const bcryptjs = require('bcryptjs');
const uploadImage = require('../middleware/multer');
const avocatController = {}; //Initilisation de l'objet avocatController pour stocker les méthodes du contrôleur.


avocatController.registreAvocat = async (req, res) => {
    try{
        const {
            nom,
            prenom,
            email,
            password,
            phoneNumber,
            adresse,
            honoraires,
            region,
            degreJuridication
        } = req.body;
        
        //Vérification si l'utilisateur existe déjà.
        const existingUser = await Utilisateur.findOne({email});
        if (existingUser) {
            return res.status(400).json({message: "L'utilisateur existe déjà !"});
        }

        //Hachage du mot de passe.
        const hashedPassword = await bcryptjs.hash(password, 10);
        
        //Importation de l'image de profil.
        let imageProfile = '';
        if (req.file) {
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
        await newUtilisateur.save(); //await : Attendre que la promesse soit résolue avant de continuer l'exécution du code.

        //Création de l'avocat avec son degré de juridication.
        const newAvocat = new Avocat(
            {
                utilisateur: newUtilisateur._id,
                adresse,
                honoraires,
                region,
                dateDebutConvention: null,
                dateFinConvention: null,
                degreJuridication
            }
        );
        await newAvocat.save();

        res.status(201).json({message: "Avocat inscrit avec succès !", utilisateur: newUtilisateur, avocat: newAvocat});
    }
    catch (error){
        res.status(500).json({message: "Erreur lors de l'inscription.", error});
    }
};

module.exports = avocatController;