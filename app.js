const CATS = [
  {
    id: 'kopi',
    name: 'Kopi',
    age: '1,5 Tahun',
    gender: 'Jantan',
    coatLabel: 'Tabby Coklat Hangat',
    coatGroup: 'coklat',
    temperament: 'kalem',
    traits: ['Kalem', 'Manja', 'Vaksin Lengkap', 'Sudah Steril'],
    story: 'Ditemukan berteduh di teras kedai kopi saat hujan sore. Kopi suka duduk tenang di dekatmu dan mendengkur pelan saat dielus.',
    image: './assets/kopi.jpg'
  },
  {
    id: 'abu',
    name: 'Abu',
    age: '1 Tahun',
    gender: 'Betina',
    coatLabel: 'Abu-abu Lembut',
    coatGroup: 'abu',
    temperament: 'kalem',
    traits: ['Penurut', 'Suka Berjemur', 'Vaksin Lengkap', 'Litter Trained'],
    story: 'Dulunya sering berkeliaran di taman komplek. Sekarang Abu sangat rapi, suka berjemur di dekat jendela, dan cepat akrab dengan suasana rumah.',
    image: './assets/abu.jpg'
  },
  {
    id: 'milo',
    name: 'Milo',
    age: '8 Bulan',
    gender: 'Jantan',
    coatLabel: 'Krem & Coklat Kayu Manis',
    coatGroup: 'coklat',
    temperament: 'aktif',
    traits: ['Aktif', 'Penasaran', 'Ramah', 'Sudah Steril'],
    story: 'Milo si ceria yang diselamatkan dari area pasar. Telinga kirinya sedikit berlekuk manis dan ia selalu bersemangat bermain bola benang.',
    image: './assets/milo.jpg'
  },
  {
    id: 'sore',
    name: 'Sore',
    age: '2 Tahun',
    gender: 'Betina',
    coatLabel: 'Calico Abu & Coklat',
    coatGroup: 'abu',
    temperament: 'aktif',
    traits: ['Hangat', 'Cerdas', 'Vaksin Lengkap', 'Ramah Anak'],
    story: 'Sore punya corak abu, krem, dan coklat yang lembut seperti senja. Ia sangat peka dan senang menyambut pemiliknya pulang di depan pintu.',
    image: './assets/sore.jpg'
  }
];

const state = {
  currentStep: 1,
  maxUnlockedStep: 1,
  activeFilter: 'all',
  searchQuery: '',
  adopter: {
    fullName: '',
    phone: '',
    email: '',
    city: '',
    address: '',
    housing: 'Rumah Tapak',
    experience: 'Baru Pertama Kali',
    reason: ''
  },
  selectedCat: null,
  referenceId: ''
};

// DOM references
const heroSection = document.getElementById('heroSection');
const headerStepLabel = document.getElementById('headerStepLabel');
const startAdoptBtn = document.getElementById('startAdoptBtn');
const brandHomeBtn = document.getElementById('brandHomeBtn');

const stepSections = {
  1: document.getElementById('step-1'),
  2: document.getElementById('step-2'),
  3: document.getElementById('step-3')
};

const adopterForm = document.getElementById('adopterForm');
const fullNameInput = document.getElementById('fullName');
const phoneInput = document.getElementById('phone');
const emailInput = document.getElementById('email');
const cityInput = document.getElementById('city');
const addressInput = document.getElementById('address');
const reasonInput = document.getElementById('reason');
const commitmentCheck = document.getElementById('commitmentCheck');

const housingGroup = document.getElementById('housingGroup');
const experienceGroup = document.getElementById('experienceGroup');

// Preview elements
const previewInitials = document.getElementById('previewInitials');
const previewName = document.getElementById('previewName');
const previewCity = document.getElementById('previewCity');
const previewPhone = document.getElementById('previewPhone');
const previewEmail = document.getElementById('previewEmail');
const previewHousing = document.getElementById('previewHousing');
const previewExperience = document.getElementById('previewExperience');

// Step 2 elements
const catsGreeting = document.getElementById('catsGreeting');
const catsGrid = document.getElementById('catsGrid');
const catsEmptyState = document.getElementById('catsEmptyState');
const catFilterPills = document.getElementById('catFilterPills');
const catSearchInput = document.getElementById('catSearchInput');
const resetFilterBtn = document.getElementById('resetFilterBtn');
const backToFormBtn = document.getElementById('backToFormBtn');

// Step 3 elements
const closingMessage = document.getElementById('closingMessage');
const closingCatImage = document.getElementById('closingCatImage');
const closingCatNameTag = document.getElementById('closingCatNameTag');
const closingRefId = document.getElementById('closingRefId');
const closingSummaryTitle = document.getElementById('closingSummaryTitle');
const certAdopterName = document.getElementById('certAdopterName');
const certCatName = document.getElementById('certCatName');
const certCity = document.getElementById('certCity');
const certPhone = document.getElementById('certPhone');
const certEmail = document.getElementById('certEmail');
const certDate = document.getElementById('certDate');
const printCertBtn = document.getElementById('printCertBtn');
const copySummaryBtn = document.getElementById('copySummaryBtn');
const adoptAnotherBtn = document.getElementById('adoptAnotherBtn');
const copyToast = document.getElementById('copyToast');
const confettiLayer = document.getElementById('confettiLayer');

function getInitials(name) {
  const cleaned = name.trim();
  if (!cleaned) return '?';
  const parts = cleaned.split(/\s+/).slice(0, 2);
  return parts.map((p) => p[0].toUpperCase()).join('');
}

function updateLivePreview() {
  const name = fullNameInput.value.trim();
  const city = cityInput.value.trim();
  const phone = phoneInput.value.trim();
  const email = emailInput.value.trim();

  previewInitials.textContent = getInitials(name);
  previewName.textContent = name || 'Nama Pengadopsi';
  previewCity.textContent = city || 'Kota belum diisi';
  previewPhone.textContent = phone || '—';
  previewEmail.textContent = email || '—';
  previewHousing.textContent = state.adopter.housing;
  previewExperience.textContent = state.adopter.experience;
}

function setFieldError(fieldName, message) {
  const wrapper = document.querySelector(`[data-field="${fieldName}"]`);
  const errEl = document.getElementById(`err-${fieldName}`);
  if (wrapper) {
    wrapper.classList.toggle('has-error', Boolean(message));
  }
  if (errEl) {
    errEl.textContent = message || '';
  }
}

function validateForm() {
  let isValid = true;

  const fullName = fullNameInput.value.trim();
  if (fullName.length < 2) {
    setFieldError('fullName', 'Mohon masukkan nama lengkapmu (minimal 2 huruf).');
    isValid = false;
  } else {
    setFieldError('fullName', '');
  }

  const phone = phoneInput.value.trim();
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 9 || digits.length > 15) {
    setFieldError('phone', 'Masukkan nomor WhatsApp/telepon yang valid (9–15 digit).');
    isValid = false;
  } else {
    setFieldError('phone', '');
  }

  const email = emailInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    setFieldError('email', 'Format email belum sesuai, contoh: nama@email.com.');
    isValid = false;
  } else {
    setFieldError('email', '');
  }

  const city = cityInput.value.trim();
  if (city.length < 2) {
    setFieldError('city', 'Mohon isi kota atau domisilimu.');
    isValid = false;
  } else {
    setFieldError('city', '');
  }

  const address = addressInput.value.trim();
  if (address.length < 6) {
    setFieldError('address', 'Mohon isi alamat lengkap tempat tinggalmu.');
    isValid = false;
  } else {
    setFieldError('address', '');
  }

  const commitmentErr = document.getElementById('err-commitment');
  if (!commitmentCheck.checked) {
    commitmentErr.textContent = 'Centang pernyataan komitmen adopsi terlebih dahulu ya.';
    isValid = false;
  } else {
    commitmentErr.textContent = '';
  }

  return isValid;
}

function syncStepper() {
  headerStepLabel.textContent = `Langkah ${state.currentStep} dari 3`;

  document.querySelectorAll('.step-item').forEach((item) => {
    const stepNum = Number(item.dataset.step);
    const btn = item.querySelector('.step-trigger');

    item.classList.toggle('is-active', stepNum === state.currentStep);
    item.classList.toggle('is-done', stepNum < state.currentStep);
    btn.disabled = stepNum > state.maxUnlockedStep;
  });

  // Hide hero on closing page to keep focus on the thank-you experience
  heroSection.classList.toggle('hidden', state.currentStep === 3);
}

function goToStep(stepNumber, scrollTarget = true) {
  state.currentStep = stepNumber;
  if (stepNumber > state.maxUnlockedStep) {
    state.maxUnlockedStep = stepNumber;
  }

  Object.entries(stepSections).forEach(([num, el]) => {
    el.classList.toggle('is-active', Number(num) === stepNumber);
  });

  syncStepper();

  if (scrollTarget) {
    const targetEl = stepNumber === 3 ? stepSections[3] : document.querySelector('.stepper-section');
    targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function renderCats() {
  const query = state.searchQuery.trim().toLowerCase();
  const filtered = CATS.filter((cat) => {
    const matchesFilter =
      state.activeFilter === 'all' ||
      cat.coatGroup === state.activeFilter ||
      cat.temperament === state.activeFilter;

    const matchesQuery =
      !query ||
      cat.name.toLowerCase().includes(query) ||
      cat.coatLabel.toLowerCase().includes(query) ||
      cat.story.toLowerCase().includes(query) ||
      cat.traits.some((t) => t.toLowerCase().includes(query));

    return matchesFilter && matchesQuery;
  });

  catsGrid.innerHTML = '';

  if (filtered.length === 0) {
    catsEmptyState.classList.remove('hidden');
    return;
  }

  catsEmptyState.classList.add('hidden');

  filtered.forEach((cat) => {
    const card = document.createElement('article');
    card.className = 'cat-card';
    card.innerHTML = `
      <div class="cat-photo-wrap">
        <img src="${cat.image}" alt="Foto kucing ${cat.name} (${cat.coatLabel})" loading="lazy" />
        <span class="cat-coat-badge">${cat.coatLabel}</span>
      </div>
      <div class="cat-body">
        <div class="cat-title-row">
          <h3>${cat.name}</h3>
          <span class="cat-age">${cat.age}</span>
        </div>
        <div class="cat-submeta">${cat.gender} • Siap Adopsi</div>
        <p class="cat-story">${cat.story}</p>
        <div class="cat-traits">
          ${cat.traits.map((trait) => `<span class="trait-tag">${trait}</span>`).join('')}
        </div>
        <button type="button" class="btn btn-primary adopt-btn" data-cat-id="${cat.id}">
          Pilih &amp; Adopsi ${cat.name} →
        </button>
      </div>
    `;
    catsGrid.appendChild(card);
  });
}

function triggerPawCelebration() {
  confettiLayer.innerHTML = '';
  const symbols = ['🐾', '🤎', '🤍', '✨'];
  for (let i = 0; i < 18; i += 1) {
    const span = document.createElement('span');
    span.className = 'paw-confetti';
    span.textContent = symbols[i % symbols.length];
    span.style.left = `${4 + Math.random() * 92}%`;
    span.style.animationDelay = `${(Math.random() * 0.85).toFixed(2)}s`;
    confettiLayer.appendChild(span);
  }
}

function selectCatAndProceed(catId) {
  const cat = CATS.find((item) => item.id === catId);
  if (!cat) return;

  state.selectedCat = cat;
  const randomCode = Math.floor(1000 + Math.random() * 9000);
  state.referenceId = `RASC-${new Date().getFullYear()}-${randomCode}`;

  const firstName = state.adopter.fullName.split(/\s+/)[0] || state.adopter.fullName;

  closingMessage.innerHTML = `
    Terima kasih banyak, <strong>${escapeHtml(firstName)}</strong>! Kamu telah memilih untuk mengadopsi
    <strong>${escapeHtml(cat.name)}</strong> di <strong>roundaroundstraycat</strong>.
    Kehadiranmu memberi ${escapeHtml(cat.name)} kesempatan kedua untuk hidup hangat, aman, dan disayangi.
  `;

  closingCatImage.src = cat.image;
  closingCatImage.alt = `Foto ${cat.name} yang diadopsi oleh ${state.adopter.fullName}`;
  closingCatNameTag.textContent = cat.name;
  closingRefId.textContent = state.referenceId;
  closingSummaryTitle.textContent = `${cat.name} resmi menemukan keluarga barunya`;

  certAdopterName.textContent = state.adopter.fullName;
  certCatName.textContent = `${cat.name} (${cat.coatLabel})`;
  certCity.textContent = state.adopter.city;
  certPhone.textContent = state.adopter.phone;
  certEmail.textContent = state.adopter.email;
  certDate.textContent = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(new Date());

  copyToast.textContent = '';
  goToStep(3);
  triggerPawCelebration();
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function bindPillGroup(groupEl, stateKey) {
  groupEl.addEventListener('click', (event) => {
    const btn = event.target.closest('.choice-pill');
    if (!btn) return;
    groupEl.querySelectorAll('.choice-pill').forEach((p) => p.classList.remove('is-selected'));
    btn.classList.add('is-selected');
    state.adopter[stateKey] = btn.dataset.value;
    updateLivePreview();
  });
}

// Event Listeners
startAdoptBtn.addEventListener('click', () => {
  goToStep(1, false);
  document.getElementById('step-1').scrollIntoView({ behavior: 'smooth', block: 'start' });
  setTimeout(() => fullNameInput.focus(), 350);
});

brandHomeBtn.addEventListener('click', (event) => {
  event.preventDefault();
  goToStep(1, false);
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

[fullNameInput, phoneInput, emailInput, cityInput].forEach((input) => {
  input.addEventListener('input', () => {
    updateLivePreview();
    setFieldError(input.id, '');
  });
});

addressInput.addEventListener('input', () => setFieldError('address', ''));
commitmentCheck.addEventListener('change', () => {
  if (commitmentCheck.checked) {
    document.getElementById('err-commitment').textContent = '';
  }
});

bindPillGroup(housingGroup, 'housing');
bindPillGroup(experienceGroup, 'experience');

document.querySelectorAll('.chip-fill').forEach((chip) => {
  chip.addEventListener('click', () => {
    reasonInput.value = chip.dataset.text;
    reasonInput.focus();
  });
});

adopterForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!validateForm()) return;

  state.adopter.fullName = fullNameInput.value.trim();
  state.adopter.phone = phoneInput.value.trim();
  state.adopter.email = emailInput.value.trim();
  state.adopter.city = cityInput.value.trim();
  state.adopter.address = addressInput.value.trim();
  state.adopter.reason = reasonInput.value.trim();

  const firstName = state.adopter.fullName.split(/\s+/)[0];
  catsGreeting.innerHTML = `
    Hai <strong>${escapeHtml(firstName)}</strong> dari <strong>${escapeHtml(state.adopter.city)}</strong>!
    Pilih satu kucing di bawah ini—setelah diklik, kamu akan langsung diarahkan ke halaman penutup.
  `;

  renderCats();
  goToStep(2);
});

document.querySelectorAll('.step-trigger').forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = Number(btn.dataset.goto);
    if (target <= state.maxUnlockedStep) {
      goToStep(target);
    }
  });
});

backToFormBtn.addEventListener('click', () => goToStep(1));

catFilterPills.addEventListener('click', (event) => {
  const pill = event.target.closest('.filter-pill');
  if (!pill) return;
  catFilterPills.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('is-active'));
  pill.classList.add('is-active');
  state.activeFilter = pill.dataset.filter;
  renderCats();
});

catSearchInput.addEventListener('input', () => {
  state.searchQuery = catSearchInput.value;
  renderCats();
});

resetFilterBtn.addEventListener('click', () => {
  state.activeFilter = 'all';
  state.searchQuery = '';
  catSearchInput.value = '';
  catFilterPills.querySelectorAll('.filter-pill').forEach((p) => {
    p.classList.toggle('is-active', p.dataset.filter === 'all');
  });
  renderCats();
});

catsGrid.addEventListener('click', (event) => {
  const btn = event.target.closest('.adopt-btn');
  if (!btn) return;
  selectCatAndProceed(btn.dataset.catId);
});

printCertBtn.addEventListener('click', () => {
  window.print();
});

copySummaryBtn.addEventListener('click', async () => {
  if (!state.selectedCat) return;
  const summary = [
    `Bukti Adopsi roundaroundstraycat (${state.referenceId})`,
    `Pengadopsi: ${state.adopter.fullName}`,
    `Kucing Pilihan: ${state.selectedCat.name} (${state.selectedCat.coatLabel})`,
    `Domisili: ${state.adopter.city}`,
    `WhatsApp: ${state.adopter.phone}`,
    `Terima kasih telah mengadopsi di roundaroundstraycat!`
  ].join('\n');

  try {
    await navigator.clipboard.writeText(summary);
    copyToast.textContent = 'Ringkasan adopsi berhasil disalin ke clipboard!';
  } catch {
    copyToast.textContent = 'Ringkasan siap dicetak melalui tombol Cetak / Simpan Bukti Adopsi.';
  }
});

adoptAnotherBtn.addEventListener('click', () => {
  goToStep(2);
});

// Initialize
updateLivePreview();
syncStepper();
