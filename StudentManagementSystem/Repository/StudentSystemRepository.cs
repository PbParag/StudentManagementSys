using Microsoft.EntityFrameworkCore;
using StudentManagementSystem.Data;
using StudentManagementSystem.Domain;


namespace StudentManagementSystem.Repository
{
    public class StudentSystemRepository : IStudentSystemRepository
    {
        private readonly StudentDbContext _studentDbContext;

        public StudentSystemRepository (StudentDbContext context)
        {
            _studentDbContext = context;
        }
        public async Task<List<StutdentSystem>> GetAll()
        {
            return await _studentDbContext.Students.ToListAsync();
        }
        public async Task<StutdentSystem> GetById(int id)
        {
            return await _studentDbContext.Students.FirstAsync(x => x.Id == id);            
        }

        public async Task<StutdentSystem?> SelectOne(int id) =>
           await _studentDbContext.Students.Where(st => st.Id == id).FirstOrDefaultAsync();

        public async Task Insert(StutdentSystem studentmodel)
        {
            try
            {
                await _studentDbContext.Students.AddAsync(studentmodel);
                await _studentDbContext.SaveChangesAsync();
            }
            catch (Exception)
            {

                throw;
            }
        }
        public async Task Update(StutdentSystem studentmodel)
        {
            try
            {
                  _studentDbContext.Students.Update(studentmodel);
                 await _studentDbContext.SaveChangesAsync();
            }
            catch (Exception)
            {
                throw;
            }

        }
        public async Task Delete(int id)
        {
            var std = await _studentDbContext.Students.FindAsync(id);
            if (std != null)
            {
                _studentDbContext.Students.Remove(std);
                await _studentDbContext.SaveChangesAsync();
            }
        }


    }
}
