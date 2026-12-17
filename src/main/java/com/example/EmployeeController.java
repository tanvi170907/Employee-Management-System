
package com.example.employeemanagement;

import org.springframework.web.bind.annotation.*;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

    private final List<Employee> employees = new ArrayList<>();
    private int nextId = 1;

    // Display all employees
    @GetMapping
    public List<Employee> getEmployees() {
        return employees;
    }

    // Add a new employee
    @PostMapping
    public Employee addEmployee(@RequestBody Employee employee) {
        employee.setId(nextId++);
        employees.add(employee);
        return employee;
    }

    // Update employee details
    @PutMapping("/{id}")
    public Employee updateEmployee(
            @PathVariable int id,
            @RequestBody Employee updatedEmployee) {

        for (Employee employee : employees) {
            if (employee.getId() == id) {
                employee.setName(updatedEmployee.getName());
                employee.setEmail(updatedEmployee.getEmail());
                employee.setDepartment(updatedEmployee.getDepartment());
                employee.setSalary(updatedEmployee.getSalary());

                return employee;
            }
        }

        throw new RuntimeException("Employee not found");
    }

    // Delete an employee
    @DeleteMapping("/{id}")
    public String deleteEmployee(@PathVariable int id) {

        boolean removed = employees.removeIf(
                employee -> employee.getId() == id
        );

        if (removed) {
            return "Employee deleted successfully";
        }

        return "Employee not found";
    }
}
