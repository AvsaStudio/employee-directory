import express from "express";

const app = express();

export default app;

import employees from "#db/employees";

// GET / sends the string "Hello employees".
app.get("/", (req, res) => {
  res.send("Hello employees!");
});

//GET /employees sends the array of employees.
app.get("/employees", (req, res) => {
  res.send(employees);
});

// GET /employees/random sends a random employee from the array.
app.get("/employees/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  res.send(employees[randomIndex]);
});

// GET /employees/:id sends the employee with the given id.
// GET /employees/:id sends 404 with a message if there is no employee with that id.
app.get("/employees/:id", (req, res) => {
  const { id } = req.params;

  const employee = employees.find((e) => e.id === +id);

  if (!employee) {
    return res.status(404).send(`Employee not found`);
  }

  res.send(employee);
});
