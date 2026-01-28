const employees =  [
  "Amit,28,Engineering,75000",
  "Priya,32,Marketing,68000",
  "Rohan,24,Engineering,50000",
  "Neha,29,HR,45000",
  "Karan,35,Marketing,82000"
];

const parseEmployees = (employees) => {
  return employees.map(employee => {
    const [name, age, department, salary] = employee.split(',');
    return {
      name, 
      age: Number(age),
      department,
      salary: Number(salary)
    }
  });
}

console.log(parseEmployees(employees));

const getEmployeesByDept = (employees, department) => {
  const filteredEmployees = employees.filter((employee) => {
    return employee.department === department;
  });
  // console.log(filteredEmployees);
  return filteredEmployees;
}

// getEmployeesByDept(parseEmployees(employees), 'Engineering');

const getAverageSakary = (employees) => {
  let total = 0;
  for (let i = 0; i < employees.length; i++) {
    total = total + Number(employees[i].salary);
  }
  return total / employees.length;
}

// console.log(getAverageSakary(parseEmployees(employees)))

const getHighEarners = (minSalary, employees) => {
  return employees.filter((employee) => employee.salary > minSalary);
};

// console.log(getHighEarners(50000, parseEmployees(employees)));