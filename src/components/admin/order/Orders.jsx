import React, { useEffect, useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import OrderTable from "./OrderTable";

import Model from "../shared/Model";
import UpdateForm from "../shared/UpdateForm";

import {
  fetchOrdersSuccess,
  setOrderPage,
  setOrderPageSize,
} from "../../../store/actions/orderActions";
import { mockOrders } from "../../../utils/mockOrders";

const Orders = () => {
  const dispatch = useDispatch();
  const { orders, loading, page, pageSize } = useSelector(
    (state) => state.orders
  );

  const [updateOpenModal, setUpdateOpenModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const handleEdit = (order) => {
    setSelectedOrder(order);
    setUpdateOpenModal(true);
  };

  // load demo data once (simulate backend)
  useEffect(() => {
    dispatch(fetchOrdersSuccess(mockOrders));
  }, [dispatch]);

  const emptyOrder = !loading && orders.length === 0;

  const handlePaginationChange = (model) => {
    dispatch(setOrderPage(model.page));
    dispatch(setOrderPageSize(model.pageSize));
  };

  return (
    <div className="pb-6 pt-20">
      {emptyOrder ? (
        <div className="flex flex-col items-center text-gray-600 py-10">
          <FaShoppingCart size={50} className="mb-3" />
          <h2 className="text-2xl font-semibold">
            No orders placed yet
          </h2>
        </div>
      ) : (
        <>
          <OrderTable
            orders={orders}
            page={page}
            pageSize={pageSize}
            onPaginationChange={handlePaginationChange}
            onEdit={handleEdit}
          />

          <Model
            open={updateOpenModal}
            setOpen={setUpdateOpenModal}
            title="Update Order Status"
          >
            {selectedOrder && (
              <UpdateForm
                order={selectedOrder}
                onClose={() => setUpdateOpenModal(false)}
              />
            )}
          </Model>

        </>
      )}
    </div>
  );
};

export default Orders;
