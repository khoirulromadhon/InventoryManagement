using InventoryManagement.Models;
using InventoryManagement.Service.Interface;
using InventoryManagement.ViewModels;

namespace InventoryManagement.Service
{
    public class DashboardService : IDashboardService
    {
        private readonly AppDbContext _context;

        public DashboardService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<VmMutation>> MutationData()
        {
            try
            {
                var mutationData = _context.GoodMutations
                    .GroupBy(x => new
                    {
                        x.Status,
                        x.MutationDate
                    })
                    .Select(g => new VmMutation
                    {
                        TransactionDate = DateOnly.FromDateTime((DateTime)g.Key.MutationDate),
                        Status = g.Key.Status,
                        Amount = g.Sum(x => x.Amount)
                    })
                    .ToList();

                return mutationData;
            }
            catch (Exception ex)
            {
                throw new Exception($"An error occurred while retrieving mutation data: {ex.Message}");
            }
        }

        public async Task<List<VmGoodStock>> StockData()
        {
            try
            {
                var stockData = _context.Goods
                    .GroupBy(g => g.GoodName)
                    .Select(g => new VmGoodStock
                    {
                        GoodName = g.Key,
                        GoodStock = g.Sum(x => x.GoodStock)
                    })
                    .ToList();

                return stockData;
            }
            catch (Exception ex)
            {
                throw new Exception($"An error occurred while retrieving stock data: {ex.Message}");
            }
        }
    }
}
