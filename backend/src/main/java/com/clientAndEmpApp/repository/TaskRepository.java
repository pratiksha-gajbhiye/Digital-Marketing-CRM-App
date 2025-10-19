package com.clientAndEmpApp.repository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.clientAndEmpApp.model.Task;

import java.util.Date;
import java.util.List;

public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByStatusNotAndDeadlineLessThan(String status, Date date);
    List<Task> findByDeletedFalse();


}
