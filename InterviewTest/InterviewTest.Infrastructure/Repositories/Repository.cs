using InterviewTest.Domain.Interfaces;
using InterviewTest.Infrastructure.DataDB;
using Microsoft.EntityFrameworkCore;

namespace InterviewTest.Infrastructure.Repositories
{
    public class Repository<T> : IRepository<T> where T : class
    {
        private readonly DbTestContext _context;
        private readonly DbSet<T> _dbset;

        public Repository(DbTestContext context)
        {
            _context = context;
            _dbset = _context.Set<T>();
        }

        public async Task AddAsync(T entity) => await _dbset.AddAsync(entity);

        public Task DeleteAsync(T entity)
        {
            _dbset.Remove(entity);
            return Task.CompletedTask;
        }

        public async Task<IEnumerable<T>> GetAllAsync() => await _dbset.ToListAsync();

        public async Task<T?> GetByIdAsync(int id) => await _dbset.FindAsync(id);

        public IQueryable<T> Query() => _dbset.AsQueryable();

        public Task<T> UpdateAsync(T entity)
        {
            _dbset.Update(entity);
            return Task.FromResult(entity);
        }
    }
}
