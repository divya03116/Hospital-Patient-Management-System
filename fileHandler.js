/**
 * File Handler for data persistence
 * This simulates file handling in a browser environment using localStorage
 */

class FileHandler {
    constructor() {
        // Initialize storage if it doesn't exist
        if (!localStorage.getItem('patients')) {
            localStorage.setItem('patients', JSON.stringify([]));
        }
        if (!localStorage.getItem('appointments')) {
            localStorage.setItem('appointments', JSON.stringify([]));
        }
        if (!localStorage.getItem('medicalRecords')) {
            localStorage.setItem('medicalRecords', JSON.stringify([]));
        }
    }

    // Patient data operations
    savePatient(patient) {
        const patients = this.getAllPatients();
        // Check if patient already exists
        const index = patients.findIndex(p => p.id === patient.id);
        
        if (index !== -1) {
            // Update existing patient
            patients[index] = patient;
        } else {
            // Add new patient
            patients.push(patient);
        }
        
        localStorage.setItem('patients', JSON.stringify(patients));
        return true;
    }

    getPatient(patientId) {
        const patients = this.getAllPatients();
        return patients.find(patient => patient.id === patientId) || null;
    }

    getAllPatients() {
        return JSON.parse(localStorage.getItem('patients')) || [];
    }

    deletePatient(patientId) {
        let patients = this.getAllPatients();
        patients = patients.filter(patient => patient.id !== patientId);
        localStorage.setItem('patients', JSON.stringify(patients));
        
        // Also delete related appointments and medical records
        this.deletePatientAppointments(patientId);
        this.deletePatientMedicalRecords(patientId);
        
        return true;
    }

    // Appointment data operations
    saveAppointment(appointment) {
        const appointments = this.getAllAppointments();
        // Check if appointment already exists
        const index = appointments.findIndex(a => a.id === appointment.id);
        
        if (index !== -1) {
            // Update existing appointment
            appointments[index] = appointment;
        } else {
            // Add new appointment
            appointments.push(appointment);
        }
        
        localStorage.setItem('appointments', JSON.stringify(appointments));
        return true;
    }

    getAppointment(appointmentId) {
        const appointments = this.getAllAppointments();
        return appointments.find(appointment => appointment.id === appointmentId) || null;
    }

    getAllAppointments() {
        return JSON.parse(localStorage.getItem('appointments')) || [];
    }

    deleteAppointment(appointmentId) {
        let appointments = this.getAllAppointments();
        appointments = appointments.filter(appointment => appointment.id !== appointmentId);
        localStorage.setItem('appointments', JSON.stringify(appointments));
        return true;
    }

    deletePatientAppointments(patientId) {
        let appointments = this.getAllAppointments();
        appointments = appointments.filter(appointment => appointment.patientId !== patientId);
        localStorage.setItem('appointments', JSON.stringify(appointments));
        return true;
    }

    // Medical record data operations
    saveMedicalRecord(record) {
        const records = this.getAllMedicalRecords();
        // Check if record already exists
        const index = records.findIndex(r => r.id === record.id);
        
        if (index !== -1) {
            // Update existing record
            records[index] = record;
        } else {
            // Add new record
            records.push(record);
        }
        
        localStorage.setItem('medicalRecords', JSON.stringify(records));
        return true;
    }

    getMedicalRecord(recordId) {
        const records = this.getAllMedicalRecords();
        return records.find(record => record.id === recordId) || null;
    }

    getAllMedicalRecords() {
        return JSON.parse(localStorage.getItem('medicalRecords')) || [];
    }

    getPatientMedicalRecords(patientId) {
        const records = this.getAllMedicalRecords();
        return records.filter(record => record.patientId === patientId);
    }

    deleteMedicalRecord(recordId) {
        let records = this.getAllMedicalRecords();
        records = records.filter(record => record.id !== recordId);
        localStorage.setItem('medicalRecords', JSON.stringify(records));
        return true;
    }

    deletePatientMedicalRecords(patientId) {
        let records = this.getAllMedicalRecords();
        records = records.filter(record => record.patientId !== patientId);
        localStorage.setItem('medicalRecords', JSON.stringify(records));
        return true;
    }

    // Export data to JSON file (simulated download in browser)
    exportData() {
        const data = {
            patients: this.getAllPatients(),
            appointments: this.getAllAppointments(),
            medicalRecords: this.getAllMedicalRecords()
        };
        
        const dataStr = JSON.stringify(data, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
        
        const exportFileDefaultName = 'hospital_data.json';
        
        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
    }

    // Import data from JSON file (simulated in browser)
    importData(jsonData) {
        try {
            const data = JSON.parse(jsonData);
            
            if (data.patients) {
                localStorage.setItem('patients', JSON.stringify(data.patients));
            }
            
            if (data.appointments) {
                localStorage.setItem('appointments', JSON.stringify(data.appointments));
            }
            
            if (data.medicalRecords) {
                localStorage.setItem('medicalRecords', JSON.stringify(data.medicalRecords));
            }
            
            return true;
        } catch (error) {
            console.error('Error importing data:', error);
            return false;
        }
    }

    // Clear all data
    clearAllData() {
        localStorage.removeItem('patients');
        localStorage.removeItem('appointments');
        localStorage.removeItem('medicalRecords');
        
        // Reinitialize empty storage
        localStorage.setItem('patients', JSON.stringify([]));
        localStorage.setItem('appointments', JSON.stringify([]));
        localStorage.setItem('medicalRecords', JSON.stringify([]));
        
        return true;
    }
}

// Export the FileHandler class
if (typeof module !== 'undefined') {
    module.exports = FileHandler;
}