using Microsoft.AspNetCore.Mvc;
using StudentManagementSystem.Domain;
using StudentManagementSystem.Repository;

namespace StudentManagementSystem.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class StudentSystemController : ControllerBase
    {
        private readonly IStudentSystemRepository _repository;

        public StudentSystemController(IStudentSystemRepository repository)
        {
            _repository = repository;
        }
        [HttpGet]
        public async Task<IActionResult> Get()
        {
            var student = await _repository.GetAll();
            return Ok(student);

        }

        [HttpPost]
        public async Task<IActionResult> Post([FromBody] StutdentSystem studentmodel)
        {
            if (studentmodel == null) return BadRequest();
            studentmodel.Id = null;
            await _repository.Insert(studentmodel);

            return Ok("Student Added Successfully");
        }
        [HttpPut("{id}")]
        public async Task<IActionResult> Put(int id, [FromBody] StutdentSystem studentmodel)
        {
            var existing = await _repository.SelectOne(id);

            if (existing == null)
                return NotFound();

            existing.Name = studentmodel.Name;
            existing.Email = studentmodel.Email;
            existing.Age = studentmodel.Age;
            existing.Course = studentmodel.Course;
            existing.CreatedDate = studentmodel.CreatedDate;

            await _repository.Update(existing);
            return Ok("Student Updated Successfully");
        }

        [HttpDelete("{id}")]    
        public async Task<IActionResult> Delete(int id)
        {
            var stud = await _repository.GetById(id);

            if (stud == null)
                return NotFound();

            await _repository.Delete(id);

            return Ok("Student Deleted Successfully");
        }


    }
}
