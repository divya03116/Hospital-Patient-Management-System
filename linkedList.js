/**
 * Linked List implementation for Patient Medical History
 */

class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
        this.size = 0;
    }

    // Add a new medical record to the beginning of the list
    addRecord(data) {
        // Create a new node
        const newNode = new Node(data);
        
        // If the list is empty, make the new node the head
        if (!this.head) {
            this.head = newNode;
        } else {
            // Otherwise, make the new node the head and link it to the old head
            newNode.next = this.head;
            this.head = newNode;
        }
        
        this.size++;
        return true;
    }

    // Get all medical records for a specific patient
    getPatientHistory(patientId) {
        const records = [];
        let current = this.head;
        
        while (current) {
            if (current.data.patientId === patientId) {
                records.push(current.data);
            }
            current = current.next;
        }
        
        // Sort records by date (newest first)
        records.sort((a, b) => new Date(b.date) - new Date(a.date));
        
        return records;
    }

    // Delete a specific medical record by ID
    deleteRecord(recordId) {
        // If list is empty, return false
        if (!this.head) {
            return false;
        }
        
        // If the head needs to be removed
        if (this.head.data.id === recordId) {
            this.head = this.head.next;
            this.size--;
            return true;
        }
        
        // Find the record to remove
        let current = this.head;
        let previous = null;
        
        while (current && current.data.id !== recordId) {
            previous = current;
            current = current.next;
        }
        
        // If record not found
        if (!current) {
            return false;
        }
        
        // Remove the record
        previous.next = current.next;
        this.size--;
        
        return true;
    }

    // Update a specific medical record
    updateRecord(recordId, newData) {
        let current = this.head;
        
        while (current) {
            if (current.data.id === recordId) {
                // Preserve the ID and patientId
                newData.id = recordId;
                newData.patientId = current.data.patientId;
                
                // Update the record data
                current.data = newData;
                return true;
            }
            current = current.next;
        }
        
        return false;
    }

    // Get a specific medical record by ID
    getRecord(recordId) {
        let current = this.head;
        
        while (current) {
            if (current.data.id === recordId) {
                return current.data;
            }
            current = current.next;
        }
        
        return null;
    }

    // Get all medical records
    getAllRecords() {
        const records = [];
        let current = this.head;
        
        while (current) {
            records.push(current.data);
            current = current.next;
        }
        
        return records;
    }

    // Get the size of the list
    getSize() {
        return this.size;
    }

    // Check if the list is empty
    isEmpty() {
        return this.size === 0;
    }
}

// Export the LinkedList class
if (typeof module !== 'undefined') {
    module.exports = LinkedList;
}