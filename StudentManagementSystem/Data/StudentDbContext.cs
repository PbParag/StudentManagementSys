using Microsoft.EntityFrameworkCore;
using StudentManagementSystem.Domain;
using System;

namespace StudentManagementSystem.Data
{
    public class StudentDbContext :  DbContext
    {
        //public StudentDbContext(DbContextOptions<StudentDbContext> options) : base(options) { }
        
        DbSet<StutdentSystem> stutdentSystems { get; set; }



        public StudentDbContext(DbContextOptions<StudentDbContext> options): base(options){}

        public DbSet<StutdentSystem> Students { get; set; }

    }
}
