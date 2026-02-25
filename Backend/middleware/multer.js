const multer = require('multer');
const path = require('path'); //Changer une chaîne de caractères en un path url.

const storage = multer.diskStorage(
  {
    destination: function (req, file, cb) {
      cb(null, 'uploads/'); //Dossier de destination pour les fichiers téléchargés.
    },
    filename: function (req, file, cb) {
      cb(null, Date.now() + path.extname(file.originalname)); //Génèrer un nom de fichier unique en utilisant la date actuelle et l'extension du fichier d'origine.
    }
  }
);

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|pdf/; //Autoriser les formats de fichiers suivants : jpeg, jpg, png, pdf.
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase()); //Vérifier si l'extension du fichier correspond aux formats autorisés.
  const mimetype = allowedTypes.test(file.mimetype); //Vérifier si le contenu du fichier correspond aux formats autorisés.

  if (extname && mimetype) {
    return cb(null, true);
  }
  else {
    cb('Erreur: Formats autorisés: jpeg, jpg, png, pdf.');
  }
};

const uploadImage = multer(
  {
    storage: storage,
    fileFilter: fileFilter,
    limits: {fileSize: 5 * 1024 * 1024} 
  }
);

module.exports = uploadImage;