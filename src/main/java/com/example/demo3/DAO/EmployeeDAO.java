
package com.example.demo3.DAO;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Component;

import com.example.demo3.Model.Employee;
import com.example.demo3.Repository.EmployeeRepository;

@Component
public class EmployeeDAO {

    private final EmployeeRepository repository;

    public EmployeeDAO(EmployeeRepository repository) {
        this.repository = repository;
    }

    
    public Employee addEmployee(Employee employee) {
        return repository.save(employee);
    }

    
    public List<Employee> getAllEmployees() {
        return repository.findAll();
    }

   
    public Optional<Employee> getEmployeeById(Long id) {
        return repository.findById(id);
    }

    
    public Employee updateEmployee(Long id, Employee employee) {

        Optional<Employee> existingEmployee = repository.findById(id);

        if (existingEmployee.isPresent()) {
            employee.setId(id);
            return repository.save(employee);
        }

        return null;
    }

    
    public String deleteEmployee(Long id) {

        if (repository.existsById(id)) {
            repository.deleteById(id);
            return "Employee deleted successfully";
        }

        return "Employee not found";
    }
}
