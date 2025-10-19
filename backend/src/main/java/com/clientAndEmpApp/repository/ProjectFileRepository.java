package com.clientAndEmpApp.repository;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.clientAndEmpApp.model.Project;
import com.clientAndEmpApp.model.ProjectFile;

@Repository
public interface ProjectFileRepository extends JpaRepository<ProjectFile, Long> {

	void save(Project project);
}
