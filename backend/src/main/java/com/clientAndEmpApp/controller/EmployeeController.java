package com.clientAndEmpApp.controller;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.clientAndEmpApp.model.Employee;
import com.clientAndEmpApp.model.Project;
import com.clientAndEmpApp.repository.EmployeeRepository;
import com.clientAndEmpApp.repository.ProjectRepository;

import java.util.List;

@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private ProjectRepository projectRepository;

    // Add new employee
    @PostMapping
    public Employee addEmployee(@RequestBody Employee employee) {
        return employeeRepository.save(employee);
    }

    // Get all employees
    @GetMapping
    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    // Get employee by ID
    @GetMapping("/{id}")
    public ResponseEntity<Employee> getEmployeeById(@PathVariable Long id) {
        return employeeRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Update employee
    @PutMapping("/{id}")
    public ResponseEntity<Employee> updateEmployee(@PathVariable Long id, @RequestBody Employee employee) {
        return employeeRepository.findById(id).map(existing -> {
            existing.setName(employee.getName());
            existing.setEmail(employee.getEmail());
            existing.setPhone(employee.getPhone());
            existing.setDesignation(employee.getDesignation());
            existing.setSalary(employee.getSalary());
            existing.setJoiningDate(employee.getJoiningDate());
            existing.setSkills(employee.getSkills());
            existing.setAttendanceDays(employee.getAttendanceDays());
            existing.setCompletedTasks(employee.getCompletedTasks());
            return ResponseEntity.ok(employeeRepository.save(existing));
        }).orElse(ResponseEntity.notFound().build());
    }

    // Delete employee
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEmployee(@PathVariable Long id) {
        if (!employeeRepository.existsById(id)) return ResponseEntity.notFound().build();
        employeeRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }

    // Assign employee to project
    @PostMapping("/{empId}/assign/{projectId}")
    public ResponseEntity<String> assignEmployeeToProject(@PathVariable Long empId, @PathVariable Long projectId) {
        Employee employee = employeeRepository.findById(empId).orElse(null);
        Project project = projectRepository.findById(projectId).orElse(null);
        if (employee == null || project == null) return ResponseEntity.badRequest().body("Employee or Project not found");

        project.getEmployeesAssigned().add(employee);
        projectRepository.save(project);
        return ResponseEntity.ok("Employee assigned to project successfully");
    }

    // Optional: Update attendance
    @PostMapping("/{id}/attendance")
    public ResponseEntity<Employee> updateAttendance(@PathVariable Long id, @RequestParam int days) {
        return employeeRepository.findById(id).map(emp -> {
            emp.setAttendanceDays(days);
            return ResponseEntity.ok(employeeRepository.save(emp));
        }).orElse(ResponseEntity.notFound().build());
    }

    // Optional: Update performance
    @PostMapping("/{id}/performance")
    public ResponseEntity<Employee> updatePerformance(@PathVariable Long id, @RequestParam int tasksCompleted) {
        return employeeRepository.findById(id).map(emp -> {
            emp.setCompletedTasks(tasksCompleted);
            return ResponseEntity.ok(employeeRepository.save(emp));
        }).orElse(ResponseEntity.notFound().build());
    }
}
