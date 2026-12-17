const STORAGE_KEYS = {
  patients: 'hospital_patients',
  appointments: 'hospital_appointments',
  feedback: 'hospital_feedback'
};

const SAMPLE_DOCTORS = [
  { id: 1, name: 'Dr. Sarah Wilson', specialty: 'General Medicine', department: 'General Medicine', days: 'Mon, Wed, Fri', timing: '9:00 AM - 4:00 PM', photo: 'SW' },
  { id: 2, name: 'Dr. Michael Chen', specialty: 'Cardiology', department: 'Cardiology', days: 'Tue, Thu, Sat', timing: '10:00 AM - 5:00 PM', photo: 'MC' },
  { id: 3, name: 'Dr. Emily Rodriguez', specialty: 'Pediatrics', department: 'Pediatrics', days: 'Mon, Tue, Thu', timing: '8:30 AM - 3:30 PM', photo: 'ER' },
  { id: 4, name: 'Dr. James Thompson', specialty: 'Orthopedics', department: 'Orthopedics', days: 'Wed, Fri, Sat', timing: '11:00 AM - 6:00 PM', photo: 'JT' },
  { id: 5, name: 'Dr. Lisa Patel', specialty: 'General Medicine', department: 'General Medicine', days: 'Mon, Thu', timing: '2:00 PM - 7:00 PM', photo: 'LP' },
  { id: 6, name: 'Dr. Robert Kim', specialty: 'Cardiology', department: 'Cardiology', days: 'Mon, Wed, Fri', timing: '9:00 AM - 3:00 PM', photo: 'RK' }
];

const DEPARTMENTS = [
  { name: 'General Medicine', icon: '🩺', description: 'Comprehensive primary care for adults and preventive health services.' },
  { name: 'Cardiology', icon: '❤️', description: 'Advanced heart care including diagnostics, treatment, and cardiac rehabilitation.' },
  { name: 'Pediatrics', icon: '👶', description: 'Specialized healthcare for infants, children, and adolescents.' },
  { name: 'Orthopedics', icon: '🦴', description: 'Bone, joint, and muscle care including sports injuries and joint replacement.' }
];

const SERVICES = [
  { name: 'General Consultation', price: 50 },
  { name: 'Blood Test', price: 30 },
  { name: 'X-Ray', price: 80 },
  { name: 'ECG', price: 60 },
  { name: 'MRI Scan', price: 400 },
  { name: 'Ultrasound', price: 150 },
  { name: 'Vaccination', price: 45 },
  { name: 'Dental Checkup', price: 70 }
];

const PACKAGES = [
  { name: 'Basic Health Checkup', price: 150, desc: 'Blood test, urine analysis, and general consultation' },
  { name: 'Cardiac Care Package', price: 350, desc: 'ECG, echocardiogram, and cardiologist consultation' },
  { name: 'Child Wellness Package', price: 200, desc: 'Pediatric consultation, growth check, and vaccination' },
  { name: 'Senior Health Package', price: 280, desc: 'Comprehensive screening for ages 60+' }
];

function initStorage() {
  if (!localStorage.getItem(STORAGE_KEYS.patients)) {
    localStorage.setItem(STORAGE_KEYS.patients, JSON.stringify([
      { id: 1, name: 'John Doe', age: 45, phone: '555-0101', gender: 'Male', bloodGroup: 'O+', date: '2024-01-15' },
      { id: 2, name: 'Jane Smith', age: 32, phone: '555-0102', gender: 'Female', bloodGroup: 'A+', date: '2024-01-16' },
      { id: 3, name: 'Robert Johnson', age: 58, phone: '555-0103', gender: 'Male', bloodGroup: 'B+', date: '2024-01-17' }
    ]));
  }
  if (!localStorage.getItem(STORAGE_KEYS.appointments)) {
    localStorage.setItem(STORAGE_KEYS.appointments, JSON.stringify([
      { id: 101, patientName: 'Alice Brown', age: 28, phone: '555-0201', department: 'Cardiology', doctor: 'Dr. Michael Chen', date: '2024-02-10', status: 'Confirmed' },
      { id: 102, patientName: 'Bob Wilson', age: 41, phone: '555-0202', department: 'General Medicine', doctor: 'Dr. Sarah Wilson', date: '2024-02-11', status: 'Pending' },
      { id: 103, patientName: 'Carol Davis', age: 35, phone: '555-0203', department: 'Pediatrics', doctor: 'Dr. Emily Rodriguez', date: '2024-02-12', status: 'Pending' }
    ]));
  }
  if (!localStorage.getItem(STORAGE_KEYS.feedback)) {
    localStorage.setItem(STORAGE_KEYS.feedback, JSON.stringify([
      { id: 201, name: 'Emma Taylor', rating: 5, comment: 'Excellent service and caring staff.', date: '2024-01-20' },
      { id: 202, name: 'David Miller', rating: 4, comment: 'Great experience overall, short wait time.', date: '2024-01-21' }
    ]));
  }
}

function getStorage(key) {
  return JSON.parse(localStorage.getItem(key) || '[]');
}

function setStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function generateId(prefix = '') {
  return prefix + Date.now();
}

function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    top: 90px;
    right: 20px;
    padding: 1rem 1.5rem;
    border-radius: var(--radius);
    color: white;
    font-weight: 600;
    z-index: 3000;
    box-shadow: var(--shadow-lg);
    animation: slideIn 0.3s ease;
    background: ${type === 'success' ? 'var(--success)' : type === 'error' ? 'var(--error)' : 'var(--warning)'};
  `;
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function validateForm(formElement) {
  let isValid = true;
  const inputs = formElement.querySelectorAll('.form-control[required], select[required]');
  inputs.forEach(input => {
    if (!input.value.trim()) {
      input.classList.add('error');
      isValid = false;
    } else {
      input.classList.remove('error');
    }
  });
  return isValid;
}

function clearFormErrors(formElement) {
  formElement.querySelectorAll('.form-control.error').forEach(input => {
    input.classList.remove('error');
  });
}

function setActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

function initMobileMenu() {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.mobile-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      menu.classList.toggle('active');
    });
    document.querySelectorAll('.mobile-menu a').forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.remove('active');
      });
    });
  }
}

function renderPatientTable() {
  const tbody = document.querySelector('#patientTable tbody');
  if (!tbody) return;
  const patients = getStorage(STORAGE_KEYS.patients);
  tbody.innerHTML = '';
  if (patients.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" class="empty-state">No patient records found.</td></tr>`;
    return;
  }
  patients.forEach(p => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>#${p.id}</td>
      <td>${p.name}</td>
      <td>${p.age}</td>
      <td>${p.phone}</td>
      <td>${p.gender || '-'}</td>
      <td>${p.date}</td>
    `;
    tbody.appendChild(tr);
  });
}

function renderAppointments() {
  const tbody = document.querySelector('#appointmentsTable tbody');
  if (!tbody) return;
  const appointments = getStorage(STORAGE_KEYS.appointments);
  tbody.innerHTML = '';
  if (appointments.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="empty-state">No appointments found.</td></tr>`;
    return;
  }
  appointments.forEach(a => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>#${a.id}</td>
      <td>${a.patientName}</td>
      <td>${a.age}</td>
      <td>${a.department}</td>
      <td>${a.doctor}</td>
      <td>${a.date}</td>
      <td>
        <select class="status-select" data-id="${a.id}">
          <option value="Pending" ${a.status === 'Pending' ? 'selected' : ''}>Pending</option>
          <option value="Confirmed" ${a.status === 'Confirmed' ? 'selected' : ''}>Confirmed</option>
          <option value="Cancelled" ${a.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
        </select>
        <button class="btn btn-danger btn-sm" onclick="deleteAppointment(${a.id})">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
  tbody.querySelectorAll('.status-select').forEach(select => {
    select.addEventListener('change', (e) => {
      const id = parseInt(e.target.getAttribute('data-id'));
      updateAppointmentStatus(id, e.target.value);
    });
  });
}

window.deleteAppointment = function(id) {
  if (!confirm('Are you sure you want to delete this appointment?')) return;
  const appointments = getStorage(STORAGE_KEYS.appointments);
  const filtered = appointments.filter(a => a.id !== id);
  setStorage(STORAGE_KEYS.appointments, filtered);
  renderAppointments();
  showToast('Appointment deleted successfully', 'success');
};

function updateAppointmentStatus(id, status) {
  const appointments = getStorage(STORAGE_KEYS.appointments);
  const appointment = appointments.find(a => a.id === id);
  if (appointment) {
    appointment.status = status;
    setStorage(STORAGE_KEYS.appointments, appointments);
    renderAppointments();
    showToast(`Appointment status updated to ${status}`, 'success');
  }
}

function renderFeedback() {
  const container = document.querySelector('#feedbackList');
  if (!container) return;
  const feedbacks = getStorage(STORAGE_KEYS.feedback);
  container.innerHTML = '';
  if (feedbacks.length === 0) {
    container.innerHTML = `<p class="empty-state">No feedback submitted yet.</p>`;
    return;
  }
  feedbacks.forEach(f => {
    const stars = '★'.repeat(f.rating) + '☆'.repeat(5 - f.rating);
    const el = document.createElement('div');
    el.className = 'card';
    el.style.marginBottom = '1rem';
    el.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem;">
        <strong style="color:var(--primary-teal);">${f.name}</strong>
        <div style="color:#fb8c00;font-size:1.1rem;">${stars}</div>
      </div>
      <p style="color:var(--text-muted);margin-bottom:0.5rem;font-size:0.95rem;">"${f.comment}"</p>
      <div style="font-size:0.85rem;color:var(--text-muted);">${f.date}</div>
    `;
    container.appendChild(el);
  });
}

function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });
}

function initDoctorFilter() {
  const filter = document.querySelector('#departmentFilter');
  const cards = document.querySelectorAll('.doctor-card');
  if (!filter || !cards.length) return;
  filter.addEventListener('change', (e) => {
    const value = e.target.value;
    cards.forEach(card => {
      if (value === 'all' || card.dataset.department === value) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
}

function initCostEstimator() {
  const deptSelect = document.querySelector('#estimatorDepartment');
  const serviceList = document.querySelector('#serviceList');
  const totalEl = document.querySelector('#costTotal');
  if (!deptSelect || !serviceList || !totalEl) return;

  function calculate() {
    let total = 0;
    serviceList.querySelectorAll('input[type="checkbox"]:checked').forEach(cb => {
      total += parseFloat(cb.dataset.price || 0);
    });
    totalEl.textContent = '$' + total.toFixed(2);
  }

  serviceList.querySelectorAll('input[type="checkbox"]').forEach(cb => {
    cb.addEventListener('change', calculate);
  });
  calculate();
}

function initDoctorCards() {
  const container = document.querySelector('#doctorsGrid');
  if (!container) return;
  container.innerHTML = '';
  SAMPLE_DOCTORS.forEach(doc => {
    const card = document.createElement('div');
    card.className = 'doctor-card';
    card.dataset.department = doc.department;
    card.innerHTML = `
      <div class="doctor-img">${doc.photo}</div>
      <div class="doctor-info">
        <h3>${doc.name}</h3>
        <span class="doctor-specialty">${doc.specialty}</span>
        <div class="doctor-details">
          <div class="doctor-detail"><span>📅</span> <span>${doc.days}</span></div>
          <div class="doctor-detail"><span>⏰</span> <span>${doc.timing}</span></div>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

function initDepartmentCards() {
  const container = document.querySelector('#departmentsGrid');
  if (!container) return;
  container.innerHTML = '';
  DEPARTMENTS.forEach(dept => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div style="font-size:3rem;margin-bottom:1rem;">${dept.icon}</div>
      <h3>${dept.name}</h3>
      <p>${dept.description}</p>
    `;
    container.appendChild(card);
  });
}

function initServiceCards() {
  const container = document.querySelector('#servicesGrid');
  if (!container) return;
  container.innerHTML = '';
  SERVICES.forEach(svc => {
    const card = document.createElement('div');
    card.className = 'service-card';
    card.innerHTML = `
      <h3>${svc.name}</h3>
      <p>Professional medical service performed by certified specialists.</p>
      <span class="service-price">$${svc.price}</span>
    `;
    container.appendChild(card);
  });
}

function initPackageCards() {
  const container = document.querySelector('#packagesGrid');
  if (!container) return;
  container.innerHTML = '';
  PACKAGES.forEach(pkg => {
    const card = document.createElement('div');
    card.className = 'service-card';
    card.innerHTML = `
      <h3>${pkg.name}</h3>
      <p>${pkg.desc}</p>
      <span class="service-price">$${pkg.price}</span>
    `;
    container.appendChild(card);
  });
}

function initEstimatorCheckboxes() {
  const container = document.querySelector('#serviceList');
  if (!container) return;
  container.innerHTML = '';
  SERVICES.forEach(svc => {
    const label = document.createElement('label');
    label.className = 'checkbox-group';
    label.innerHTML = `
      <input type="checkbox" data-price="${svc.price}">
      <span>${svc.name} - $${svc.price}</span>
    `;
    container.appendChild(label);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initStorage();
  setActiveNav();
  initMobileMenu();

  renderPatientTable();
  renderAppointments();
  renderFeedback();
  initFAQ();
  initDoctorFilter();
  initCostEstimator();
  initDoctorCards();
  initDepartmentCards();
  initServiceCards();
  initPackageCards();
  initEstimatorCheckboxes();

  const registrationForm = document.querySelector('#registrationForm');
  if (registrationForm) {
    registrationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      clearFormErrors(registrationForm);
      if (!validateForm(registrationForm)) {
        showToast('Please fill in all required fields', 'error');
        return;
      }
      const patients = getStorage(STORAGE_KEYS.patients);
      const patient = {
        id: generateId('P'),
        name: registrationForm.elements['patientName'].value,
        age: registrationForm.elements['patientAge'].value,
        phone: registrationForm.elements['patientPhone'].value,
        gender: registrationForm.elements['patientGender'].value,
        bloodGroup: registrationForm.elements['patientBlood'].value,
        date: new Date().toISOString().split('T')[0]
      };
      patients.push(patient);
      setStorage(STORAGE_KEYS.patients, patients);
      renderPatientTable();
      registrationForm.reset();
      showToast('Patient registered successfully', 'success');
    });
  }

  const appointmentForm = document.querySelector('#appointmentForm');
  if (appointmentForm) {
    const deptSelect = appointmentForm.elements['appointmentDepartment'];
    const doctorSelect = appointmentForm.elements['appointmentDoctor'];
    const doctorOptions = doctorSelect ? Array.from(doctorSelect.options) : [];

    function updateDoctors() {
      const dept = deptSelect.value;
      doctorSelect.innerHTML = '<option value="">Select a doctor</option>';
      doctorOptions.forEach(opt => {
        if (!dept || opt.dataset.department === dept) {
          doctorSelect.add(opt.cloneNode(true));
        }
      });
    }

    if (deptSelect) {
      deptSelect.addEventListener('change', updateDoctors);
    }
    updateDoctors();

    appointmentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      clearFormErrors(appointmentForm);
      if (!validateForm(appointmentForm)) {
        showToast('Please fill in all required fields', 'error');
        return;
      }
      const appointments = getStorage(STORAGE_KEYS.appointments);
      const appointment = {
        id: generateId('A'),
        patientName: appointmentForm.elements['patientName'].value,
        age: appointmentForm.elements['patientAge'].value,
        phone: appointmentForm.elements['patientPhone'].value,
        department: appointmentForm.elements['appointmentDepartment'].value,
        doctor: appointmentForm.elements['appointmentDoctor'].value,
        date: appointmentForm.elements['appointmentDate'].value,
        status: 'Pending'
      };
      appointments.push(appointment);
      setStorage(STORAGE_KEYS.appointments, appointments);
      renderAppointments();

      const popup = document.querySelector('#confirmationPopup');
      const detail = document.querySelector('#confirmationDetails');
      if (popup && detail) {
        detail.innerHTML = `
          <p><strong>Patient:</strong> ${appointment.patientName}</p>
          <p><strong>Age:</strong> ${appointment.age}</p>
          <p><strong>Department:</strong> ${appointment.department}</p>
          <p><strong>Doctor:</strong> ${appointment.doctor}</p>
          <p><strong>Date:</strong> ${appointment.date}</p>
        `;
        popup.classList.add('active');
      }
      appointmentForm.reset();
      updateDoctors();
    });
  }

  const closePopup = document.querySelector('#closePopup');
  const popup = document.querySelector('#confirmationPopup');
  if (closePopup && popup) {
    closePopup.addEventListener('click', () => {
      popup.classList.remove('active');
    });
    popup.addEventListener('click', (e) => {
      if (e.target === popup) popup.classList.remove('active');
    });
  }

  const feedbackForm = document.querySelector('#feedbackForm');
  if (feedbackForm) {
    feedbackForm.addEventListener('submit', (e) => {
      e.preventDefault();
      clearFormErrors(feedbackForm);
      if (!validateForm(feedbackForm)) {
        showToast('Please fill in all fields', 'error');
        return;
      }
      const ratingEl = feedbackForm.elements['feedbackRating'];
      const rating = ratingEl ? parseInt(ratingEl.value) : 0;
      const feedbacks = getStorage(STORAGE_KEYS.feedback);
      const feedback = {
        id: generateId('F'),
        name: feedbackForm.elements['feedbackName'].value,
        rating: rating,
        comment: feedbackForm.elements['feedbackComment'].value,
        date: new Date().toISOString().split('T')[0]
      };
      feedbacks.push(feedback);
      setStorage(STORAGE_KEYS.feedback, feedbacks);
      renderFeedback();
      feedbackForm.reset();
      showToast('Thank you for your feedback!', 'success');
    });
  }

  const today = new Date().toISOString().split('T')[0];
  const dateInputs = document.querySelectorAll('input[type="date"]');
  dateInputs.forEach(input => {
    if (!input.min) input.min = today;
  });
});