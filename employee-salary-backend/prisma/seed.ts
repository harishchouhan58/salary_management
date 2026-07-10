import { PrismaClient, EmployeeStatus } from "@prisma/client";
import { faker } from "@faker-js/faker";

const prisma = new PrismaClient();

const departments = [
  "Engineering",
  "HR",
  "Finance",
  "Marketing",
  "Sales",
];

const countries = [
  "India",
  "USA",
  "UK",
  "Germany",
  "Canada",
];

const designations = [
  "Software Engineer",
  "Senior Software Engineer",
  "Team Lead",
  "HR Manager",
  "Sales Executive",
  "Marketing Manager",
];

const TOTAL_EMPLOYEES = 10000;
const BATCH_SIZE = 250;

async function main() {
  console.log("🌱 Starting Seed...");

  for (let batch = 0; batch < TOTAL_EMPLOYEES; batch += BATCH_SIZE) {
    const operations = [];

    for (
      let i = batch + 1;
      i <= Math.min(batch + BATCH_SIZE, TOTAL_EMPLOYEES);
      i++
    ) {
      operations.push(
        prisma.employee.create({
          data: {
            employeeCode: `EMP${String(i).padStart(6, "0")}`,

            firstName: faker.person.firstName(),

            lastName: faker.person.lastName(),

            email: `employee${i}@acme.com`,

            department:
              departments[Math.floor(Math.random() * departments.length)],

            designation:
              designations[Math.floor(Math.random() * designations.length)],

            country:
              countries[Math.floor(Math.random() * countries.length)],

            status:
              Math.random() > 0.1
                ? EmployeeStatus.ACTIVE
                : EmployeeStatus.INACTIVE,

            salaries: {
              create: {
                baseSalary: faker.number.int({
                  min: 30000,
                  max: 250000,
                }),

                bonus: faker.number.int({
                  min: 0,
                  max: 20000,
                }),

                allowance: faker.number.int({
                  min: 0,
                  max: 10000,
                }),

                deduction: faker.number.int({
                  min: 0,
                  max: 3000,
                }),

                currency: "INR",

                effectiveFrom: new Date(),
              },
            },
          },
        })
      );
    }

    await prisma.$transaction(operations);

    console.log(
      `✅ Inserted ${Math.min(
        batch + BATCH_SIZE,
        TOTAL_EMPLOYEES
      )} employees`
    );
  }

  console.log("🎉 Seed Completed");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });