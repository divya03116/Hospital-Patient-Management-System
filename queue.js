/**
 * Queue implementation for Patient Appointments
 */

class Queue {
    constructor() {
        this.items = [];
        this.frontIndex = 0;
        this.backIndex = 0;
    }

    // Add a new appointment to the queue
    enqueue(appointment) {
        this.items[this.backIndex] = appointment;
        this.backIndex++;
        return true;
    }

    // Remove and return the next appointment in the queue
    dequeue() {
        if (this.isEmpty()) {
            return null;
        }
        
        const item = this.items[this.frontIndex];
        delete this.items[this.frontIndex];
        this.frontIndex++;
        
        // Reset indices when queue is empty
        if (this.isEmpty()) {
            this.frontIndex = 0;
            this.backIndex = 0;
        }
        
        return item;
    }

    // Return the next appointment without removing it
    peek() {
        if (this.isEmpty()) {
            return null;
        }
        
        return this.items[this.frontIndex];
    }

    // Check if the queue is empty
    isEmpty() {
        return this.frontIndex === this.backIndex;
    }

    // Get the size of the queue
    size() {
        return this.backIndex - this.frontIndex;
    }

    // Get all appointments in the queue
    getAllAppointments() {
        const appointments = [];
        
        for (let i = this.frontIndex; i < this.backIndex; i++) {
            appointments.push(this.items[i]);
        }
        
        return appointments;
    }

    // Get all appointments for a specific date
    getAppointmentsByDate(date) {
        const appointments = [];
        
        for (let i = this.frontIndex; i < this.backIndex; i++) {
            if (this.items[i].date === date) {
                appointments.push(this.items[i]);
            }
        }
        
        return appointments;
    }

    // Get all appointments for a specific patient
    getAppointmentsByPatient(patientId) {
        const appointments = [];
        
        for (let i = this.frontIndex; i < this.backIndex; i++) {
            if (this.items[i].patientId === patientId) {
                appointments.push(this.items[i]);
            }
        }
        
        return appointments;
    }

    // Remove a specific appointment by ID
    removeAppointment(appointmentId) {
        let found = false;
        const tempQueue = [];
        
        // Move all items except the one to remove to a temporary array
        for (let i = this.frontIndex; i < this.backIndex; i++) {
            if (this.items[i].id !== appointmentId) {
                tempQueue.push(this.items[i]);
            } else {
                found = true;
            }
        }
        
        if (found) {
            // Reset the queue
            this.items = tempQueue;
            this.frontIndex = 0;
            this.backIndex = tempQueue.length;
            return true;
        }
        
        return false;
    }

    // Clear all appointments
    clear() {
        this.items = [];
        this.frontIndex = 0;
        this.backIndex = 0;
    }
}

// Export the Queue class
if (typeof module !== 'undefined') {
    module.exports = Queue;
}