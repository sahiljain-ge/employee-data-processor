const employees =  [
  "Amit,28,Engineering,75000",
  "Priya,32,Marketing,68000",
  "Rohan,24,Engineering,50000",
  "Neha,29,HR,45000",
  "Karan,35,Marketing,82000"
];

const parseEmployees = (employees) => {
  if (Array.isArray(employees)) {
    return employees.map(employee => {
    const [name, age, department, salary] = employee.split(',');
    return {
      name, 
      age: Number(age),
      department,
      salary: Number(salary)
    }
  });
  } else {
    console.log('Provide valid array');
  }
}

// console.log(parseEmployees(employees));

const getEmployeesByDept = (employees, department) => {
  if (Array.isArray) {
    const filteredEmployees = employees.filter((employee) => {
    return employee.department === department;
  });
  // console.log(filteredEmployees);
  return filteredEmployees;
  } else {
    console.log('Provide valid array');
  }
}

// getEmployeesByDept(parseEmployees(employees), 'Engineering');

const getAverageSakary = (employees) => {
  let total = 0;
  if (Array.isArray(employees)) {
    for (let i = 0; i < employees.length; i++) {
      if (typeof employees[i].salary != 'number') {
        total += Number(employees[i].salary);
      } else {
        total += employees[i].salary;
      }
    }
    return total / employees.length;
  } else {
    console.log('Provide valid array');
  }
}

// console.log(getAverageSakary(parseEmployees(employees)))

const getHighEarners = (minSalary, employees) => {
  if (Array.isArray(employees)) { 
    return employees.filter((employee) => employee.salary > minSalary);
  } else {
    console.log('Provide valid array');
  }
};

console.log(getHighEarners('50000', parseEmployees(employees)));