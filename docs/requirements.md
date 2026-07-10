# Requirements Document

## Project Goal

The goal of this project is to build a web-based Employee Salary Management System for HR managers.

Currently, employee salary information is managed using Excel sheets, which becomes difficult for an organization with around 10,000 employees. This application makes employee and salary management easier by providing a simple dashboard and employee management interface.

---

## Target User

HR Manager

The HR manager should be able to:

- View employee information
- Manage employee records
- Manage salary information
- View salary analytics
- Search and filter employees quickly

---

## Features Included

### Dashboard

- Total employees
- Total payroll
- Average salary
- Total countries
- Payroll by department chart

### Employee Management

- View employees
- Search employees
- Filter by department
- Filter by country
- Filter by status
- Pagination
- View employee details
- Add employee
- Edit employee
- Delete employee

### Analytics

- Average salary
- Highest salary
- Lowest salary
- Employees by department
- Employees by country
- Top 10 highest paid employees

---

## Features Not Included

The following features are intentionally not implemented because they are outside the scope of this assignment:

- User authentication
- Role-based access control
- Email notifications
- Salary history tracking
- Export to Excel or PDF
- Audit logs
- Multi-language support

These features can be added in future versions.

---

## Technical Decisions

Frontend

- Next.js
- TypeScript
- Tailwind CSS
- shadcn/ui
- Recharts

Backend

- Express.js
- Prisma ORM
- SQLite
- TypeScript

---

## Assumptions

- Every employee has one current salary record.
- Employee Code is unique.
- HR managers have permission to manage employee records.
- Salary values are stored in INR.