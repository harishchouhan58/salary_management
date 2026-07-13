# Employee Salary Management System

A full-stack Employee Salary Management System built with **Next.js, Express.js, Prisma ORM, SQLite, and TypeScript**. The application allows HR teams to manage employees, salaries, and view organization-wide analytics through an intuitive dashboard.

---

## 🚀 Features

### Dashboard
- Employee statistics
- Total payroll
- Average salary
- Total countries
- Department payroll chart

### Employee Management
- View all employees
- Search employees
- Filter by department
- Filter by country
- Filter by status
- Pagination
- View employee details
- Create employee
- Update employee
- Delete employee

### Analytics
- Salary statistics
- Highest salary
- Lowest salary
- Employees by department
- Employees by country
- Top 10 highest paid employees

---

## 🛠 Tech Stack

### Frontend
- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- shadcn/ui
- Recharts

### Backend
- Node.js
- Express.js
- Prisma ORM
- SQLite
- Zod

---

## 📂 Project Structure

```
employee-salary-management/
│
├── employee-salary-frontend/
│   ├── app/
│   ├── components/
│   ├── services/
│   ├── types/
│   └── lib/
│
├── employee-salary-backend/
│   ├── controllers/
│   ├── services/
│   ├── repositories/
│   ├── routes/
│   ├── validators/
│   ├── prisma/
│   └── config/
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/your-username/employee-salary-management.git

cd employee-salary-management
```

---

### Backend

```bash
cd employee-salary-backend

npm install
```

Create `.env`

```env
DATABASE_URL="file:./dev.db"
PORT=5000
```

Run database migrations

```bash
npx prisma migrate dev
```

Generate Prisma Client

```bash
npx prisma generate
npm run seed
```

Start Backend

```bash
npm run dev
```

---

### Frontend

```bash
cd employee-salary-frontend

npm install
```

Create `.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Run frontend

```bash
npm run dev
```

---

## 📡 API Endpoints

### Dashboard

```
GET /api/dashboard
```

### Analytics

```
GET /api/analytics
```

### Employees

```
GET    /api/employees
GET    /api/employees/:id
POST   /api/employees
PUT    /api/employees/:id
DELETE /api/employees/:id
```

---

## 🔮 Future Improvements

- Authentication & Authorization
- Role-based Access Control
- Salary History Timeline
- Export Employees to Excel/PDF
- Dark Mode
- Advanced Analytics
- Notifications

---

## 👨‍💻 Author

**Harish Chouhan**

- GitHub: https://github.com/harishchouhan58/salary_management
- LinkedIn: https://www.linkedin.com/in/harish-chouhan-939645b4/