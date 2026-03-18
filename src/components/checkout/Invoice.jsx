import React, { useRef, useState } from "react";
import { Check, Share2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import * as htmlToImage from "html-to-image";

const Invoice = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cart = useSelector((state) => state.carts.cart);

  const [showSuccess, setShowSuccess] = useState(false);
  const invoiceRef = useRef(null);

  const invoiceItems = cart;
  const subtotal = invoiceItems.reduce(
    (sum, item) => sum + (item.specialPrice ?? item.price) * item.quantity,
    0
  );
  const deliveryFee = 0;
  const total = subtotal + deliveryFee;

  const currentDate = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date());

  const handleDone = () => {
    setShowSuccess(true);

    setTimeout(() => {
      dispatch({ type: "CLEAR_CART" });
      navigate("/");
    }, 2000);
  };

  const generateInvoiceImage = async () => {
    if (!invoiceRef.current) return null;
    return htmlToImage.toPng(invoiceRef.current);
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

  if (showSuccess) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-4 pb-16">
        <div className="w-full max-w-sm rounded-[32px] border border-emerald-100 bg-white px-6 py-10 text-center shadow-[0_24px_80px_rgba(45,177,75,0.12)]">
          <div className="relative mx-auto mb-6 flex h-28 w-28 items-center justify-center">
            <span className="absolute h-28 w-28 rounded-full bg-emerald-100/70 animate-pulse" />
            <span className="absolute h-20 w-20 rounded-full border-2 border-emerald-200 animate-ping" />
            <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#2DB14B] shadow-lg shadow-green-200">
              <Check size={34} className="text-white" strokeWidth={3.2} />
            </span>
          </div>

          <span className="inline-flex items-center rounded-full bg-green-50 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#2DB14B]">
            Payment Confirmed
          </span>

          <h2 className="mt-5 text-[28px] font-black leading-tight text-slate-900">
            Order Placed Successfully
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Your payment was submitted and your order is now being processed.
          </p>

          <div className="mt-6">
            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-full origin-left rounded-full bg-[#2DB14B] animate-pulse" />
            </div>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
              Redirecting to home...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md px-4 pb-28">
      <div
        ref={invoiceRef}
        className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm"
      >
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#2DB14B] text-xs font-black tracking-[0.2em] text-white">
            LOGO
          </div>
          <p className="mt-2 text-sm font-bold text-slate-700">
            Buy More E-Mart
          </p>
          <h2 className="mt-1 text-2xl font-black text-slate-900">Invoice</h2>
          <div className="mt-1 space-y-0.5 text-[10px] uppercase tracking-[0.18em] text-slate-400">
            <p>Order #E-001</p>
            <p>{currentDate}</p>
          </div>
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl border border-gray-100">
            <table className="w-full table-fixed font-khmer">
              <colgroup>
                <col className="w-[46%]" />
                <col className="w-[14%]" />
                <col className="w-[20%]" />
                <col className="w-[20%]" />
              </colgroup>
              <thead className="bg-green-50/30">
                <tr className="border-b border-gray-100">
                  <th className="px-1 py-3 text-left text-[11px] font-bold uppercase tracking-wider text-gray-500">
                    Product
                  </th>
                  <th className="px-1 py-3 text-center text-[11px] font-bold uppercase tracking-wider text-gray-500">
                    Qty
                  </th>
                  <th className="px-1 py-3 text-right text-[11px] font-bold uppercase tracking-wider text-gray-500">
                    Price
                  </th>
                  <th className="px-1 py-3 text-right text-[11px] font-bold uppercase tracking-wider text-gray-500">
                    Total
                  </th>
                </tr>
              </thead>

              <tbody>
                {invoiceItems.map((item) => {
                  const price = item.specialPrice ?? item.price;
                  const rowTotal = price * item.quantity;

                  return (
                    <tr
                      key={item.productId}
                      className="border-b border-gray-50 transition-colors hover:bg-gray-50/50"
                    >
                      <td className="px-1 py-3 text-left text-sm font-bold leading-snug text-slate-700">
                        <span className="block break-words">
                          {item.productName}
                        </span>
                      </td>
                      <td className="px-1 py-3 text-center text-xs text-gray-400">
                        {item.quantity}
                      </td>
                      <td className="px-1 py-3 text-right text-xs font-semibold text-[#2DB14B]">
                        ${price.toFixed(2)}
                      </td>
                      <td className="px-1 py-3 text-right text-xs font-semibold text-[#2DB14B]">
                        ${rowTotal.toFixed(2)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>

              <tfoot>
                <tr>
                  <td colSpan={2} className="px-3 py-3 text-sm text-slate-500">
                    Subtotal
                  </td>
                  <td colSpan={2} className="px-3 py-3 text-right text-sm text-slate-500">
                    ${subtotal.toFixed(2)}
                  </td>
                </tr>
                <tr>
                  <td colSpan={2} className="px-3 py-2 text-sm text-slate-500">
                    Delivery Fee
                  </td>
                  <td colSpan={2} className="px-3 py-2 text-right text-sm text-slate-500">
                    ${deliveryFee.toFixed(2)}
                  </td>
                </tr>
                <tr className="border-t-2 border-[#2DB14B] bg-green-50/50">
                  <td
                    colSpan={2}
                    className="px-3 py-4 text-sm font-semibold text-slate-700"
                  >
                    Grand Total
                  </td>
                  <td
                    colSpan={2}
                    className="px-3 py-4 text-right text-xl font-black text-[#2DB14B]"
                  >
                    ${total.toFixed(2)}
                  </td>
                </tr>
              </tfoot>
            </table>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <button
          onClick={shareInvoiceImage}
          className="flex items-center justify-center gap-2 rounded-full bg-slate-100 px-4 py-3 font-semibold text-slate-600"
        >
          <Share2 size={18} />
          Share Image
        </button>

        <button
          onClick={handleDone}
          className="flex items-center justify-center gap-2 rounded-full bg-[#2DB14B] px-4 py-3 font-semibold text-white shadow-md shadow-green-100"
        >
          <Check size={18} />
          Done
        </button>
      </div>
    </div>
  );
};

export default Invoice;
