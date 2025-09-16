using InterviewTest.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace InterviewTest.Domain.Interfaces
{
    public  interface IUnitOfWork : IDisposable
    {
        IRepository<TaskTest> TaskTests { get; }
        Task<int> SaveChangesAsync();
        Task<int> CompleteAsync();


    }
}
