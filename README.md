# App name: CarGo – A Simple Car Rental Web App

## Objective:
To build a responsive and interactive car rental application where users can browse available cars, filter by category, book rentals, and manage their bookings — using ReactJS for UI and Redux Toolkit for state management.

## Core Technologies:
ReactJS (functional components, hooks) 
React Router 
Redux Toolkit
Use mock data for mock api for data from server
TailwindCSS for responsiveness

## Key Features:

1. **Car Listing Page**
Display a list of cars with image, name, price per day, model, and availability. 
Users can filter cars based on: 
Category (SUV, Sedan, Hatchback)
Price range
Availability

2. **Car Details Page**
On clicking a car, show a detailed view: 
Full description
Specifications (e.g., seats, transmission, fuel type)
Book Now button (if available)

3. **Booking Flow**
Users can select pickup and return dates. 
Show calculated rental cost based on number of days. 
Save booking to Redux state. 
Show booking confirmation with reference number. 

4. **Registration Page**
Form with fields: Name, Email, Password, Confirm Password 
Form validation (basic: required fields, email format, password match) 

5. **Login Page**
Email and Password input 
Auth logic: validate against stored users 
On success, redirect to home/dashboard 
Store auth token or flag in localStorage for session persistence

6. **User Dashboard**
View current and past bookings 
Option to cancel a booking
Display user information from registration
Option to edit user information



