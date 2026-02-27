package com.klef.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.klef.service.StudentService;

@RestController
@RequestMapping("studentapi")
public class StudentController
{
	@Autowired
	private StudentService service;
	
	@GetMapping("/")
	public String studenthome()
	{
		return "student controller home page";
	}
	
	
}
