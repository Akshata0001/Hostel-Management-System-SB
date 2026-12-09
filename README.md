# Hostel Management System

A web-based application developed using Spring Boot and MySQL to manage hostel student admissions, room allocation and fee details efficiently.

## Features

- Add new hostel student admissions.
- View all registered students.
- Update existing student details.
- Delete student records.
- Search student details by ID.
- Automatically generate student IDs.
- Allocate rooms based on room availability.
- Display room occupancy status.
- Prevent booking of already full rooms.
- Calculate pending hostel fees automatically.
- Filter students by pending fees.
- View students based on room number.
- Generate admission reports by date range.
- Validate student and admission details.
- Responsive user interface.

## Technologies Used

- Java 17
- Spring Boot 3.3.5
- Spring MVC
- Spring Data JPA
- MySQL
- HTML
- CSS
- JavaScript
- Bootstrap 5
- Maven

## Student Details

The system manages the following information:

- Student ID
- Student Name
- Room Number
- Admission Date
- Total Fees
- Fees Paid
- Pending Fees

## Validation Rules

- Student name is required and must contain only letters.
- Room number must be selected from the available rooms using the dropdown selection box.
- Admission date cannot be in the past.
- Fees paid cannot be negative.
- Fees paid cannot exceed the total hostel fees.
- Room allocation is allowed only for available hostel rooms.
- Each room has a maximum capacity of 3 students.
- Required student details must be provided.

## Database Setup

1. Install MySQL.
2. Create a database named `hostel_db`.
3. Configure your MySQL username and password in `application.properties`.
4. The application automatically creates and updates the required database table using Spring Data JPA.

## How to Run

1. Clone this repository.
2. Open the project in Eclipse IDE or IntelliJ IDEA.
3. Make sure Java 17 and MySQL are installed.
4. Start your MySQL server.
5. Configure the database credentials in `application.properties`.
6. Run the `HostelApplication.java` file.
7. Open your browser and visit:

`http://localhost:8080`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/hostel-students` | Add a student |
| GET | `/api/v1/hostel-students` | View all students |
| GET | `/api/v1/hostel-students/{id}` | Get student by ID |
| PUT | `/api/v1/hostel-students/{id}` | Update student |
| DELETE | `/api/v1/hostel-students/{id}` | Delete student |
| GET | `/api/v1/hostel-students/next-id` | Get next student ID |
| GET | `/api/v1/hostel-students/rooms` | View room availability |
| GET | `/api/v1/hostel-students/total-fees` | View total hostel fees |
| GET | `/api/v1/hostel-students/reports/pending-fees?amount=1000` | Filter pending fees |
| GET | `/api/v1/hostel-students/reports/room?roomNo=101` | Filter by room |
| GET | `/api/v1/hostel-students/reports/admissions?start=2026-01-01&end=2026-12-31` | Filter admissions by date |

## Live Demo

Deployed Website: [hostel-management-system-sb.up.railway.app](https://hostel-management-system-sb.up.railway.app/dashboard)

# Screenshots

 ## Home Page
<img width="1920" height="1010" alt="sb1" src="https://github.com/user-attachments/assets/29ca58b2-9289-4bab-9e83-2396f92058e7" />

 # Adding Students
<img width="1771" height="935" alt="sb2" src="https://github.com/user-attachments/assets/17c1de89-45ce-473d-984c-253bfed01e23" />
<img width="1790" height="977" alt="sb3" src="https://github.com/user-attachments/assets/b96a9a2a-bc0f-406d-9e90-9c996a7d9ede" />

# View Students
<img width="1920" height="979" alt="sb4" src="https://github.com/user-attachments/assets/82133758-b640-4f42-a652-58a734f5ba5c" />
<img width="1783" height="1016" alt="sb5" src="https://github.com/user-attachments/assets/8349c100-1e07-4986-b3a8-d60c8e785aad" />

# Update
<img width="1782" height="954" alt="sb13" src="https://github.com/user-attachments/assets/d970e433-a1be-45ff-b4fe-275994052a23" />
<img width="1778" height="958" alt="sb14" src="https://github.com/user-attachments/assets/08ea631b-27e3-40bd-8d2c-84ff05bff899" />

# Delete
<img width="1774" height="947" alt="sb15" src="https://github.com/user-attachments/assets/4eeba9a7-7906-4d42-9d6f-6e8c021ac202" />
<img width="1781" height="946" alt="sb16" src="https://github.com/user-attachments/assets/1efb0ca5-c04f-4866-aa0d-60121a72de3f" />

# Reports
<img width="1778" height="938" alt="sb6" src="https://github.com/user-attachments/assets/c651e46a-d7db-4684-9eb8-2c718d71831b" />
<img width="1880" height="1016" alt="sb7" src="https://github.com/user-attachments/assets/7a8475de-d114-4ab0-8c62-1dfdafed6f77" />
<img width="1822" height="934" alt="sb8" src="https://github.com/user-attachments/assets/aa69d599-b69d-4701-85bf-2f3969aa1349" />
<img width="1822" height="894" alt="sb9" src="https://github.com/user-attachments/assets/a98eca2b-4174-40cd-a22f-75cba6ad9718" />
<img width="1822" height="928" alt="sb10" src="https://github.com/user-attachments/assets/a48dddec-81d9-423a-a8ae-96f5835949b0" />
<img width="1920" height="1031" alt="sb11" src="https://github.com/user-attachments/assets/fca85eb9-2544-47bb-8fbc-367514b85ba6" />

## Author

**Name:**  Akshata
**USN:**   4AL24CS020









































<img width="1600" height="857" alt="WhatsApp Image 2026-12-01 at 09 47 35 (1) - Copy" src="https://github.com/user-attachments/assets/af14d36b-901e-4086-ac12-644ba9091a58" />
<img width="1600" height="820" alt="WhatsApp Image 2026-12-01 at 09 46 22 - Copy" src="https://github.com/user-attachments/assets/3bc4deb1-3a6e-4adc-af40-5dcaf812991f" />
<img width="1600" height="860" alt="WhatsApp Image 2026-12-01 at 09 46 22 (2) - Copy" src="https://github.com/user-attachments/assets/0eb890b5-dc04-4a68-b7a3-5ed9f049235e" />
<img width="1600" height="833" alt="WhatsApp Image 2026-12-01 at 09 46 22 (1) - Copy" src="https://github.com/user-attachments/assets/1dea6e44-8d94-416d-bddd-dfd3f408aff5" />
<img width="1600" height="858" alt="WhatsApp Image 2026-12-01 at 09 47 38" src="https://github.com/user-attachments/assets/974dd1de-d42b-4da6-8ea3-0f4adef46a89" />
<img width="1600" height="828" alt="WhatsApp Image 2026-12-01 at 09 47 37" src="https://github.com/user-attachments/assets/153c70d1-71b9-4c7b-85ca-6bd1033b6a1a" />
<img width="1600" height="862" alt="WhatsApp Image 2026-12-01 at 09 47 37 (3)" src="https://github.com/user-attachments/assets/f31a3f00-982d-49d3-8ed0-6ea63f046e25" />
<img width="1600" height="860" alt="WhatsApp Image 2026-12-01 at 09 47 37 (2)" src="https://github.com/user-attachments/assets/2d08beb8-665a-4d28-b7a6-65abb9522c77" />
<img width="1600" height="850" alt="WhatsApp Image 2026-12-01 at 09 47 37 (1)" src="https://github.com/user-attachments/assets/50a0cd76-2a6b-4070-aeab-e63363f0e141" />
<img width="1600" height="833" alt="WhatsApp Image 2026-12-01 at 09 47 36" src="https://github.com/user-attachments/assets/f715f236-9649-4fd9-a1dd-af760c16c160" />
<img width="1600" height="850" alt="WhatsApp Image 2026-12-01 at 09 47 36 (1)" src="https://github.com/user-attachments/assets/c26fc8a5-ce1a-41d1-80f4-1d99260c0ece" />
<img width="1600" height="848" alt="WhatsApp Image 2026-12-01 at 09 47 35" src="https://github.com/user-attachments/assets/aa511b04-cc92-48a4-8320-3c7a756b281c" />
<img width="1600" height="845" alt="WhatsApp Image 2026-12-01 at 09 47 35 (4)" src="https://github.com/user-attachments/assets/c806cc85-f688-449c-b4fe-77bac1b65468" />
<img width="1600" height="859" alt="WhatsApp Image 2026-12-01 at 09 47 35 (3)" src="https://github.com/user-attachments/assets/151d1425-21d6-4a1c-b240-a99b7ff177a6" />
<img width="1600" height="861" alt="WhatsApp Image 2026-12-01 at 09 47 35 (2)" src="https://github.com/user-attachments/assets/8a8f2ae2-dd4e-4ecf-9d04-6db0615c3177" />
<img width="1600" height="857" alt="WhatsApp Image 2026-12-01 at 09 47 35 (1)" src="https://github.com/user-attachments/assets/c4995a5e-d85e-4d31-a929-67907c0e8731" />
<img width="1600" height="820" alt="WhatsApp Image 2026-12-01 at 09 46 22" src="https://github.com/user-attachments/assets/cf4484f0-b6ff-49ca-b7b5-b146bac0263d" />
<img width="1600" height="860" alt="WhatsApp Image 2026-12-01 at 09 46 22 (2)" src="https://github.com/user-attachments/assets/4f3215ab-16c3-46fe-ab4c-b525118710bb" />
<img width="1600" height="833" alt="WhatsApp Image 2026-12-01 at 09 46 22 (1)" src="https://github.com/user-attachments/assets/8b20aeef-ad6f-468e-ba13-bce9e114a045" />
<img width="1600" height="861" alt="WhatsApp Image 2026-12-01 at 09 47 35 (2) - Copy" src="https://github.com/user-attachments/assets/4b545874-4f32-410a-9b8b-933769546b82" />


Output of Hostel-Management-System

Dashboard:

https://github.com/user-attachments/assets/c38eaf08-9ff8-43be-8e84-7c6510ff3df9

Add the student:

https://github.com/user-attachments/assets/4448fbd2-b6d0-489a-8844-2f6d4240db17

https://github.com/user-attachments/assets/d08a63dd-37cf-4bf9-8f53-4028e6029eff

View Student:

https://github.com/user-attachments/assets/6f7cd581-57db-474a-94d2-102d43b4fc5b

https://github.com/user-attachments/assets/728f8369-b6d5-47ff-91de-7d0809c4ac3a

Update Student Room Number:

https://github.com/user-attachments/assets/262de4ac-d8f0-46fe-ac1b-04cf6d3a655c

https://github.com/user-attachments/assets/6b57d3c1-8c9e-455d-a3af-eb220a7cffbd

Deleting the Student Record:

https://github.com/user-attachments/assets/413cf384-4821-4d05-8b82-350be499b8ea

https://github.com/user-attachments/assets/29bd19de-6979-49a8-8032-cfc1b50c2634

Hostel-Management Report:

Students with pending fees https://github.com/user-attachments/assets/d89111c9-65e7-4f59-9de4-a2c348a7f612
https://github.com/user-attachments/assets/20e740a1-7e7c-4f76-82d2-d275598f6160

2.Students in a particular room https://github.com/user-attachments/assets/f8346990-13e4-4c9a-8665-dd294a6f7ac9

https://github.com/user-attachments/assets/9723b88b-a3f2-47c8-8b76-f5303655b527

3.Students admitted in a period https://github.com/user-attachments/assets/3db826ac-0d5f-41e5-877e-13bc05ea8cdb

https://github.com/user-attachments/assets/01ae2e75-de85-4e6f-a2aa-4aaaabf26537
