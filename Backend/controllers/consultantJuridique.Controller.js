const consultantJuridique = require('../models/consultantJuridique.model');
const Utilisateur = require('../models/user.model');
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
            phone,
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
                phone,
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

consultantJuridiqueController.updateConsultantJuridique = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            nom, prenom, email, password,
            phone, ficheCarriere,
            decisionPromotions, isActive
        } = req.body;

        const existingConsultantJuridique = await consultantJuridique
            .findById(id)
            .populate('utilisateur');

        if (!existingConsultantJuridique) {
            return res.status(404).json({ message: "Consultant juridique non trouvé !" });
        }

        //  Vérifier que l'utilisateur lié existe
        const utilisateur = existingConsultantJuridique.utilisateur;
        if (!utilisateur) {
            return res.status(404).json({ message: "Utilisateur lié introuvable !" });
        }

        //  Mise à jour des champs utilisateur
        utilisateur.nom    = nom    || utilisateur.nom;
        utilisateur.prenom = prenom || utilisateur.prenom;
        utilisateur.email  = email  || utilisateur.email;
        utilisateur.phone  = phone  || utilisateur.phone;
        utilisateur.isActive = isActive !== undefined ? isActive : utilisateur.isActive;

        //  Mise à jour de l'image si fournie
        if (req.file) {
            utilisateur.imageProfile = 'http://localhost:3030/uploads/' + req.file.filename;
        }

        //  Mise à jour du mot de passe si fourni
        if (password) {
            utilisateur.password = await bcryptjs.hash(password, 10);
        }

        await utilisateur.save();

        // ✅ Mise à jour des champs consultant
        existingConsultantJuridique.ficheCarriere      = ficheCarriere      || existingConsultantJuridique.ficheCarriere;
        existingConsultantJuridique.decisionPromotions = decisionPromotions || existingConsultantJuridique.decisionPromotions;

        await existingConsultantJuridique.save();

        res.status(200).json({
            message: "Consultant juridique mis à jour avec succès !",
            consultantJuridique: existingConsultantJuridique
        });

    }
    catch (error) {
        res.status(500).json({ message: "Erreur lors de la mise à jour du consultant juridique.", error });
    }
};

consultantJuridiqueController.deleteConsultantJuridique = async (req, res) => {
    try
    {
        const {
            id
        } = req.params;

        //Vérification si le consultant juridique existe.
        const existingConsultantJuridique = await consultantJuridique.findById(id);
        if (!existingConsultantJuridique) {
            return res.status(404).json({message : "Consultant juridique non trouvé !"});
        }

        await Utilisateur.findByIdAndDelete(existingConsultantJuridique.utilisateur);
        await consultantJuridique.findByIdAndDelete(id);
        res.status(200).json({message : "Consultant juridique supprimé avec succès !"});
    }
    catch (error) {
        res.status(500).json({message : "Erreur lors de la suppression du consultant juridique.", error});
    }
};

module.exports = consultantJuridiqueController;