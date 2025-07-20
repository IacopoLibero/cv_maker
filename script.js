// Variabili globali
let photoBase64 = null;
let currentTheme = 'gold';
let customColor = '#9d8c55';

// Temi colore predefiniti
const colorThemes = {
    gold: {
        primary: 'rgba(157, 140, 85, 0.8)',
        secondary: 'rgba(157, 140, 85, 0.8)',
        accent: 'rgba(157, 140, 85, 0.8)'
    },
    blue: {
        primary: 'rgba(74, 144, 226, 0.8)',
        secondary: 'rgba(74, 144, 226, 0.8)',
        accent: 'rgba(74, 144, 226, 0.8)'
    },
    green: {
        primary: 'rgba(39, 174, 96, 0.8)',
        secondary: 'rgba(39, 174, 96, 0.8)',
        accent: 'rgba(39, 174, 96, 0.8)'
    },
    purple: {
        primary: 'rgba(142, 68, 173, 0.8)',
        secondary: 'rgba(142, 68, 173, 0.8)',
        accent: 'rgba(142, 68, 173, 0.8)'
    },
    red: {
        primary: 'rgba(231, 76, 60, 0.8)',
        secondary: 'rgba(231, 76, 60, 0.8)',
        accent: 'rgba(231, 76, 60, 0.8)'
    },
    custom: {
        primary: customColor,
        secondary: customColor,
        accent: customColor
    }
};

// Inizializzazione quando il DOM è caricato
document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    loadSampleData(); // Carica dati di esempio
});

// Inizializza tutti gli event listeners
function initializeEventListeners() {
    // Photo upload
    const photoInput = document.getElementById('photoInput');
    const uploadBtn = document.getElementById('uploadBtn');
    const photoPreview = document.getElementById('photoPreview');
    
    uploadBtn.addEventListener('click', () => photoInput.click());
    photoInput.addEventListener('change', handlePhotoUpload);
    photoPreview.addEventListener('click', () => photoInput.click());
    
    // Form buttons
    document.getElementById('addExperience').addEventListener('click', addExperience);
    document.getElementById('addEducation').addEventListener('click', addEducation);
    document.getElementById('addLanguage').addEventListener('click', addLanguage);
    document.getElementById('generateCV').addEventListener('click', generateCV);
    document.getElementById('clearForm').addEventListener('click', clearForm);
    document.getElementById('printCV').addEventListener('click', printCV);
    document.getElementById('downloadCV').addEventListener('click', downloadCV);
    
    // Auto-generate CV on input changes
    const form = document.getElementById('cvForm');
    form.addEventListener('input', debounce(generateCV, 500));
    form.addEventListener('change', generateCV);
    
    // Color theme selectors
    initializeColorThemeSelectors();
}

// Gestione upload foto
function handlePhotoUpload(event) {
    const file = event.target.files[0];
    if (file) {
        if (file.size > 5 * 1024 * 1024) { // 5MB limit
            alert('La foto è troppo grande. Massimo 5MB.');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = function(e) {
            photoBase64 = e.target.result;
            const photoPreview = document.getElementById('photoPreview');
            photoPreview.style.backgroundImage = `url(${photoBase64})`;
            photoPreview.classList.add('has-image');
            photoPreview.innerHTML = '';
            generateCV();
        };
        reader.readAsDataURL(file);
    }
}

// Aggiungi esperienza lavorativa
function addExperience() {
    const container = document.getElementById('experienceContainer');
    const experienceHTML = `
        <div class="experience-item">
            <div class="form-group">
                <label>Posizione</label>
                <input type="text" class="exp-position" placeholder="Sviluppatore Frontend">
            </div>
            <div class="form-group">
                <label>Azienda</label>
                <input type="text" class="exp-company" placeholder="Nome Azienda">
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Da</label>
                    <input type="month" class="exp-start">
                </div>
                <div class="form-group">
                    <label>A</label>
                    <input type="month" class="exp-end">
                </div>
                <div class="form-group checkbox-group">
                    <label>
                        <input type="checkbox" class="exp-current"> Attuale
                    </label>
                </div>
            </div>
            <div class="form-group">
                <label>Descrizione</label>
                <textarea class="exp-description" rows="3" placeholder="Descrivi le tue responsabilità e risultati..."></textarea>
            </div>
            <button type="button" class="remove-btn" onclick="removeExperience(this)">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `;
    container.insertAdjacentHTML('beforeend', experienceHTML);
    
    // Aggiungi event listeners ai nuovi elementi
    const newItem = container.lastElementChild;
    const inputs = newItem.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', debounce(generateCV, 500));
        input.addEventListener('change', generateCV);
    });
}

// Rimuovi esperienza lavorativa
function removeExperience(button) {
    button.closest('.experience-item').remove();
    generateCV();
}

// Aggiungi formazione
function addEducation() {
    const container = document.getElementById('educationContainer');
    const educationHTML = `
        <div class="education-item">
            <div class="form-group">
                <label>Titolo di Studio</label>
                <input type="text" class="edu-degree" placeholder="Laurea in Informatica">
            </div>
            <div class="form-group">
                <label>Istituto</label>
                <input type="text" class="edu-school" placeholder="Università degli Studi">
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Anno</label>
                    <input type="number" class="edu-year" min="1950" max="2030">
                </div>
                <div class="form-group">
                    <label>Voto</label>
                    <input type="text" class="edu-grade" placeholder="110/110">
                </div>
            </div>
            <button type="button" class="remove-btn" onclick="removeEducation(this)">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `;
    container.insertAdjacentHTML('beforeend', educationHTML);
    
    // Aggiungi event listeners ai nuovi elementi
    const newItem = container.lastElementChild;
    const inputs = newItem.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('input', debounce(generateCV, 500));
        input.addEventListener('change', generateCV);
    });
}

// Rimuovi formazione
function removeEducation(button) {
    button.closest('.education-item').remove();
    generateCV();
}

// Aggiungi lingua
function addLanguage() {
    const container = document.getElementById('languagesContainer');
    const languageHTML = `
        <div class="language-item">
            <div class="form-row">
                <div class="form-group">
                    <label>Lingua</label>
                    <input type="text" class="lang-name" placeholder="Inglese">
                </div>
                <div class="form-group">
                    <label>Livello</label>
                    <select class="lang-level">
                        <option value="">Seleziona</option>
                        <option value="A1">A1</option>
                        <option value="A2">A2</option>
                        <option value="B1">B1</option>
                        <option value="B2">B2</option>
                        <option value="C1">C1</option>
                        <option value="C2">C2</option>
                        <option value="Madrelingua">Madrelingua</option>
                    </select>
                </div>
                <button type="button" class="remove-btn" onclick="removeLanguage(this)">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `;
    container.insertAdjacentHTML('beforeend', languageHTML);
    
    // Aggiungi event listeners ai nuovi elementi
    const newItem = container.lastElementChild;
    const inputs = newItem.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('input', debounce(generateCV, 500));
        input.addEventListener('change', generateCV);
    });
}

// Rimuovi lingua
function removeLanguage(button) {
    button.closest('.language-item').remove();
    generateCV();
}

// Genera il CV
function generateCV() {
    const formData = collectFormData();
    if (!isFormValid(formData)) {
        return;
    }
    
    const cvHTML = generateCVHTML(formData);
    const previewContainer = document.getElementById('cvPreview');
    previewContainer.innerHTML = cvHTML;
    
    // Abilita i bottoni di stampa e download
    document.getElementById('printCV').disabled = false;
    document.getElementById('downloadCV').disabled = false;
}

// Raccoglie tutti i dati dal form
function collectFormData() {
    const data = {
        photo: photoBase64,
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        title: document.getElementById('title').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        website: document.getElementById('website').value,
        linkedin: document.getElementById('linkedin').value,
        github: document.getElementById('github').value,
        birthdate: document.getElementById('birthdate').value,
        drivingLicense: document.getElementById('drivingLicense').value,
        summary: document.getElementById('summary').value,
        softSkills: document.getElementById('softSkills').value,
        technicalSkills: document.getElementById('technicalSkills').value,
        hobbies: document.getElementById('hobbies').value,
        experiences: [],
        education: [],
        languages: []
    };
    
    // Raccogli esperienze
    document.querySelectorAll('.experience-item').forEach(item => {
        const exp = {
            position: item.querySelector('.exp-position').value,
            company: item.querySelector('.exp-company').value,
            startDate: item.querySelector('.exp-start').value,
            endDate: item.querySelector('.exp-end').value,
            current: item.querySelector('.exp-current').checked,
            description: item.querySelector('.exp-description').value
        };
        if (exp.position || exp.company) {
            data.experiences.push(exp);
        }
    });
    
    // Raccogli formazione
    document.querySelectorAll('.education-item').forEach(item => {
        const edu = {
            degree: item.querySelector('.edu-degree').value,
            school: item.querySelector('.edu-school').value,
            year: item.querySelector('.edu-year').value,
            grade: item.querySelector('.edu-grade').value
        };
        if (edu.degree || edu.school) {
            data.education.push(edu);
        }
    });
    
    // Raccogli lingue
    document.querySelectorAll('.language-item').forEach(item => {
        const lang = {
            name: item.querySelector('.lang-name').value,
            level: item.querySelector('.lang-level').value
        };
        if (lang.name && lang.level) {
            data.languages.push(lang);
        }
    });
    
    return data;
}

// Verifica se il form è valido
function isFormValid(data) {
    return data.firstName && data.lastName && data.email;
}

// Genera l'HTML del CV con lo stile di Iacopo
function generateCVHTML(data) {
    const fullName = `${data.firstName} ${data.lastName}`;
    
    // Calcola livelli lingue per progress bar
    const getLevelProgress = (level) => {
        switch(level.toLowerCase()) {
            case 'a1': return 16;
            case 'a2': return 33;
            case 'b1': return 50;
            case 'b2': return 66;
            case 'c1': return 83;
            case 'c2': return 100;
            case 'madrelingua': return 100;
            default: return 0;
        }
    };
    
    let html = `
        <div class="iacopo-cv-container">
            <div class="iacopo-left-column">
                ${data.photo ? 
                    `<div class="iacopo-photo" style="background-image: url(${data.photo})"></div>` : 
                    `<div class="iacopo-photo" style="display: flex; align-items: center; justify-content: center; background-color: #e2e8f0; color: #a0aec0; font-size: 3rem;"><i class="fas fa-user"></i></div>`
                }
                
                <div class="iacopo-contact-info iacopo-section">
                    <h2>CONTATTI</h2>
                    <ul>
                        ${data.address ? `<li><i class="fas fa-map-marker-alt"></i>${data.address}</li>` : ''}
                        ${data.phone ? `<li><i class="fas fa-phone-alt"></i><a href="tel:${data.phone.replace(/\s/g, '')}">${data.phone}</a></li>` : ''}
                        ${data.website ? `<li><i class="fas fa-globe"></i> <a href="${data.website}" target="_blank">${data.website.replace(/^https?:\/\//, '')}</a></li>` : ''}
                        ${data.linkedin ? `<li><i class="fab fa-linkedin"></i> <a href="${data.linkedin}" target="_blank">LinkedIn</a></li>` : ''}
                        <li><i class="fas fa-envelope"></i> <a href="mailto:${data.email}">${data.email}</a></li>
                        ${data.github ? `<li><i class="bi bi-github"></i><a href="${data.github}" target="_blank">${data.github.replace(/^https?:\/\//, '')}</a></li>` : ''}
                        ${data.birthdate ? `<li><i class="fas fa-birthday-cake"></i> ${formatBirthdate(data.birthdate)}</li>` : ''}
                        ${data.drivingLicense && data.drivingLicense !== 'Nessuna' ? `<li><i class="fas fa-car"></i> ${data.drivingLicense}</li>` : ''}
                    </ul>
                </div>
                
                <hr>
                
                ${data.softSkills ? `
                <div class="iacopo-skills iacopo-section">
                    <h2>CAPACITÀ E COMPETENZE</h2>
                    <ul>
                        ${data.softSkills.split(',').map(skill => `<li>${skill.trim()}</li>`).join('')}
                    </ul>
                </div>
                <hr>
                ` : ''}
                
                ${data.languages.length > 0 ? `
                <div class="iacopo-languages iacopo-section">
                    <h2>LINGUE</h2>
                    ${data.languages.map(lang => `
                        <div class="iacopo-language">
                            <div class="iacopo-language-header">
                                <strong>${lang.name}</strong>
                                <span class="iacopo-level">${lang.level}</span>
                            </div>
                            <div class="iacopo-progress-bar">
                                <div class="iacopo-progress" style="width: ${getLevelProgress(lang.level)}%;"></div>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <hr>
                ` : ''}
                
                ${data.hobbies ? `
                <div class="iacopo-hobbies iacopo-section">
                    <h2>HOBBY E INTERESSI</h2>
                    <ul>
                        ${data.hobbies.split(',').map(hobby => `<li>${hobby.trim()}</li>`).join('')}
                    </ul>
                </div>
                ` : ''}
            </div>
            
            <div class="iacopo-right-column">
                <h1 class="iacopo-nome">${fullName}</h1>
                
                ${data.summary ? `
                <div class="iacopo-profile iacopo-section">
                    <h2><i class="fas fa-briefcase"></i> <span>Profilo Professionale</span></h2>
                    <p>${data.summary}</p>
                </div>
                ` : ''}
                
                ${data.technicalSkills ? `
                <div class="iacopo-technical-skills iacopo-section">
                    <h2><i class="fas fa-tools"></i> <span>Competenze Tecniche</span></h2>
                    <ul class="iacopo-tech-skills-list">
                        ${data.technicalSkills.split(',').map(skill => `<li>${skill.trim()}</li>`).join('')}
                    </ul>
                </div>
                ` : ''}
                
                ${data.experiences.length > 0 ? `
                <div class="iacopo-job-roles iacopo-section">
                    <h2><i class="fas fa-briefcase"></i> <span>Esperienza Lavorativa</span></h2>
                    ${data.experiences.map(exp => {
                        const startDate = exp.startDate ? formatDate(exp.startDate) : '';
                        const endDate = exp.current ? 'in corso' : (exp.endDate ? formatDate(exp.endDate) : '');
                        const dateRange = startDate && endDate ? `${startDate} - ${endDate}` : (startDate || endDate);
                        
                        return `
                            <div>
                                <strong>${exp.position}</strong>
                                ${dateRange ? `<p>${exp.company}, ${dateRange}</p>` : `<p>${exp.company}</p>`}
                                ${exp.description ? `<span>${exp.description}</span>` : ''}
                            </div>
                            <br>
                        `;
                    }).join('')}
                </div>
                ` : ''}
                
                ${data.education.length > 0 ? `
                <div class="iacopo-education iacopo-section">
                    <h2><i class="fas fa-graduation-cap"></i> <span>Istruzione e Formazione</span></h2>
                    ${data.education.map(edu => `
                        <div>
                            <strong>${edu.degree}</strong>
                            <p>${edu.school}${edu.year ? `, ${edu.year}` : ''}${edu.grade ? ` - ${edu.grade}` : ''}</p>
                        </div>
                    `).join('')}
                </div>
                ` : ''}
                
                <div class="iacopo-signature">
                    <p>Autorizzo il trattamento dei dati personali contenuti nel mio CV ex art. 13 del decreto legislativo 196/2003 e art. 13 del regolamento UE 2016/679 sulla protezione dei singoli cittadini in merito al trattamento dei dati personali</p>
                    <p class="iacopo-signature-name">${fullName}</p>
                </div>
            </div>
        </div>
    `;
    
    return html;
}

// Formatta le date
function formatDate(dateString) {
    if (!dateString) return '';
    const [year, month] = dateString.split('-');
    const months = [
        'Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno',
        'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'
    ];
    return `${months[parseInt(month) - 1]} ${year}`;
}

// Formatta la data di nascita
function formatBirthdate(dateString) {
    if (!dateString) return '';
    const [year, month, day] = dateString.split('-');
    return `${day}/${month}/${year}`;
}

// Stampa il CV
function printCV() {
    window.print();
}

// Download del CV come PDF
function downloadCV() {
    const formData = collectFormData();
    if (!isFormValid(formData)) {
        alert('Compila almeno Nome, Cognome ed Email per generare il PDF');
        return;
    }
    
    const fullName = `${formData.firstName}_${formData.lastName}`;
    const filename = `CV_${fullName}.pdf`;

    // Ottieni il contenitore del CV
    const element = document.querySelector('.iacopo-cv-container');
    
    if (!element) {
        alert('Genera prima il CV per poterlo scaricare');
        return;
    }

    // Configurazioni per html2pdf
    const opt = {
        filename: filename,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: {
            scale: 4,
            useCORS: true,
            letterRendering: true
        },
        jsPDF: {
            unit: 'in',
            format: 'a3',
            orientation: 'portrait',
            compress: true,
            margin: [0.0, 0.0, 0.0, 0.0]
        }
    };

    // Controlla se html2pdf è disponibile
    if (typeof html2pdf !== 'undefined') {
        // Genera e scarica il PDF
        html2pdf().set(opt).from(element).save().then(() => {
            // Mostra notifica di successo
            showDownloadNotification();
        });
    } else {
        // Fallback: usa il metodo di stampa standard
        alert('Libreria PDF non caricata. Usa il tasto "Stampa CV" e seleziona "Salva come PDF" nelle opzioni di stampa.');
    }
}

// Mostra notifica di download
function showDownloadNotification() {
    // Crea la notifica
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, rgba(157, 140, 85, 0.9), rgba(157, 140, 85, 1));
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        font-family: 'Open Sans', sans-serif;
        font-weight: 500;
        font-size: 14px;
        backdrop-filter: blur(10px);
        transform: translateX(400px);
        transition: all 1.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        display: flex;
        align-items: center;
        gap: 10px;
    `;
    
    // Aggiungi icona di download
    notification.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="7,10 12,15 17,10"></polyline>
            <line x1="12" y1="15" x2="12" y2="3"></line>
        </svg>
        CV scaricato con successo!
    `;
    
    document.body.appendChild(notification);
    
    // Animazione di entrata
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Rimozione automatica dopo 3 secondi
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        notification.style.opacity = '0';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 400);
    }, 3000);
}

// Pulisci il form
function clearForm() {
    if (confirm('Sei sicuro di voler cancellare tutti i dati inseriti?')) {
        document.getElementById('cvForm').reset();
        photoBase64 = null;
        
        // Reset photo preview
        const photoPreview = document.getElementById('photoPreview');
        photoPreview.style.backgroundImage = '';
        photoPreview.classList.remove('has-image');
        photoPreview.innerHTML = '<i class="fas fa-plus"></i><span>Aggiungi foto</span>';
        
        // Rimuovi elementi extra (lascia solo il primo di ogni tipo)
        const experienceItems = document.querySelectorAll('.experience-item');
        for (let i = 1; i < experienceItems.length; i++) {
            experienceItems[i].remove();
        }
        
        const educationItems = document.querySelectorAll('.education-item');
        for (let i = 1; i < educationItems.length; i++) {
            educationItems[i].remove();
        }
        
        const languageItems = document.querySelectorAll('.language-item');
        for (let i = 1; i < languageItems.length; i++) {
            languageItems[i].remove();
        }
        
        // Reset preview
        const previewContainer = document.getElementById('cvPreview');
        previewContainer.innerHTML = `
            <div class="cv-placeholder">
                <i class="fas fa-file-alt"></i>
                <h3>Anteprima CV</h3>
                <p>Compila il form per vedere l'anteprima del tuo CV professionale</p>
            </div>
        `;
        
        // Disabilita bottoni
        document.getElementById('printCV').disabled = true;
        document.getElementById('downloadCV').disabled = true;
    }
}

// Carica dati di esempio
function loadSampleData() {
    // Dati di esempio per mostrare come funziona l'app
    document.getElementById('firstName').value = 'Mario';
    document.getElementById('lastName').value = 'Rossi';
    document.getElementById('title').value = 'Sviluppatore Full Stack';
    document.getElementById('email').value = 'mario.rossi@email.com';
    document.getElementById('phone').value = '+39 123 456 7890';
    document.getElementById('address').value = 'Milano, MI';
    document.getElementById('website').value = 'https://mariorossi.dev';
    document.getElementById('linkedin').value = 'https://linkedin.com/in/mariorossi';
    document.getElementById('github').value = 'https://github.com/mariorossi';
    document.getElementById('birthdate').value = '1995-03-15';
    document.getElementById('drivingLicense').value = 'Categoria B';
    document.getElementById('summary').value = 'Sviluppatore Full Stack con 5 anni di esperienza nella creazione di applicazioni web moderne. Esperto in JavaScript, React, Node.js e database relazionali. Passione per il clean code e le migliori pratiche di sviluppo.';
    
    // Esperienza di esempio
    document.querySelector('.exp-position').value = 'Senior Frontend Developer';
    document.querySelector('.exp-company').value = 'Tech Innovation SRL';
    document.querySelector('.exp-start').value = '2021-03';
    document.querySelector('.exp-current').checked = true;
    document.querySelector('.exp-description').value = 'Sviluppo di applicazioni React complesse, ottimizzazione delle performance, mentoring di sviluppatori junior e collaborazione con team UX/UI per implementare interfacce utente innovative.';
    
    // Formazione di esempio
    document.querySelector('.edu-degree').value = 'Laurea Magistrale in Informatica';
    document.querySelector('.edu-school').value = 'Università Statale di Milano';
    document.querySelector('.edu-year').value = '2019';
    document.querySelector('.edu-grade').value = '110/110 con lode';
    
    // Competenze di esempio
    document.getElementById('softSkills').value = 'Autonomia operativa, Problem solving, Lavoro di squadra, Gestione del tempo, Capacità di adattamento, Pensiero critico, Comunicazione efficace, Leadership';
    document.getElementById('technicalSkills').value = 'JavaScript, TypeScript, React, Vue.js, Node.js, Express, MongoDB, PostgreSQL, Git, Docker, AWS, CSS, Sass, HTML5, Python, Java';
    
    // Hobbies di esempio
    document.getElementById('hobbies').value = 'Musica, Cinema, Fotografia, Viaggi, Lettura';
    
    // Lingua di esempio
    document.querySelector('.lang-name').value = 'Inglese';
    document.querySelector('.lang-level').value = 'B2';
    
    // Genera il CV iniziale
    setTimeout(generateCV, 100);
}

// Inizializza i selettori di tema colore
function initializeColorThemeSelectors() {
    const colorThemeSelect = document.getElementById('colorThemeSelect');
    const customColorSection = document.getElementById('customColorSection');
    const customColorInput = document.getElementById('customColor');
    const colorPreviewIndicator = document.getElementById('colorPreviewIndicator');
    const colorValue = document.getElementById('colorValue');
    
    // Gestione cambio tema dal dropdown
    colorThemeSelect.addEventListener('change', (e) => {
        const theme = e.target.value;
        currentTheme = theme;
        
        // Aggiorna l'indicatore di colore
        updateColorPreviewIndicator(theme);
        
        // Mostra/nascondi sezione colore personalizzato
        if (theme === 'custom') {
            customColorSection.style.display = 'block';
            updateCustomColorTheme();
        } else {
            customColorSection.style.display = 'none';
            applyColorTheme(theme);
        }
        
        generateCV();
    });
    
    // Gestione colore personalizzato
    customColorInput.addEventListener('input', (e) => {
        customColor = e.target.value;
        colorValue.textContent = customColor.toUpperCase();
        updateCustomColorTheme();
        updateColorPreviewIndicator('custom');
        if (currentTheme === 'custom') {
            applyColorTheme('custom');
            generateCV();
        }
    });
    
    // Inizializza l'indicatore di colore
    updateColorPreviewIndicator(currentTheme);
    if (colorValue) colorValue.textContent = customColor.toUpperCase();
}

// Aggiorna l'indicatore di anteprima colore
function updateColorPreviewIndicator(theme) {
    const colorPreviewIndicator = document.getElementById('colorPreviewIndicator');
    if (!colorPreviewIndicator) return;
    
    const colors = getCurrentColors(theme);
    const gradient = `linear-gradient(45deg, ${colors.primary}, ${colors.secondary})`;
    colorPreviewIndicator.style.background = gradient;
}

// Aggiorna il tema colore personalizzato
function updateCustomColorTheme() {
    colorThemes.custom = {
        primary: customColor,
        secondary: customColor,
        accent: customColor
    };
}

// Aggiorna la preview del colore personalizzato
function updateColorPreview() {
    const colorPreview = document.getElementById('colorPreview');
    if (colorPreview) {
        colorPreview.style.background = `linear-gradient(45deg, ${customColor}, ${customColor}cc)`;
    }
}

// Applica il tema colore al CV
function applyColorTheme(theme) {
    const colors = colorThemes[theme];
    if (!colors) return;
    
    // Aggiorna le variabili CSS
    const root = document.documentElement;
    root.style.setProperty('--iacopo-primary-color', colors.primary);
    root.style.setProperty('--iacopo-secondary-color', colors.secondary);
    root.style.setProperty('--iacopo-accent-color', colors.accent);
}

// Ottieni i colori del tema corrente
function getCurrentColors(theme) {
    if (theme === 'custom') {
        return colorThemes.custom || colorThemes.gold;
    }
    return colorThemes[theme] || colorThemes.gold;
}

// Utility: Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Gestione checkbox "Attuale" per le esperienze
document.addEventListener('change', function(e) {
    if (e.target.classList.contains('exp-current')) {
        const endDateInput = e.target.closest('.experience-item').querySelector('.exp-end');
        if (e.target.checked) {
            endDateInput.disabled = true;
            endDateInput.value = '';
        } else {
            endDateInput.disabled = false;
        }
        generateCV();
    }
});

// Auto-resize textareas
document.addEventListener('input', function(e) {
    if (e.target.tagName === 'TEXTAREA') {
        e.target.style.height = 'auto';
        e.target.style.height = e.target.scrollHeight + 'px';
    }
});
