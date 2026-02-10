import React, { useEffect, useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import SellerOrderTable from "./SellerOrderTable";


import { mockOrders } from "../../../../utils/mockOrders";
import { fetchOrdersSuccess, setOrderPage, setOrderPageSize } from "../../../../store/actions/orderActions";

const SellerOrder = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { orders, loading, page, pageSize } = useSelector(
    (state) => state.orders
  );

  // load demo data (simulate backend)
  useEffect(() => {
    const pendingOrders = mockOrders.filter(
      (o) => o.paymentStatus === "PENDING"
    );

    dispatch(fetchOrdersSuccess(pendingOrders));
  }, [dispatch]);

  const emptyOrder = !loading && orders.length === 0;

  const handlePaginationChange = (model) => {
    dispatch(setOrderPage(model.page));
    dispatch(setOrderPageSize(model.pageSize));
  };

  const handleVerify = (order) => {
    navigate(`/seller/orders/${order.id}`);
  };

  return (
    <div className="pb-6 pt-20">
      {emptyOrder ? (
        <div className="flex flex-col items-center text-gray-600 py-10">
          <FaShoppingCart size={50} className="mb-3" />
          <h2 className="text-2xl font-semibold">
            No pending payment orders
          </h2>
        </div>
      ) : (
        <SellerOrderTable
          orders={orders}
          page={page}
          pageSize={pageSize}
          onPaginationChange={handlePaginationChange}
          onVerify={handleVerify}
        />
      )}
    </div>
  );
};

export default SellerOrder;
