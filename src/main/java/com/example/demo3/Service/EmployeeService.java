
package com.example.demo3.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.demo3.DAO.EmployeeDAO;
import com.example.demo3.Model.Employee;

@Service
public class EmployeeService {

    private final EmployeeDAO dao;

    public EmployeeService(EmployeeDAO dao) {
        this.dao = dao;
    }

    
    public Employee addEmployee(Employee employee) {
        return dao.addEmployee(employee);
    }

    
    public List<Employee> getAllEmployees() {
        return dao.getAllEmployees();
    }

    
    public Optional<Employee> getEmployeeById(Long id) {
        return dao.getEmployeeById(id);
    }

    public Employee updateEmployee(Long id, Employee employee) {
        return dao.updateEmployee(id, employee);
    }

    
    public String deleteEmployee(Long id) {
        return dao.deleteEmployee(id);
    }
}
