const orders = [
  { id: 1, user: "A", amount: 250, status: "completed" },
  { id: 2, user: "B", amount: 100, status: "pending" },
  { id: 3, user: "A", amount: 300, status: "completed" },
  { id: 4, user: "C", amount: 150, status: "completed" },
  { id: 5, user: "B", amount: 200, status: "completed" }
];
function getCompletedRevenueReport(orders) {
    const completed = orders.filter(order => order.status === "completed");

    return completed.reduce((acc, order) => {

        acc.totalRevenue += order.amount;
        acc.completedOrders += 1;

        if (!acc.revenueByUser[order.user]) {
            acc.revenueByUser[order.user] = 0;
        }

        acc.revenueByUser[order.user] += order.amount;

        return acc;

    }, {
        totalRevenue: 0,
        completedOrders: 0,
        revenueByUser: {}
    });
}
