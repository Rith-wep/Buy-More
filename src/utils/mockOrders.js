export const mockOrders = [
  {
    id: 1,
    orderId: "ORD-1001",
    customer: "Jon Snow",
    status: "Delivered",          // admin use
    paymentStatus: "VERIFIED",    // seller use
    amount: 2500,
    date: "2024-01-12",
    receipt: "https://via.placeholder.com/400x600.png?text=Receipt",
  },
  {
    id: 2,
    orderId: "ORD-1002",
    customer: "Arya Stark",
    status: "Pending",
    paymentStatus: "PENDING",     // 🔥 seller will see this
    amount: 1800,
    date: "2024-01-14",
    receipt: "https://via.placeholder.com/400x600.png?text=Receipt",
  },
  {
    id: 3,
    orderId: "ORD-1003",
    customer: "Daenerys",
    status: "Cancelled",
    paymentStatus: "REJECTED",
    amount: 3200,
    date: "2024-01-15",
    receipt: "https://via.placeholder.com/400x600.png?text=Receipt",
  },
  {
    id: 4,
    orderId: "ORD-1004",
    customer: "Tyrion Lannister",
    status: "Pending",
    paymentStatus: "PENDING",     // 🔥 seller will see this
    amount: 2100,
    date: "2024-01-16",
    receipt: "https://via.placeholder.com/400x600.png?text=Receipt",
  },
  {
    id: 5,
    orderId: "ORD-1005",
    customer: "Sansa Stark",
    status: "Delivered",
    paymentStatus: "VERIFIED",
    amount: 2700,
    date: "2024-01-18",
    receipt: null,
  },
];
