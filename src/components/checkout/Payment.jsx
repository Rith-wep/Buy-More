import { Step, StepLabel, Stepper } from "@mui/material";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Address from "./Address";
import OrderSummary from "./OrderSummary";
import PaymentStep from "./PaymentStep";
import Invoice from "./Invoice";
import { FaArrowLeft } from "react-icons/fa";

const Payment = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const cart = useSelector((state) => state.carts.cart);
  const navigate = useNavigate();

  // block payment if cart is empty
  if (!cart || cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-lg font-semibold text-gray-800">
          Your cart is empty
        </h2>
        <p className="text-sm text-gray-500 mt-2">
          សូមបន្ថែមទំនិញ មុននឹងបន្តទៅការទូទាត់
        </p>

        <button
          onClick={() => navigate("/")}
          className="mt-5 bg-[var(--color-primary)] text-white px-6 py-2 rounded-lg font-semibold flex items-center justify-center gap-2"
        >
          <FaArrowLeft />
          Go to Home
        </button>
      </div>
    );
  }

  const steps = ["Address", "Order Summary", "Payment"];

  const handleNextStep = () => {
    setActiveStep((prev) => prev + 1);
  };

  return (
    <div className="py-14 min-h-[calc(100vh-100px)]">

      {/* ✅ STEPPER (hidden after payment) */}
      {!paymentSuccess && (
        <Stepper
          activeStep={activeStep}
          alternativeLabel
          sx={{
            "& .MuiStepIcon-root.Mui-active": { color: "green" },
            "& .MuiStepIcon-root.Mui-completed": { color: "green" },
            "& .MuiStepLabel-label.Mui-active": {
              color: "green",
              fontWeight: "bold",
            },
            "& .MuiStepLabel-label.Mui-completed": { color: "green" },
          }}
        >
          {steps.map((label, index) => (
            <Step key={index}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
      )}

      {/* ✅ CONTENT */}
      <div className="mt-5">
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
