import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrdersSuccess } from "../../../../store/actions/orderActions";



const SellerOrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { orders } = useSelector((state) => state.orders);

  const order = orders.find((o) => o.id === Number(id));

  const [loading, setLoading] = useState(false);

  if (!order) {
    return (
      <div className="text-center text-gray-500 mt-20">
        Order not found
      </div>
    );
  }

  const updatePaymentStatus = (status) => {
    setLoading(true);

    const updatedOrders = orders.map((o) =>
      o.id === order.id
        ? { ...o, paymentStatus: status }
        : o
    );

    // simulate API delay
    setTimeout(() => {
      dispatch(fetchOrdersSuccess(updatedOrders));
      setLoading(false);
      navigate("/seller/orders");
    }, 800);
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 max-w-5xl mx-auto">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">
          Order #{order.orderId}
        </h2>

        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold
            ${
              order.paymentStatus === "PENDING"
                ? "bg-yellow-100 text-yellow-700"
                : order.paymentStatus === "VERIFIED"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
        >
          {order.paymentStatus}
        </span>
      </div>

      {/* CONTENT */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* ORDER INFO */}
        <div className="space-y-3">
          <p>
            <span className="font-medium">Customer:</span>{" "}
            {order.customer}
          </p>
          <p>
            <span className="font-medium">Amount:</span>{" "}
            $ {order.amount}
          </p>
          <p>
            <span className="font-medium">Date:</span>{" "}
            {order.date}
          </p>
        </div>

        {/* RECEIPT */}
        <div>
          <p className="font-medium mb-2">
            Payment Receipt
          </p>

          {order.receipt ? (
            <img
              src={order.receipt}
              alt="Payment Receipt"
              className="rounded-lg border cursor-pointer hover:opacity-90"
              onClick={() => window.open(order.receipt, "_blank")}
            />
          ) : (
            <p className="text-gray-400">
              No receipt uploaded
            </p>
          )}
        </div>
      </div>

      {/* ACTION BUTTONS */}
      {order.paymentStatus === "PENDING" && (
        <div className="flex justify-end gap-3 mt-8">
          <button
            disabled={loading}
            onClick={() => updatePaymentStatus("REJECTED")}
            className="px-5 py-2 rounded-md bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
          >
            Reject Payment
          </button>

          <button
            disabled={loading}
            onClick={() => updatePaymentStatus("VERIFIED")}
            className="px-5 py-2 rounded-md bg-green-600 text-white hover:bg-green-700 disabled:opacity-50"
          >
            Confirm Payment
          </button>
        </div>
      )}
    </div>
  );
};

export default SellerOrderDetails;
