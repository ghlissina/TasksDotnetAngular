using InterviewTest.Domain.Entities;
using InterviewTest.Domain.Interfaces;
using InterviewTest.Infrastructure.DataDB;

namespace InterviewTest.Infrastructure.Repositories
{
    public class UnitOfWork : IUnitOfWork
    {
        private readonly DbTestContext _context;
        private IRepository<TaskTest>? _taskTests;

        public UnitOfWork(DbTestContext context)
        {
            _context = context;
        }

        public IRepository<TaskTest> TaskTests
            => _taskTests ??= new Repository<TaskTest>(_context);

        public async Task<int> CompleteAsync() => await _context.SaveChangesAsync();

        public async Task<int> SaveChangesAsync() => await _context.SaveChangesAsync();

        public void Dispose() => _context.Dispose();
    }
}
