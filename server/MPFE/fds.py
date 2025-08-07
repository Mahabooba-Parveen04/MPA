CREATE DATABASE HospitalDB;
USE HospitalDB;
CREATE TABLE Patients (    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),    age INT,
    gender VARCHAR(10),    disease VARCHAR(100),
    phone VARCHAR(15));

import mysql.connector
# Establishing the connection to MySQL databasedb = mysql.connector.connect(
    host="localhost",    user="root",         # Replace with your MySQL username
    password="password", # Replace with your MySQL password    database="HospitalDB"
)
cursor = db.cursor()
def add_patient():    name = input("Enter patient's name: ")
    age = int(input("Enter patient's age: "))    gender = input("Enter patient's gender (Male/Female): ")
    disease = input("Enter patient's disease: ")    phone = input("Enter patient's phone number: ")
    # Insert patient record into the database
    cursor.execute("INSERT INTO Patients (name, age, gender, disease, phone) VALUES (%s, %s, %s, %s, %s)",                    (name, age, gender, disease, phone))
    db.commit()    print(f"Patient {name} added successfully!")
def view_patients():
    # Fetch all patient records    cursor.execute("SELECT * FROM Patients")
    patients = cursor.fetchall()
    if len(patients) == 0:        print("No patients found.")
    else:        print("Patient List:")
        for patient in patients:            print(f"ID: {patient[0]}, Name: {patient[1]}, Age: {patient[2]}, Gender: {patient[3]}, Disease: {patient[4]}, Phone: {patient[5]}")
def update_patient():
    patient_id = int(input("Enter the ID of the patient you want to update: "))    
    # Check if patient exists    cursor.execute("SELECT * FROM Patients WHERE id = %s", (patient_id,))
    patient = cursor.fetchone()    
    if not patient:        print(f"No patient found with ID {patient_id}.")
        return
    print(f"Current details: Name={patient[1]}, Age={patient[2]}, Gender={patient[3]}, Disease={patient[4]}, Phone={patient[5]}")
    # Get new details    name = input("Enter new name: ")
    age = int(input("Enter new age: "))
    gender = input("Enter new gender: ")    disease = input("Enter new disease: ")
    phone = input("Enter new phone number: ")
    # Update patient record in the database    cursor.execute("UPDATE Patients SET name = %s, age = %s, gender = %s, disease = %s, phone = %s WHERE id = %s", 
                   (name, age, gender, disease, phone, patient_id))    db.commit()
    print(f"Patient {name}'s record updated successfully!")
def delete_patient():    patient_id = int(input("Enter the ID of the patient you want to delete: "))
        # Check if patient exists
    cursor.execute("SELECT * FROM Patients WHERE id = %s", (patient_id,))    patient = cursor.fetchone()
    if not patient:
        print(f"No patient found with ID {patient_id}.")        return
    # Delete patient record from the database
    cursor.execute("DELETE FROM Patients WHERE id = %s", (patient_id,))    db.commit()
    print(f"Patient with ID {patient_id} deleted successfully!")
def hospital_menu():    while True:
        print("\nHospital Management System")        print("1. Add Patient")
        print("2. View All Patients")        print("3. Update Patient")
        print("4. Delete Patient")        print("5. Exit")
        choice = int(input("Enter your choice: "))
                if choice == 1:
            add_patient()        elif choice == 2:
            view_patients()        elif choice == 3:
            update_patient()        elif choice == 4:
            delete_patient()        elif choice == 5:
            print("Exiting the system. Goodbye!")            break
        else:            print("Invalid choice. Please try again.")
# Run the hospital management menu
hospital_menu()
# Close the connectiondb.close()