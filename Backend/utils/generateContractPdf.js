const fs = require('fs');
const PDFDocument = require('pdfkit');
const path = require('path');

const Avocat = require('../models/avocat.model');
const ConsultantJuridique = require('../models/consultantJuridique.model');

const generateContractPdf = (contrat, avocatId, consultantJuridiqueId, affaires, outputPath) => {
  return new Promise(async (resolve, reject) => {
    try {

      const doc = new PDFDocument({
        size: 'A4',
        margin: 40
      });

      const dir = path.dirname(outputPath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }

      const stream = fs.createWriteStream(outputPath);
      doc.pipe(stream);

      // ================= COLORS =================
      const orange = '#F57C00';
      const dark = '#222222';
      const lightGray = '#F5F5F5';

      // ================= HEADER =================
      doc.rect(0, 0, 600, 80).fill(orange);

      doc
        .fillColor('white')
        .fontSize(20)
        .font('Helvetica-Bold')
        .text('CONTRAT PROFESSIONNEL', 50, 30);

      // ================= DATA =================
      const [avocat, consultantJuridique] = await Promise.all([
        Avocat.findById(avocatId).populate('utilisateur'),
        ConsultantJuridique.findById(consultantJuridiqueId).populate('utilisateur')
      ]);

      let y = 110;

      // ================= CARD FUNCTION =================
      const drawCard = (title, x, y, width, height) => {

        doc.rect(x + 3, y + 3, width, height).fill('#e0e0e0');
        doc.rect(x, y, width, height).fill(lightGray);
        doc.rect(x, y, width, 5).fill(orange);

        doc
          .fillColor(dark)
          .fontSize(12)
          .font('Helvetica-Bold')
          .text(title, x + 10, y + 15);
      };

      // ================= CONTRAT =================
      drawCard('INFORMATIONS CONTRAT', 40, y, 515, 160);

      doc.fillColor(dark).fontSize(10);

      doc.text(`Objet : ${contrat.objet}`, 60, y + 40);
      doc.text(`Montant : ${contrat.montant} DNT`, 60, y + 60);
      doc.text(`Direction : ${contrat.direction}`, 60, y + 80);
      doc.text(`Durée : ${contrat.duree}`, 60, y + 100);

      y += 180;

      // ================= AVOCAT =================
      drawCard('AVOCAT', 40, y, 250, 120);

      doc.text(`${avocat?.utilisateur?.nom} ${avocat?.utilisateur?.prenom}`, 60, y + 40);
      doc.text(avocat?.utilisateur?.email || 'N/A', 60, y + 60);

      // ================= CONSULTANT =================
      drawCard('CONSULTANT JURIDIQUE', 305, y, 250, 120);

      doc.text(`${consultantJuridique?.utilisateur?.nom} ${consultantJuridique?.utilisateur?.prenom}`, 325, y + 40);
      doc.text(consultantJuridique?.utilisateur?.email || 'N/A', 325, y + 60);

      y += 140;

      // ================= AFFAIRES =================
      drawCard('AFFAIRES CONCERNÉES', 40, y, 515, 140);

      let ay = y + 40;

      affaires.forEach((a) => {
        doc.text(`• ${a.numeroAffaire} - ${a.objet}`, 60, ay);
        ay += 18;
      });

      // ================= SIGNATURES (AJOUT FINAL) =================

      let sigY = 650;

      // ligne séparation orange
      doc
        .moveTo(40, sigY)
        .lineTo(555, sigY)
        .strokeColor(orange)
        .stroke();

      sigY += 20;

      doc
        .fillColor(orange)
        .fontSize(12)
        .font('Helvetica-Bold')
        .text('SIGNATURES OFFICIELLES', 40, sigY);

      sigY += 40;

      // AVOCAT SIGNATURE
      doc
        .fillColor(dark)
        .fontSize(10)
        .text('Avocat', 80, sigY);

      doc
        .moveTo(60, sigY + 40)
        .lineTo(250, sigY + 40)
        .strokeColor('#000')
        .stroke();

      doc
        .fontSize(9)
        .fillColor('#666')
        .text('Signature et cachet', 100, sigY + 50);

      // CONSULTANT SIGNATURE
      doc
        .fillColor(dark)
        .fontSize(10)
        .text('Consultant Juridique', 350, sigY);

      doc
        .moveTo(330, sigY + 40)
        .lineTo(520, sigY + 40)
        .strokeColor('#000')
        .stroke();

      doc
        .fontSize(9)
        .fillColor('#666')
        .text('Signature et cachet', 370, sigY + 50);

      // ================= FOOTER =================
      doc
        .rect(0, 750, 600, 50)
        .fill(orange);

      doc
        .fillColor('white')
        .fontSize(10)
        .text('MBM Juridique - Contrat Professionnel', 50, 770);

      doc.end();

      stream.on('finish', resolve);
      stream.on('error', reject);

    } catch (err) {
      reject(err);
    }
  });
};

module.exports = generateContractPdf;