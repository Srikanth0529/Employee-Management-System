package com.srikanth.www.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.srikanth.www.model.Department;

@Repository
public interface DepartmentRepository extends JpaRepository<Department,Long>
{

}
