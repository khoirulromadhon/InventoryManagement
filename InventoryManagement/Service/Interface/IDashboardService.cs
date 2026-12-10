using InventoryManagement.ViewModels;

namespace InventoryManagement.Service.Interface
{
    public interface IDashboardService
    {
        Task<List<VmGoodStock>> StockData();
        Task<List<VmMutation>> MutationData();
    }
}
