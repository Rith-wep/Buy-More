import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import InputField from "../layout/InputFeild";
import { loginSuccess } from "../../store/reducers/authReducer";
import { mockUsers } from "../../utils/mock";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
    
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    const user = mockUsers.find(
      (u) =>
        u.email === data.email &&
        u.password === data.password
    );

    if (!user) {
      alert("Invalid email or password");
      return;
    }

    // Fake JWT token
    const fakeToken = "FAKE_JWT_TOKEN";

    dispatch(
      loginSuccess({
        user: {
          name: user.name,
          role: user.role,
          email: user.email,
        },
        token: fakeToken,
      })
    );

    // Redirect based on role
    if (user.role === "ADMIN") {
      navigate("/admin");
    } else {
      navigate("/seller");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow">

        {/* Title */}
        <h1 className="text-2xl font-bold text-center text-slate-800 mb-6">
          eMart Login
        </h1>

        {/* Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-4"
        >
          <InputField
            label="Email"
            id="email"
            type="email"
            placeholder="admin@emart.com"
            register={register}
            errors={errors}
            required
            message="Email is required"
          />

          <InputField
            label="Password"
            id="password"
            type="password"
            placeholder="••••••••"
            register={register}
            errors={errors}
            required
            min={6}
            message="Password is required"
          />

          <button
            type="submit"
            className="mt-2 bg-green-600 text-white py-2 rounded-md font-semibold hover:bg-green-700 transition"
          >
            Login
          </button>
        </form>

        {/* Demo Credentials */}
        <div className="mt-6 text-sm text-slate-600">
          <p className="font-semibold mb-1">Demo credentials:</p>
          <p>Admin → admin@emart.com / admin123</p>
          <p>Seller → seller@emart.com / seller123</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
