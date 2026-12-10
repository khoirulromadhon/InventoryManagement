namespace InventoryManagement.ViewModels
{
    public class VmMutation
    {
        public DateOnly TransactionDate { get; set; }

        public string Status { get; set; }

        public int Amount { get; set; }
    }
}
