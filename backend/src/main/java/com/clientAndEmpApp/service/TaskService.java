package com.clientAndEmpApp.service;


import org.springframework.stereotype.Service;

import com.clientAndEmpApp.model.Task;
import com.clientAndEmpApp.repository.TaskRepository;

import java.util.List;
import java.util.Optional;

@Service
public class TaskService {
    private final TaskRepository taskRepository;

    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    public Task createTask(Task task) {
        return taskRepository.save(task);
    }

    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    public Optional<Task> getTaskById(Long id) {
        return taskRepository.findById(id);
    }

    public Task updateTask(Long id, Task taskDetails) {
        Task task = taskRepository.findById(id).orElseThrow();
        task.setTitle(taskDetails.getTitle());
        task.setDescription(taskDetails.getDescription());
        task.setStatus(taskDetails.getStatus());
        task.setDeadline(taskDetails.getDeadline());
        task.setAssignedEmployeeIds(taskDetails.getAssignedEmployeeIds());
        task.setAttachments(taskDetails.getAttachments());
        task.setProjectId(taskDetails.getProjectId());
        return taskRepository.save(task);
    }

    public void deleteTask(Long id) {
        Task task = taskRepository.findById(id).orElseThrow();
        task.setDeleted(true);
        taskRepository.save(task);
    }

    public List<Task> getOverdueTasks() {
        return taskRepository.findByStatusNotAndDeadlineLessThan("Completed", new java.util.Date());
    }
}
