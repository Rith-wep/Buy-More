import React, { useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { MdCheckCircle } from "react-icons/md";
import * as htmlToImage from "html-to-image";
import { FaShare } from "react-icons/fa6";

const Invoice = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cart = useSelector((state) => state.carts.cart);

  const [showSuccess, setShowSuccess] = useState(false);
  const invoiceRef = useRef(null);

  
  const invoiceItems = cart;
  const total = invoiceItems.reduce(
    (sum, item) =>
      sum + (item.specialPrice ?? item.price) * item.quantity,
    0
  );

  const invoiceNumber = "INV-" + Date.now();

  const handleDone = () => {
    setShowSuccess(true);

    setTimeout(() => {
      dispatch({ type: "CLEAR_CART" });
      navigate("/");
    }, 2000);
  };

  const generateInvoiceImage = async () => {
    if (!invoiceRef.current) return null;
    return await htmlToImage.toPng(invoiceRef.current);
  };

  
  const shareInvoiceImage = async () => {
  const dataUrl = await generateInvoiceImage();
  if (!dataUrl) return;

  const blob = await (await fetch(dataUrl)).blob();
  const file = new File([blob], "invoice.png", { type: "image/png" });

  if (navigator.share) {
    await navigator.share({
      files: [file],
      title: "Invoice",
      text: "Here is your invoice",
    });
  } else {
    alert("Sharing not supported on this device");
  }
};




  // suceessfully animation
  if (showSuccess) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center pb-16">
        <MdCheckCircle
          size={80}
          className="text-green-600 animate-bounce mb-4"
        />
        <h2 className="text-xl font-semibold text-gray-800">
          Order Placed Successfully
        </h2>
        <p className="text-sm text-gray-500 mt-2">
          Thank you for your purchase
        </p>
      </div>
    );
  }

  return (
    <div className="px-4 max-w-3xl mx-auto">
      <div
            ref={invoiceRef}
            className="bg-white shadow-sm p-6 border border-gray-100 rounded-xl"
            >
                <h2 className="border-gray-600 border-b pb-4 font-bold text-center">Invoice</h2>
            {/* TABLE HEADER */}
            <div className="grid grid-cols-4 text-sm font-khmer pt-2 pb-2 mb-3">
                <span className="text-left">ឈ្មោះទំនិញ</span>
                <span className="text-center">តម្លៃ</span>
                <span className="text-center">ចំនួន</span>
                <span className="text-right">តម្លៃសរុប</span>
            </div>

            {/* TABLE BODY */}
            {invoiceItems.map((item) => {
                const price = item.specialPrice ?? item.price;
                return (
                <div
                    key={item.productId}
                    className="grid grid-cols-4 text-sm py-1"
                >
                    {/* Product name */}
                    <span className="text-left">
                    {item.productName}
                    </span>

                    {/* Unit price */}
                    <span className="text-center">
                    {price}
                    </span>

                    {/* Quantity */}
                    <span className="text-center">
                    {item.quantity}
                    </span>

                    {/* Total */}
                    <span className="text-right">
                    {price * item.quantity}
                    </span>
                </div>
                );
            })}

            {/* GRAND TOTAL */}
            <div className="mt-6 text-center font-semibold text-base">
                សរុប {total} ដុល្លារ
            </div>

</div>


      {/* ACTION BUTTONS */}
      <div className="grid grid-cols-2 gap-3 mt-6 max-w-md mx-auto">
        <button
            onClick={shareInvoiceImage}
            className="bg-gray-400 text-white py-2 rounded-lg font-semibold flex gap-2 items-center justify-center"
        >
            <FaShare size={18}/>
            Share Image
        </button>

        <button
            onClick={handleDone}
            className="bg-green-600 text-white py-2 rounded-lg font-semibold flex items-center justify-center gap-2"
        >
            <MdCheckCircle size={22} />
            Done
        </button>
        </div>

    </div>
  );
};

export default Invoice;
