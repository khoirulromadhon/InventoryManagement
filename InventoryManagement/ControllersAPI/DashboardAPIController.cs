using InventoryManagement.Service.Interface;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace InventoryManagement.ControllersAPI
{
    [Route("api/[controller]")]
    [ApiController]
    public class DashboardAPIController : ControllerBase
    {
        private readonly IDashboardService _dashboardService;
        public DashboardAPIController(IDashboardService dashboardService)
        {
            _dashboardService = dashboardService;
        }
        [HttpGet("StockData")]
        public async Task<IActionResult> StockData()
        {
            var stockData = await _dashboardService.StockData();
            return Ok(stockData);
        }
        [HttpGet("MutationData")]
        public async Task<IActionResult> MutationData()
        {
            var mutationData = await _dashboardService.MutationData();
            return Ok(mutationData);
        }
    }
}
