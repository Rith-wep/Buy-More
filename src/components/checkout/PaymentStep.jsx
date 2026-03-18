import React, { useEffect, useMemo, useState } from "react";
import {
  Check,
  Clock3,
  CreditCard,
  ImageUp,
  ScanLine,
  Smartphone,
  Upload,
} from "lucide-react";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import aba from "../../assets/data/aba.jpg";

const PAYMENT_WINDOW_SECONDS = 5 * 60;

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
};

const PaymentStep = ({ onPaymentSuccess }) => {
  const cart = useSelector((state) => state.carts.cart);
  const [receipt, setReceipt] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [timeLeft, setTimeLeft] = useState(PAYMENT_WINDOW_SECONDS);
  const [showSubmitted, setShowSubmitted] = useState(false);

  const total = useMemo(
    () =>
      cart.reduce(
        (sum, item) => sum + (item.specialPrice ?? item.price) * item.quantity,
        0
      ),
    [cart]
  );

  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [timeLeft]);

  useEffect(() => {
    if (!receipt) {
      setPreviewUrl("");
      return undefined;
    }

    const objectUrl = URL.createObjectURL(receipt);
    setPreviewUrl(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [receipt]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setReceipt(file);
    toast.success("Payment receipt uploaded");
  };

  const handleSubmitPayment = () => {
    if (!receipt) {
      toast.error("Please upload your payment receipt first");
      return;
    }

    setShowSubmitted(true);
    window.setTimeout(() => {
      onPaymentSuccess();
    }, 1400);
  };

  return (
    <>
      <div className="mx-auto max-w-md px-4 pb-32">
        <h2 className="mb-4 text-xl font-bold text-slate-700">Payment</h2>

        <div className="mb-5 rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="mb-3 flex items-center justify-between text-sm text-slate-500">
            <span>Total Amount</span>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2DB14B]">
              Secure KHQR
            </span>
          </div>

          <div className="relative overflow-hidden rounded-[28px] border border-gray-100 bg-white shadow-sm">
            <div className="bg-[#D81E05] px-4 py-2 text-left text-sm font-bold uppercase tracking-[0.2em] text-white">
              KHQR
            </div>

            <div className="relative bg-[#FFFDFC] px-5 pb-6 pt-5">
              <div className="absolute left-0 right-0 top-0 flex -translate-y-1/2 justify-between px-10">
                <span className="h-4 w-4 rounded-full bg-[var(--color-bg)]" />
                <span className="h-4 w-4 rounded-full bg-[var(--color-bg)]" />
              </div>

              <div className="text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
                  Digital Receipt
                </p>
                <p className="mt-2 text-3xl font-black text-slate-900">
                  ${total.toFixed(2)}
                </p>
                <p className="mt-2 text-sm font-semibold tracking-[0.18em] text-slate-600">
                  SOVANNARITH HONG
                </p>
              </div>

              <div className="relative mx-auto mt-5 w-fit rounded-[28px] bg-[#F8FBF8] p-4">
                <span className="absolute left-2 top-2 h-5 w-5 rounded-tl-xl border-l-[3px] border-t-[3px] border-[#2DB14B]" />
                <span className="absolute right-2 top-2 h-5 w-5 rounded-tr-xl border-r-[3px] border-t-[3px] border-[#2DB14B]" />
                <span className="absolute bottom-2 left-2 h-5 w-5 rounded-bl-xl border-b-[3px] border-l-[3px] border-[#2DB14B]" />
                <span className="absolute bottom-2 right-2 h-5 w-5 rounded-br-xl border-b-[3px] border-r-[3px] border-[#2DB14B]" />

                <img
                  src={aba}
                  alt="ABA QR"
                  className="h-52 w-52 rounded-2xl object-contain"
                />
              </div>

              <div className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-slate-700">
                <ScanLine size={16} className="text-[#2DB14B]" />
                <span>Scan ABA QR</span>
              </div>

              <div className="mt-2 flex items-center justify-center gap-1 text-xs text-red-500">
                <Clock3 size={14} />
                <span>Expires in {formatTime(timeLeft)}</span>
              </div>
            </div>
          </div>
        </div>

        <a
          href="https://pay.ababank.com/oRF8/opsmn3ht"
          target="_blank"
          rel="noopener noreferrer"
          className="mb-5 flex w-full items-center justify-center gap-3 rounded-full bg-[#2DB14B] px-5 py-4 text-center font-bold text-white shadow-md shadow-green-100"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
            <Smartphone size={16} />
          </span>
          <span>Pay via ABA App</span>
        </a>

        <div className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="mb-4">
            <p className="text-sm font-bold text-slate-700">Payment Receipt</p>
            <p className="mt-1 text-xs text-slate-400">
              Upload a screenshot after completing the ABA transfer
            </p>
          </div>

          <input
            type="file"
            id="receipt"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />

          <label
            htmlFor="receipt"
            className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-[#D8E7DB] bg-[#FBFDFC] px-4 py-8 text-center"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-green-50 text-[#2DB14B]">
              <ImageUp size={24} />
            </span>
            <div>
              <p className="font-bold text-slate-700">
                {receipt ? "Receipt uploaded" : "Upload payment screenshot"}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Tap to choose from your phone gallery
              </p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-sm font-bold text-[#2DB14B]">
              <Upload size={14} />
              Choose File
            </span>
          </label>

          {previewUrl && (
            <div className="mt-4 overflow-hidden rounded-2xl border border-gray-100 bg-[#F8FBF8] p-2">
              <img
                src={previewUrl}
                alt="Receipt Preview"
                className="max-h-72 w-full rounded-xl object-contain"
              />
            </div>
          )}
        </div>
      </div>

      <div className="fixed bottom-[4.75rem] left-3 right-3 z-40 mx-auto max-w-md pb-safe">
        <button
          onClick={handleSubmitPayment}
          disabled={!receipt}
          className={`flex w-full items-center justify-center gap-2 rounded-full py-4 font-bold transition-all ${
            receipt
              ? "bg-[#2DB14B] text-white shadow-lg shadow-green-100"
              : "cursor-not-allowed bg-gray-200 text-gray-400"
          }`}
        >
          <CreditCard size={18} />
          Submit Payment
        </button>
      </div>

      {showSubmitted && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/45 px-6">
          <div className="w-full max-w-sm rounded-[28px] bg-white p-8 text-center shadow-2xl">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2DB14B] text-white animate-pulse">
                <Check size={28} strokeWidth={3} />
              </div>
            </div>

            <h3 className="mt-5 text-xl font-black text-slate-900">
              Payment Submitted
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              We received your receipt and are confirming your payment.
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default PaymentStep;
