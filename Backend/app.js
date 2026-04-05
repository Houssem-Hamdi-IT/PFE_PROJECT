const express = require('express'); //Importation du framework express.js
const cors = require('cors');
const app = express(); //Initialisation de l'app
const consultantJuridiqueRoutes = require('./routes/consultantJuridiqueRoutes');
const avocatRoutes = require('./routes/avocatRoutes');
const roleRoutes=require('./routes/roleRoutes');
const authRoutes=require('./routes/authRoutes');
const affaireRoutes = require('./routes/affaireRoutes');
const contratRoutes = require('./routes/contratRoutes');
const passwordRoutes=require('./routes/passwordRoutes');
const userRoutes=require('./routes/userRoutes')



app.use('/uploads', express.static('uploads')); //Permet d'accéder aux fichiers dans le dossier uploads.
app.use(cors()); //L'app utilise cors
app.use(express.json()); //L'app utilise le json pour l'échange de données

app.use('/consultantJuridique', consultantJuridiqueRoutes);
app.use('/avocat', avocatRoutes);
app.use('/roles',roleRoutes);
app.use('/auth',authRoutes);
app.use('/affaire', affaireRoutes);
app.use('/contrat', contratRoutes);
app.use('/password',passwordRoutes)
app.use('/user',userRoutes)



module.exports = app; //Exportation de l'app pour pouvoir l'utiliser dans d'autres fichiers