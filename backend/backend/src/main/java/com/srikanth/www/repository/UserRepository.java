package com.srikanth.www.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.srikanth.www.model.User;

@Repository
public interface UserRepository extends JpaRepository<User, Long>
{
	User findByUsername(String username);
}
