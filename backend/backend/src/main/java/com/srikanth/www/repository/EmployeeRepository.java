package com.srikanth.www.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.srikanth.www.model.Employee;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee,Long>
{
	
}
