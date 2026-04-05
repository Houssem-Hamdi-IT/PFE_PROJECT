const multer = require('multer');
const path = require('path');
const fs = require('fs');

// 🔹 Crée le dossier uploads s'il n'existe pas
const uploadDir = 'uploads';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
  console.log("✅ Dossier uploads créé !");
}

// 🔹 Configuration du stockage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + path.extname(file.originalname);
    cb(null, uniqueName);
  }
});

// 🔹 Filtre des fichiers (images et PDF)
const fileFilter = (req, file, cb) => {
  console.log("🔥 FILE reçu :", file.mimetype, file.originalname); // debug
  if (file.mimetype.startsWith('image/') || file.mimetype === 'application/pdf') {
    cb(null, true);
  } else {
    cb(new Error('Formats autorisés : images (jpg, png, etc.) ou PDF'));
  }
};

// 🔹 Limite de 5MB
const uploadImage = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }
});

module.exports = uploadImage;