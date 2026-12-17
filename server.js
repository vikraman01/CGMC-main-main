const express = require('express');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const cheerio = require('cheerio');

const app = express();
const ROOT = __dirname;
const STAFF_DIR = path.join(ROOT, 'assets', 'images', 'staff');
const TEMP_DIR = path.join(ROOT, 'tmp');
const PORT = Number(process.env.PORT) || 3000;

// Only these explicitly listed department pages can be modified by the staff form.
const DEPARTMENT_PAGES = new Set([
  'physiology.html',
  'psychiatry.html',
]);

fs.mkdirSync(STAFF_DIR, { recursive: true });
fs.mkdirSync(TEMP_DIR, { recursive: true });

const upload = multer({
  dest: TEMP_DIR,
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, callback) => {
    const allowed = new Set(['image/jpeg', 'image/png', 'image/webp']);
    if (!allowed.has(file.mimetype)) {
      return callback(new Error('Upload a JPG, PNG or WebP image (maximum 5 MB).'));
    }
    callback(null, true);
  },
});

app.use(express.static(ROOT));

app.post('/add-staff', (req, res) => {
  upload.single('photo')(req, res, (uploadError) => {
    if (uploadError) {
      return res.status(400).send(uploadError.message || 'Photo upload failed.');
    }

    let savedPhotoPath;
    try {
      const { name, designation, reg, email = '', dept } = req.body || {};

      if (!req.file) {
        return res.status(400).send('Please select a staff photograph.');
      }

      if (![name, designation, reg, dept].every((value) =>
        typeof value === 'string' && value.trim()
      )) {
        fs.unlink(req.file.path, () => {});
        return res.status(400).send('Name, designation, registration number and department are required.');
      }

      if (!DEPARTMENT_PAGES.has(dept)) {
        fs.unlink(req.file.path, () => {});
        return res.status(400).send('The selected department is not enabled for staff updates.');
      }

      const departmentPath = path.join(ROOT, dept);
      if (!fs.existsSync(departmentPath) || !fs.statSync(departmentPath).isFile()) {
        fs.unlink(req.file.path, () => {});
        return res.status(404).send('Department page not found.');
      }

      const extensionByMime = {
        'image/jpeg': '.jpg',
        'image/png': '.png',
        'image/webp': '.webp',
      };
      const photoName = crypto.randomUUID() + extensionByMime[req.file.mimetype];
      savedPhotoPath = path.join(STAFF_DIR, photoName);
      fs.renameSync(req.file.path, savedPhotoPath);

      const $ = cheerio.load(fs.readFileSync(departmentPath, 'utf8'));
      const lastPerson = $('.single-person').last();
      if (!lastPerson.length) {
        fs.unlink(savedPhotoPath, () => {});
        return res.status(400).send('Could not find the staff-card container on this department page.');
      }

      const card = $('<div>').addClass('col-4 col-lg-3');
      const person = $('<div>').addClass('single-person');
      const imageWrap = $('<div>').addClass('person-image');
      const photo = $('<img>').attr({
        src: 'assets/images/staff/' + photoName,
        alt: name.trim(),
        loading: 'lazy',
      });
      const iconWrap = $('<span>').addClass('icon');
      iconWrap.append($('<img>').attr({ src: 'assets/images/cgmcico.png', alt: 'CGMC icon' }));
      imageWrap.append(photo, iconWrap);

      const info = $('<div>').addClass('person-info');
      info.append($('<h3>').addClass('full-name').text(name.trim()));
      info.append($('<span>').addClass('speciality').append($('<b>').text('Designation: '), document.createTextNode(' ' + designation.trim())));
      info.append('<br>');
      info.append($('<span>').addClass('speciality').append($('<b>').text('TNMC Registration Number: '), document.createTextNode(' ' + reg.trim())));
      info.append('<br>');
      if (email.trim()) {
        info.append($('<span>').addClass('speciality').append($('<b>').text('Email: '), document.createTextNode(' ' + email.trim())));
      }

      person.append(imageWrap, info);
      card.append(person);
      lastPerson.parent().append(card);
      fs.writeFileSync(departmentPath, $.html(), 'utf8');

      return res.status(200).send('Staff added successfully. Commit and push the updated page and photograph to publish them.');
    } catch (error) {
      if (req.file && fs.existsSync(req.file.path)) fs.unlink(req.file.path, () => {});
      if (savedPhotoPath && fs.existsSync(savedPhotoPath)) fs.unlink(savedPhotoPath, () => {});
      console.error('Staff update failed:', error);
      return res.status(500).send('Unable to update the staff page. Check the server log for details.');
    }
  });
});

app.listen(PORT, () => {
  console.log('Staff manager running at http://localhost:' + PORT + '/admin_staff.html');
});
