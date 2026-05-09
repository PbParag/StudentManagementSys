using StudentManagementSystem.Domain;

namespace StudentManagementSystem.Repository
{
    public interface IStudentSystemRepository
    {
        Task<List<StutdentSystem>> GetAll();        

        Task<StutdentSystem> GetById(int id);

        Task<StutdentSystem> SelectOne(int id);

        Task Insert(StutdentSystem studentmodel);

        Task Update(StutdentSystem studentmodel);

        Task Delete(int id);
    }
}
