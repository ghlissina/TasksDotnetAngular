using InterviewTest.Application.DTOs;
using InterviewTest.Application.Services;
using Microsoft.AspNetCore.Mvc;

namespace InterviewTest.Api.Controllers
{

    [ApiController]
    [Route("api/[controller]")]
    public class TasksTestController : ControllerBase
    {
        private readonly TasktestService tasktestService;


        public TasksTestController(TasktestService tasktestService)
        {

            this.tasktestService = tasktestService;
        }

        // api add task
        [HttpPost("addT")]
       public async Task<ActionResult<TaskDto>> CreateTask([FromBody] TaskDto taskDto)
        {
            if (taskDto == null)
            {
                return BadRequest("Task data is null.");
            }
            var createdTask = await tasktestService.AddTaskTestAsync(taskDto);
            return CreatedAtAction(nameof(GetAllTasks), new { id = createdTask.Id }, createdTask);
        }
        // api get all tasks
        [HttpGet("getAllT")]
        public async Task<ActionResult<IEnumerable<TaskDto>>> GetAllTasks()
        {
            var tasks = await tasktestService.GetAllTaskTestsAsync();
            return Ok(tasks);
        }

        // api get by id
        [HttpGet("getT/{id}")]
        public async Task<ActionResult<TaskDto>> GetTaskById(int id)
        {
            var task = await tasktestService.GetByIdAsync(id);
            if (task == null)
                return NotFound($"Task with id {id} not found.");

            return Ok(task);
        }

        // Update task
        [HttpPut("updateT/{id}")]
        public async Task<ActionResult<TaskDto>> UpdateTask(int id, [FromBody] TaskDto taskDto)
        {
            if (id != taskDto.Id)
                return BadRequest("Id mismatch.");

            var updatedTask = await tasktestService.UpdateTaskAsync(taskDto);
            if (updatedTask == null)
                return NotFound($"Task with id {id} not found.");

            return Ok(updatedTask);
        }

        //Soft delete task
        [HttpDelete("deleteT/{id}")]
        public async Task<IActionResult> DeleteTask(int id)
        {
            var deleted = await tasktestService.DeleteTaskAsync(id);
            if (!deleted)
                return NotFound($"Task with id {id} not found or already deleted.");

            return NoContent();
        }
    }


}

