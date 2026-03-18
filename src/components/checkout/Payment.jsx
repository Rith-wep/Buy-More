import React, { useState } from "react";
import { ArrowLeft, CreditCard, Store } from "lucide-react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Address from "./Address";
import OrderSummary from "./OrderSummary";
import PaymentStep from "./PaymentStep";
import Invoice from "./Invoice";

const Payment = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const cart = useSelector((state) => state.carts.cart);
  const navigate = useNavigate();

  if (!cart || cart.length === 0) {
    return (
      <div className="relative flex min-h-[68vh] flex-col items-center justify-center overflow-hidden px-5 text-center">
        <div className="absolute left-6 top-20 h-24 w-24 rounded-full bg-slate-200/30 blur-2xl" />
        <div className="absolute bottom-24 right-8 h-28 w-28 rounded-full bg-green-100/40 blur-2xl" />

        <div className="relative mb-6">
          <div className="absolute inset-0 rounded-full bg-green-100/60 blur-2xl" />
          <div className="relative flex h-40 w-40 animate-[float_4s_ease-in-out_infinite] items-center justify-center rounded-full bg-white shadow-xl shadow-green-100/70">
            <div className="absolute -right-1 top-7 flex h-10 w-10 items-center justify-center rounded-full bg-[#2DB14B] text-white shadow-md shadow-green-100">
              <CreditCard size={18} />
            </div>
            <div className="absolute bottom-8 left-4 h-5 w-5 rounded-full bg-slate-100" />
            <div className="flex h-28 w-28 items-center justify-center rounded-[2rem] bg-gradient-to-br from-[#2DB14B] to-[#23903b] shadow-lg shadow-green-200/80">
              <Store size={52} className="text-white" strokeWidth={2.2} />
            </div>
          </div>
        </div>

        <div className="rounded-full bg-green-50 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#2DB14B]">
          Payment
        </div>

        <h2 className="mt-4 font-khmer text-xl font-black text-slate-800">
          មិនទាន់មានទំនិញសម្រាប់បង់ប្រាក់ទេ
        </h2>

        <p className="mx-auto mt-3 max-w-[270px] font-khmer text-sm text-gray-400">
          សូមបន្ថែមទំនិញទៅក្នុងកន្ត្រកជាមុនសិន មុននឹងបន្តទៅការទូទាត់។
        </p>

        <button
          onClick={() => navigate("/")}
          className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-[#2DB14B] px-8 py-4 font-khmer font-bold text-white shadow-xl shadow-green-100 transition-transform active:scale-[0.98]"
        >
          <ArrowLeft size={18} />
          ទៅកាន់ការទិញទំនិញ
        </button>
      </div>
    );
  }

  const steps = ["Address", "Summary", "Payment"];

  const handleNextStep = () => {
    setActiveStep((prev) => prev + 1);
  };

  return (
    <div className="min-h-[calc(100vh-100px)] py-8">
      {!paymentSuccess && (
        <div className="mx-auto max-w-md px-4">
          <div className="grid grid-cols-3 items-start gap-3">
            {steps.map((label, index) => {
              const isActive = index === activeStep;
              const isComplete = index < activeStep;

              return (
                <div key={label} className="flex flex-col items-center gap-2">
                  <div className="flex w-full items-center gap-2">
                    <div
                      className={`h-[3px] flex-1 rounded-full ${
                        index === 0
                          ? "opacity-0"
                          : isComplete
                            ? "bg-[#2DB14B]"
                            : "bg-[#E5E7EB]"
                      }`}
                    />

                    <div
                      className={`relative h-3 w-3 rounded-full ${
                        isActive || isComplete ? "bg-[#2DB14B]" : "bg-[#E5E7EB]"
                      }`}
                    >
                      {isActive && (
                        <span className="absolute inset-0 rounded-full bg-[#2DB14B]/30 blur-[2px] animate-pulse" />
                      )}
                    </div>

                    <div
                      className={`h-[3px] flex-1 rounded-full ${
                        index === steps.length - 1
                          ? "opacity-0"
                          : isComplete
                            ? "bg-[#2DB14B]"
                            : "bg-[#E5E7EB]"
                      }`}
                    />
                  </div>

                  <span
                    className={`text-[10px] font-bold uppercase tracking-[0.18em] ${
                      isActive || isComplete
                        ? "text-[#2DB14B]"
                        : "text-gray-400"
                    }`}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="mt-6">
        {!paymentSuccess && activeStep === 0 && (
          <Address onDeliver={handleNextStep} />
        )}

        {!paymentSuccess && activeStep === 1 && (
          <OrderSummary onNext={handleNextStep} />
        )}

        {!paymentSuccess && activeStep === 2 && (
          <PaymentStep onPaymentSuccess={() => setPaymentSuccess(true)} />
        )}

        {paymentSuccess && <Invoice />}
      </div>
    </div>
  );
};

export default Payment;
