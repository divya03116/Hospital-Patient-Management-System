// Initialize objects
const linkedList = new LinkedList();
const appointmentQueue = new Queue();

// Generate unique ID
function generateId(prefix = '') {
    return prefix + Math.random().toString(36).substr(2, 9);
}

// Format date
function formatDate(date) {
    const d = new Date(date);
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const year = d.getFullYear();
    return `${year}-${month}-${day}`;
}

// Navigation
function navigateTo(sectionId) {
    document.querySelectorAll('section').forEach(section => {
        section.classList.remove('active');
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    document.getElementById(sectionId).classList.add('active');
    document.querySelector(`.nav-link[data-section="${sectionId}"]`).classList.add('active');
}

// Load data from database
async function loadData() {
    try {
        console.log("Loading data from database...");
        
        // Load patients
        const patients = await window.database.getAllPatients();
        console.log("Loaded patients:", patients);
        patients.forEach(patient => displayPatient(patient));
        
        // Load appointments
        const appointments = await window.database.getAllAppointments();
        console.log("Loaded appointments:", appointments);
        appointments.forEach(appointment => {
            appointmentQueue.enqueue(appointment);
            displayAppointment(appointment);
        });
        
        // Load medical records
        const records = await window.database.getAllMedicalRecords();
        console.log("Loaded medical records:", records);
        records.forEach(record => {
            linkedList.append(record);
            displayMedicalRecord(record);
        });
        
        // Update dashboard
        await updateDashboard();
        console.log("Data loading complete");
    } catch (error) {
        console.error("Error loading data:", error);
    }
}

// Update dashboard statistics
async function updateDashboard() {
    try {
        console.log("Updating dashboard...");
        
        // Get data from database
        const patients = await window.database.getAllPatients();
        const appointments = await window.database.getAllAppointments();
        const records = await window.database.getAllMedicalRecords();
        
        // Update counts
        document.getElementById('total-patients').textContent = patients.length;
        document.getElementById('appointments-today').textContent = appointments.length;
        document.getElementById('active-cases').textContent = records.length;
        
        // Update patient dropdown options
        updatePatientDropdowns(patients);
        
        console.log("Dashboard updated successfully");
    } catch (error) {
        console.error("Error updating dashboard:", error);
    }
}

// Update patient dropdowns
function updatePatientDropdowns(patients) {
    // Get all patient dropdown elements
    const patientDropdowns = document.querySelectorAll('.patient-dropdown');
    
    // Clear existing options
    patientDropdowns.forEach(dropdown => {
        dropdown.innerHTML = '<option value="">Select Patient</option>';
        
        // Add patient options
        patients.forEach(patient => {
            const option = document.createElement('option');
            option.value = patient.id;
            option.textContent = `${patient.name} (ID: ${patient.id})`;
            dropdown.appendChild(option);
        });
    });
}

// Patient functions
async function addPatient(e) {
    e.preventDefault();
    console.log("Patient form submitted");
    
    // Get form values
    const name = document.getElementById('patient-name').value;
    const age = document.getElementById('patient-age').value;
    const gender = document.getElementById('patient-gender').value;
    const contact = document.getElementById('patient-contact').value;
    const address = document.getElementById('patient-address').value;
    
    // Validate form
    if (!name || !age || !gender || !contact) {
        alert('Please fill in all required fields');
        return;
    }
    
    console.log("Patient data:", { name, age, gender, contact, address });
    
    // Create patient object
    const patient = {
        id: generateId('PAT'),
        name,
        age,
        gender,
        contact,
        address,
        registrationDate: formatDate(new Date())
    };
    
    try {
        // Save to database
        await window.database.savePatient(patient);
        
        // Display the patient
        displayPatient(patient);
        
        // Reset form
        document.getElementById('patient-form').reset();
        
        // Update dashboard
        await updateDashboard();
        
        alert('Patient added successfully!');
    } catch (error) {
        console.error("Error adding patient:", error);
        alert('Failed to add patient. Please try again.');
    }
}

function displayPatient(patient) {
    const table = document.getElementById('patient-table').getElementsByTagName('tbody')[0];
    const row = table.insertRow();
    
    row.innerHTML = `
        <td>${patient.id}</td>
        <td>${patient.name}</td>
        <td>${patient.age}</td>
        <td>${patient.gender}</td>
        <td>${patient.contact}</td>
        <td>${patient.address}</td>
        <td class="action-cell">
            <button class="action-btn edit-btn" data-id="${patient.id}"><i class="fas fa-edit"></i></button>
            <button class="action-btn delete-btn" data-id="${patient.id}"><i class="fas fa-trash"></i></button>
            <button class="action-btn view-btn" data-id="${patient.id}"><i class="fas fa-eye"></i></button>
        </td>
    `;
}

function searchPatients() {
    const searchTerm = document.getElementById('patient-search').value.toLowerCase();
    const rows = document.querySelectorAll('#patient-table tbody tr');
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm) ? '' : 'none';
    });
}

// Appointment functions
async function addAppointment(e) {
    e.preventDefault();
    console.log("Appointment form submitted");
    
    const patientId = document.getElementById('appointment-patient-id').value;
    const date = document.getElementById('appointment-date').value;
    const time = document.getElementById('appointment-time').value;
    const doctor = document.getElementById('appointment-doctor').value;
    const reason = document.getElementById('appointment-reason').value;
    
    if (!patientId || !date || !time || !doctor) {
        alert('Please fill in all required fields');
        return;
    }
    
    console.log("Appointment data:", { patientId, date, time, doctor, reason });
    
    const appointment = {
        id: generateId('APP'),
        patientId,
        date,
        time,
        doctor,
        reason,
        status: 'Scheduled'
    };
    
    try {
        await window.database.saveAppointment(appointment);
        appointmentQueue.enqueue(appointment);
        displayAppointment(appointment);
        document.getElementById('appointment-form').reset();
        await updateDashboard();
        alert('Appointment scheduled successfully!');
    } catch (error) {
        console.error("Error adding appointment:", error);
        alert("Failed to add appointment. Please try again.");
    }
}

function displayAppointment(appointment) {
    const table = document.getElementById('appointment-table').getElementsByTagName('tbody')[0];
    const row = table.insertRow();
    
    row.innerHTML = `
        <td>${appointment.id}</td>
        <td>${appointment.patientId}</td>
        <td>${appointment.date}</td>
        <td>${appointment.time}</td>
        <td>${appointment.doctor}</td>
        <td>${appointment.reason || ''}</td>
        <td class="action-cell">
            <button class="action-btn delete-btn" data-id="${appointment.id}"><i class="fas fa-trash"></i></button>
        </td>
    `;
}

function processNextAppointment() {
    if (!appointmentQueue.isEmpty()) {
        const appointment = appointmentQueue.dequeue();
        document.getElementById('current-appointment-details').innerHTML = `
            <h3>Current Appointment</h3>
            <p><strong>Patient ID:</strong> ${appointment.patientId}</p>
            <p><strong>Doctor:</strong> ${appointment.doctor}</p>
            <p><strong>Reason:</strong> ${appointment.reason || 'N/A'}</p>
            <p><strong>Time:</strong> ${appointment.time}</p>
        `;
        
        // Remove from table
        const rows = document.querySelectorAll('#appointment-table tbody tr');
        rows.forEach(row => {
            if (row.cells[0].textContent === appointment.id) {
                row.remove();
            }
        });
    } else {
        document.getElementById('current-appointment-details').innerHTML = '<p>No appointments in queue</p>';
    }
}

// Medical record functions
async function addMedicalRecord(e) {
    e.preventDefault();
    console.log("Medical record form submitted");
    
    const patientId = document.getElementById('record-patient-id').value;
    const date = document.getElementById('record-date').value;
    const diagnosis = document.getElementById('record-diagnosis').value;
    const treatment = document.getElementById('record-treatment').value;
    const notes = document.getElementById('record-notes').value;
    
    if (!patientId || !date || !diagnosis) {
        alert('Please fill in all required fields');
        return;
    }
    
    const record = {
        id: generateId('MED'),
        patientId,
        date,
        diagnosis,
        treatment,
        notes
    };
    
    try {
        await window.database.saveMedicalRecord(record);
        linkedList.append(record);
        displayMedicalRecord(record);
        document.getElementById('medical-record-form').reset();
        await updateDashboard();
        alert('Medical record added successfully!');
    } catch (error) {
        console.error("Error adding medical record:", error);
        alert("Failed to add medical record. Please try again.");
    }
}

function displayMedicalRecord(record) {
    const container = document.getElementById('medical-records-list');
    const recordElement = document.createElement('div');
    recordElement.className = 'medical-record';
    recordElement.dataset.id = record.id;
    
    recordElement.innerHTML = `
        <h4>Patient ID: ${record.patientId} - ${record.date}</h4>
        <p><strong>Diagnosis:</strong> ${record.diagnosis}</p>
        <p><strong>Treatment:</strong> ${record.treatment}</p>
        <p><strong>Notes:</strong> ${record.notes || 'N/A'}</p>
        <div class="action-cell">
            <button class="action-btn delete-btn" data-id="${record.id}"><i class="fas fa-trash"></i></button>
        </div>
    `;
    
    container.appendChild(recordElement);
}

function searchMedicalHistory() {
    const patientId = document.getElementById('history-patient-search').value;
    const container = document.getElementById('patient-history-details');
    container.innerHTML = '';
    
    let currentNode = linkedList.head;
    let found = false;
    
    while (currentNode) {
        if (currentNode.data.patientId === patientId) {
            found = true;
            const recordElement = document.createElement('div');
            recordElement.className = 'medical-record';
            
            recordElement.innerHTML = `
                <h4>Date: ${currentNode.data.date}</h4>
                <p><strong>Diagnosis:</strong> ${currentNode.data.diagnosis}</p>
                <p><strong>Treatment:</strong> ${currentNode.data.treatment}</p>
                <p><strong>Notes:</strong> ${currentNode.data.notes || 'N/A'}</p>
            `;
            
            container.appendChild(recordElement);
        }
        currentNode = currentNode.next;
    }
    
    if (!found) {
        container.innerHTML = '<p>No medical history found for this patient</p>';
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', async () => {
    console.log("DOM fully loaded");
    
    try {
        // Wait for database to be ready before setting up UI
        console.log("Waiting for database to be ready...");
        await window.database.waitForReady();
        console.log("Database is ready!");
        
        // Load initial data
        await loadData();
        
        // Initialize charts
        if (typeof initializeCharts === 'function') {
            initializeCharts();
        }
        
        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                const section = this.getAttribute('data-section');
                navigateTo(section);
            });
        });
        
        // Patient form
        const patientForm = document.getElementById('patient-form');
        if (patientForm) {
            console.log("Patient form found, attaching event listener");
            patientForm.addEventListener('submit', addPatient);
        } else {
            console.log("Patient form not found");
        }
        
        // Patient search
        const patientSearch = document.getElementById('patient-search');
        if (patientSearch) {
            patientSearch.addEventListener('input', searchPatients);
        }
        
        // Appointment form
        const appointmentForm = document.getElementById('appointment-form');
        if (appointmentForm) {
            console.log("Appointment form found, attaching event listener");
            appointmentForm.addEventListener('submit', addAppointment);
        } else {
            console.log("Appointment form not found");
        }
        
        // Process next appointment
        const processAppointment = document.getElementById('next-appointment');
        if (processAppointment) {
            processAppointment.addEventListener('click', processNextAppointment);
        }
        
        // Medical record form
        const medicalRecordForm = document.getElementById('medical-record-form');
        if (medicalRecordForm) {
            console.log("Medical record form found, attaching event listener");
            medicalRecordForm.addEventListener('submit', addMedicalRecord);
        } else {
            console.log("Medical record form not found");
        }
        
        // Search medical history
        const searchHistory = document.getElementById('search-history');
        if (searchHistory) {
            searchHistory.addEventListener('click', searchMedicalHistory);
        }
        
        // Delete buttons (using event delegation)
        document.addEventListener('click', function(e) {
            if (e.target.closest('.delete-btn')) {
                const button = e.target.closest('.delete-btn');
                const id = button.getAttribute('data-id');
                const row = button.closest('tr') || button.closest('.medical-record');
                
                if (row) {
                    row.remove();
                    updateDashboard();
                }
            }
        });
    } catch (error) {
        console.error("Error during initialization:", error);
    }
});