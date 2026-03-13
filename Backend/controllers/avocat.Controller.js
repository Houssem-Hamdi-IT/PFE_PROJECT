const Avocat = require('../models/avocat.model');
const Utilisateur = require('../models/user.model');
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
            phone,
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
                phone,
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
    catch (error) {
        res.status(500).json({message : "Erreur lors de l'inscription du consultant juridique.", error});
    }
};

avocatController.updateAvocat = async (req, res) => {
    try {
        const {
            id
        } = req.params;
        const {
            nom,
            prenom,
            email,
            password,
            phone,
            adresse,
            honoraires,
            region,
            isActive,
        } = req.body;

        const avocat = await Avocat.findById(id).populate('utilisateur');
        if (!avocat) {
            return res.status(404).json({ message: "Avocat non trouvé !" });
        }

        //Mise à jour des informations de l'utilisateur.
        const utilisateur = await Utilisateur.findById(avocat.utilisateur._id);
        utilisateur.nom    = nom    || utilisateur.nom;
        utilisateur.prenom = prenom || utilisateur.prenom;
        utilisateur.email  = email  || utilisateur.email;
        utilisateur.phone  = phone  || utilisateur.phone;
        utilisateur.isActive = isActive !== undefined ? isActive : utilisateur.isActive;
        if (password) {
            utilisateur.password = await bcryptjs.hash(password, 10);
        }
        await utilisateur.save();

        //Mise à jour des informations de l'avocat.
        avocat.adresse = adresse || avocat.adresse;
        avocat.honoraires = honoraires || avocat.honoraires;
        avocat.region = region || avocat.region;
        await avocat.save();
        res.status(200).json({message: "Avocat mis à jour avec succès !", utilisateur, avocat});
    }
    catch (error) {
        res.status(500).json({ message: "Erreur lors de la mise à jour de l'avocat.", error });
    }
};

avocatController.deleteAvocat = async (req, res) => {
    try {
        const { id } = req.params;
        const avocat = await Avocat.findById(id);
        if (!avocat) {
            return res.status(404).json({ message: "Avocat non trouvé !" });
        }
        await Utilisateur.findByIdAndDelete(avocat.utilisateur);
        await Avocat.findByIdAndDelete(id);
        res.status(200).json({ message: "Avocat supprimé avec succès !" });
    }
    catch (error) {
        res.status(500).json({ message: "Erreur lors de la suppression de l'avocat.", error });
    }
};

avocatController.u

module.exports = avocatController;