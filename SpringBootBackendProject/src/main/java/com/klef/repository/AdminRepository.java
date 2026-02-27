package com.klef.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.klef.model.Admin;

@Repository
public interface AdminRepository extends JpaRepository<Admin, String>
{
	//our own creating methods, in student repo we are using all inbuild methods
	public Admin findByUsernameAndPassword(String uname, String pwd);
}
