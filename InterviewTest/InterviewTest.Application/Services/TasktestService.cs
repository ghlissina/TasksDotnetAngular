using InterviewTest.Application.DTOs;
using InterviewTest.Domain.Entities;
using InterviewTest.Domain.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace InterviewTest.Application.Services
{
    public class TasktestService
    {
        private readonly IUnitOfWork _unitOfWork;

        public TasktestService(IUnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }

        // Create Task
        public async Task<TaskDto> AddTaskTestAsync(TaskDto taskDto)
        {
            var taskTest = new TaskTest
            {
                Title = taskDto.Title,
                Description = taskDto.Description,
                DueDate = taskDto.DueDate,
                Priority = taskDto.Priority,
                Status = taskDto.Status
            };

            await _unitOfWork.TaskTests.AddAsync(taskTest);
            await _unitOfWork.CompleteAsync();

            taskDto.Id = taskTest.Id;
            return taskDto;
        }

        // api Get All 
        public async Task<IEnumerable<TaskDto>> GetAllTaskTestsAsync(
            int pageNumber = 1, int pageSize = 10,
            string? status = null, string? searchTitle = null)
        {
            var query = _unitOfWork.TaskTests.Query()
                .Where(t => !t.IsDeleted);

            if (!string.IsNullOrWhiteSpace(status))
                query = query.Where(t => t.Status == status);

            if (!string.IsNullOrWhiteSpace(searchTitle))
                query = query.Where(t => t.Title.Contains(searchTitle));

            var taskTests = await query
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();

            return taskTests.Select(t => new TaskDto
            {
                Id = t.Id,
                Title = t.Title,
                Description = t.Description,
                DueDate = t.DueDate,
                Priority = t.Priority,
                Status = t.Status
            });
        }

        // api Get By Id
        public async Task<TaskDto?> GetByIdAsync(int id)
        {
            var t = await _unitOfWork.TaskTests.GetByIdAsync(id);
            if (t == null || t.IsDeleted) return null;

            return new TaskDto
            {
                Id = t.Id,
                Title = t.Title,
                Description = t.Description,
                DueDate = t.DueDate,
                Priority = t.Priority,
                Status = t.Status
            };
        }

        // api Update Task
        public async Task<TaskDto?> UpdateTaskAsync(TaskDto taskDto)
        {
            var task = await _unitOfWork.TaskTests.GetByIdAsync(taskDto.Id);
            if (task == null || task.IsDeleted) return null;

            task.Title = taskDto.Title;
            task.Description = taskDto.Description;
            task.DueDate = taskDto.DueDate;
            task.Priority = taskDto.Priority;
            task.Status = taskDto.Status;

            await _unitOfWork.TaskTests.UpdateAsync(task);
            await _unitOfWork.CompleteAsync();

            return taskDto;
        }

        //  Delete
        public async Task<bool> DeleteTaskAsync(int id)
        {
            var task = await _unitOfWork.TaskTests.GetByIdAsync(id);
            if (task == null || task.IsDeleted) return false;

            task.IsDeleted = true;
            await _unitOfWork.TaskTests.UpdateAsync(task);
            await _unitOfWork.CompleteAsync();

            return true;
        }
    }
}
