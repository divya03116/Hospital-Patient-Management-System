/**
 * Real Database Implementation using IndexedDB
 */

class Database {
    constructor() {
        this.dbName = 'hospitalDB';
        this.dbVersion = 1;
        this.db = null;
        this.ready = false;
        this.readyPromise = this.initDatabase();
    }

    async initDatabase() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.dbName, this.dbVersion);
            
            request.onerror = (event) => {
                console.error("Database error:", event.target.error);
                reject(event.target.error);
            };
            
            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                
                // Create object stores (tables)
                if (!db.objectStoreNames.contains('patients')) {
                    const patientsStore = db.createObjectStore('patients', { keyPath: 'id' });
                    patientsStore.createIndex('name', 'name', { unique: false });
                }
                
                if (!db.objectStoreNames.contains('appointments')) {
                    const appointmentsStore = db.createObjectStore('appointments', { keyPath: 'id' });
                    appointmentsStore.createIndex('patientId', 'patientId', { unique: false });
                    appointmentsStore.createIndex('date', 'date', { unique: false });
                }
                
                if (!db.objectStoreNames.contains('medicalRecords')) {
                    const recordsStore = db.createObjectStore('medicalRecords', { keyPath: 'id' });
                    recordsStore.createIndex('patientId', 'patientId', { unique: false });
                }
            };
            
            request.onsuccess = (event) => {
                this.db = event.target.result;
                this.ready = true;
                console.log("Database initialized successfully");
                resolve(this.db);
            };
        });
    }

    async waitForReady() {
        if (this.ready) return Promise.resolve();
        return this.readyPromise;
    }

    // Patient operations
    async getAllPatients() {
        await this.waitForReady();
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['patients'], 'readonly');
            const store = transaction.objectStore('patients');
            const request = store.getAll();
            
            request.onsuccess = () => {
                resolve(request.result || []);
            };
            
            request.onerror = (event) => {
                console.error("Error getting patients:", event.target.error);
                reject(event.target.error);
            };
        });
    }

    async savePatient(patient) {
        await this.waitForReady();
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['patients'], 'readwrite');
            const store = transaction.objectStore('patients');
            const request = store.put(patient);
            
            request.onsuccess = () => {
                resolve(patient);
            };
            
            request.onerror = (event) => {
                console.error("Error saving patient:", event.target.error);
                reject(event.target.error);
            };
        });
    }

    // Appointment operations
    async getAllAppointments() {
        await this.waitForReady();
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['appointments'], 'readonly');
            const store = transaction.objectStore('appointments');
            const request = store.getAll();
            
            request.onsuccess = () => {
                resolve(request.result || []);
            };
            
            request.onerror = (event) => {
                console.error("Error getting appointments:", event.target.error);
                reject(event.target.error);
            };
        });
    }

    async saveAppointment(appointment) {
        await this.waitForReady();
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['appointments'], 'readwrite');
            const store = transaction.objectStore('appointments');
            const request = store.put(appointment);
            
            request.onsuccess = () => {
                resolve(appointment);
            };
            
            request.onerror = (event) => {
                console.error("Error saving appointment:", event.target.error);
                reject(event.target.error);
            };
        });
    }

    // Medical record operations
    async getAllMedicalRecords() {
        await this.waitForReady();
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['medicalRecords'], 'readonly');
            const store = transaction.objectStore('medicalRecords');
            const request = store.getAll();
            
            request.onsuccess = () => {
                resolve(request.result || []);
            };
            
            request.onerror = (event) => {
                console.error("Error getting medical records:", event.target.error);
                reject(event.target.error);
            };
        });
    }

    async saveMedicalRecord(record) {
        await this.waitForReady();
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(['medicalRecords'], 'readwrite');
            const store = transaction.objectStore('medicalRecords');
            const request = store.put(record);
            
            request.onsuccess = () => {
                resolve(record);
            };
            
            request.onerror = (event) => {
                console.error("Error saving medical record:", event.target.error);
                reject(event.target.error);
            };
        });
    }
}

// Create and export a singleton instance
const database = new Database();
window.database = database;