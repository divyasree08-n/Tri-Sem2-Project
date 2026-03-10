# SWITCH - Smart Wattage Utility Tracking Integration Control Headquarters

A Smart Home Automation System developed using **HTML, CSS, JavaScript, and Java Spring Boot**.  
The system allows users to monitor, control, and automate smart home devices through a centralized web dashboard.

This project was developed as part of **Project Based Learning (FWD + DSA)** at **KLH Bachupally**.

---

## Project Overview

SWITCH is a web-based smart home automation platform designed to improve convenience, automation, and energy management in homes. The system enables users to:

- Monitor smart devices
- Control appliances remotely
- Create ambiance modes
- Track energy usage
- Configure security settings
- Automate device schedules

The project integrates **Frontend Web Development (FWD)** concepts with **Data Structures and Algorithms (DSA)** to create an efficient and scalable automation system.

---

## Features

- Smart Home Dashboard
- Device Management System
- Ambience Mode Automation
- Energy Monitoring
- Security Control Panel
- System Settings Management
- Device Filtering and Sorting
- Automation Scheduling

---

## Technologies Used

### Frontend
- HTML
- CSS
- JavaScript
- Responsive UI Design

### Backend
- Java
- Spring Boot
- REST APIs

### Data Structures Used
- Linked Lists (Device Storage)
- Heap Sort (Device Sorting)
- Queues (Task Processing)

---

## Project Structure
dsa-backend
│
└── pom.xml
├── src/main/java/com/dsa/Dsa_backend
│ ├── controller
│ │ └── DsaController.java
│ │
│ ├── model
│ │ └── Device.java
│ │
│ ├── service
│ │ └── SmartHomeService.java
│ │
│ └── DsaBackendApplication.java
│
├── resources
│ ├── static
│ ├── templates
│ └── application.properties

├── html
│ ├── home.html
│ ├── devices.html
│ ├── ambience.html
│ ├── energy.html
│ ├── security.html
│ ├── settings.html
│ └── login.html

├── java script
│ ├── home.js
│ ├── devices.js
│ ├── ambience.js
│ ├── energy.js
│ ├── security.js
│ ├── settings.js
│ └── common.js


---

## System Architecture
User Interface
(HTML, CSS, JavaScript)
│
▼
REST API Communication
│
▼
Spring Boot Backend
Controller → Service → Model
│
▼
Data Structures
Linked List + Heap Sort
│
▼
Smart Home Modules
Devices | Ambience | Energy | Security



---

## Modules

### Dashboard
Displays device status and system overview.

### Devices
Allows users to:
- Add devices
- View device list
- Filter by room or status

### Ambience
Users can create automation modes for multiple devices.

### Energy
Tracks power consumption of devices.

### Security
Monitors home security and alerts.

### Settings
Configure user preferences and system parameters.

---

## Course Outcomes Implemented

### CO1
Analyze algorithm efficiency using asymptotic notation and implement searching & sorting algorithms.

### CO2
Design and implement Abstract Data Types using arrays and linked lists.

### CO3
Apply stacks, queues, heaps, and priority queues to real-world scenarios.

### CO4
Implement hash-based data structures and use Java collections for scalable solutions.

---

## Installation & Running the Project

### Clone the Repository

```bash
git clone https://github.com/yourusername/smart-home-automation.git

Developer

Name: N. Divya Sree
Roll No: 2520090031
Institution: KLH Bachupally

Future Enhancements

IoT device integration

Real-time sensor data monitoring

Mobile application integration

AI-based energy optimization

Voice assistant support