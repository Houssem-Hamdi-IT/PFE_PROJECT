const fs = require('fs');
const PDFDocument = require('pdfkit');
const path = require('path');

// On n'a plus besoin des modèles ici si on passe les objets complets depuis le contrôleur
const generateContractPdf = (contrat, utilisateurAvocat, utilisateurConsultant, affaires, outputPath) => {
  return new Promise(async (resolve, reject) => {
    try {
      const doc = new PDFDocument({
        margin: 30,
        size: 'A4',
        bufferPages: false 
      });

      const dir = path.dirname(outputPath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }

      const stream = fs.createWriteStream(outputPath);
      doc.pipe(stream);

      // Styles
      const primaryColor = '#1F4E79';
      const secondaryColor = '#E53935';
      const textColor = '#333333';
      const lightText = '#666666';

      // =============== EN-TÊTE ===============
      const logoPath = path.join(__dirname, '..', 'assets', 'Tunisair-logo.png');
      if (fs.existsSync(logoPath)) {
        doc.image(logoPath, 50, 45, { width: 100 });
      }

      doc.font('Helvetica-Bold').fontSize(18).fillColor(primaryColor).text('CONTRAT JURIDIQUE', 160, 60);
      doc.moveTo(50, 90).lineTo(550, 90).strokeColor('#DDDDDD').lineWidth(1).stroke();

      // =============== CONTENU ===============
      let y = 110;

      const checkSpace = (requiredHeight) => {
        if (y + requiredHeight > 700) return false;
        return true;
      };

      // 1. INFOS CONTRAT
      doc.font('Helvetica-Bold').fontSize(12).fillColor(primaryColor).text('INFORMATIONS DU CONTRAT', 50, y);
      y += 25;

      const contractInfo = [
        { label: 'Objet', value: contrat.objet || 'Non spécifié' },
        { label: 'Montant', value: contrat.montant ? `${contrat.montant} DNT` : 'N/A' },
        { label: 'Direction', value: contrat.direction || 'N/A' },
        { label: 'Date signature', value: contrat.dateSignature ? new Date(contrat.dateSignature).toLocaleDateString('fr-FR') : 'N/A' },
        { label: 'Durée', value: contrat.duree || 'N/A' }
      ];

      contractInfo.forEach(item => {
        doc.font('Helvetica').fontSize(10).fillColor(lightText).text(`${item.label}:`, 50, y, { width: 150, continued: true })
           .fillColor(textColor).text(item.value);
        y += 18;
      });

      // 2. PARTIES CONTRACTANTES
      y += 15;
      doc.font('Helvetica-Bold').fontSize(12).fillColor(primaryColor).text('PARTIES CONTRACTANTES', 50, y);
      y += 20;

      // AVOCAT (Utilise utilisateurAvocat passé par le contrôleur)
      doc.font('Helvetica-Bold').fontSize(10).fillColor(secondaryColor).text('AVOCAT', 50, y);
      y += 15;
      const avocatDetails = [
        { label: 'Nom', value: `${utilisateurAvocat?.nom || ''} ${utilisateurAvocat?.prenom || ''}` },
        { label: 'Email', value: utilisateurAvocat?.email || 'N/A' }
      ];
      avocatDetails.forEach(item => {
        doc.font('Helvetica').fontSize(10).fillColor(lightText).text(`${item.label}:`, 50, y, { width: 150, continued: true })
           .fillColor(textColor).text(item.value);
        y += 15;
      });

      // CONSULTANT
      y += 10;
      doc.font('Helvetica-Bold').fontSize(10).fillColor(secondaryColor).text('CONSULTANT JURIDIQUE', 50, y);
      y += 15;
      const consultantDetails = [
        { label: 'Nom', value: `${utilisateurConsultant?.nom || ''} ${utilisateurConsultant?.prenom || ''}` },
        { label: 'Email', value: utilisateurConsultant?.email || 'N/A' }
      ];
      consultantDetails.forEach(item => {
        doc.font('Helvetica').fontSize(10).fillColor(lightText).text(`${item.label}:`, 50, y, { width: 150, continued: true })
           .fillColor(textColor).text(item.value);
        y += 15;
      });

      // 3. AFFAIRES
      if (affaires && affaires.length > 0) {
        y += 15;
        doc.font('Helvetica-Bold').fontSize(12).fillColor(primaryColor).text('AFFAIRES CONCERNÉES', 50, y);
        y += 20;
        affaires.forEach((aff) => {
          doc.font('Helvetica').fontSize(10).fillColor(textColor).text(`• Affaire n°${aff.numeroAffaire} : ${aff.objet || 'Sans objet'}`);
          y += 15;
        });
      }

      // =============== SIGNATURES ===============
      y = 650; // On force les signatures en bas
      doc.font('Helvetica').fontSize(10).fillColor(textColor).text("Signature Avocat", 100, y, { align: 'left' });
      doc.text("Signature Direction Juridique", 350, y, { align: 'left' });
      
      doc.moveTo(50, 750).lineTo(550, 750).strokeColor('#EEEEEE').stroke();
      doc.fontSize(8).fillColor(lightText).text('Document généré par le Système de Gestion Juridique MBM', 50, 760, { align: 'center' });

      doc.end();
      stream.on('finish', resolve);
      stream.on('error', reject);
    } catch (error) {
      reject(error);
    }
  });
};

module.exports = generateContractPdf;