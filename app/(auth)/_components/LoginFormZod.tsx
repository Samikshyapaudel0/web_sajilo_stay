
"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { LoginFormData, loginSchema } from "./schema";
import { handleLoginUser } from "@/lib/actions/auth_action";

export default function LoginFormZod() {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState("");

  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: LoginFormData) => {
  console.log("FORM DATA:", data);

  setError("");

  startTransition(async () => {
    try {
      const result = await handleLoginUser(data);

      console.log("LOGIN RESULT:", result);

      if (result.success) {
        router.push("/dashboard");
      } else {
        setError(result.message || "Login failed");
      }
    } catch (error: any) {
      console.log("LOGIN ERROR:", error);
      setError(error?.message || "Login failed");
    }
  });
};

  // const onSubmit = (data: LoginFormData) => {
  //   setError("");

  //   startTransition(async () => {
  //     try {
  //       const result = await handleLoginUser(data);

  //       if (result.success) {
  //         router.push("/dashboard");
  //       } else {
  //         setError(result.message || "Login failed");
  //       }
  //     } catch (error: any) {
  //       setError(error?.message || "Login failed");
  //     }
  //   });
  // };


  

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-lg text-sm font-medium">
          {error}
        </div>
      )}

      {/* Heading */}
      <div className="text-center space-y-1">
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
          Welcome back!
        </h1>
        <p className="text-gray-500 text-sm">
          Enter your details to manage your stays
        </p>
      </div>

      {/* Email */}
      <div className="space-y-1">
        <label className="block text-xs font-semibold text-gray-700">
          Email Address
        </label>

        <input
          type="email"
          placeholder="Enter your email address"
          {...register("email")}
          className="
            w-full
            border
            border-gray-300
            rounded-lg
            px-3
            py-2.5
            bg-white
            text-gray-900
            placeholder:text-gray-400
            outline-none
            focus:ring-2
            focus:ring-orange-500/20
            focus:border-orange-500
            transition-all
            duration-200
            text-sm
          "
        />

        {errors.email && (
          <p className="text-red-500 text-xs font-medium mt-0.5">{errors.email.message}</p>
        )}
      </div>

      {/* Password */}
      <div className="space-y-1">
        <label className="block text-xs font-semibold text-gray-700">
          Password
        </label>

        <input
          type="password"
          placeholder="Enter your password"
          {...register("password")}
          className="
            w-full
            border
            border-gray-300
            rounded-lg
            px-3
            py-2.5
            bg-white
            text-gray-900
            placeholder:text-gray-400
            outline-none
            focus:ring-2
            focus:ring-orange-500/20
            focus:border-orange-500
            transition-all
            duration-200
            text-sm
          "
        />

        {errors.password && (
          <p className="text-red-500 text-xs font-medium mt-0.5">{errors.password.message}</p>
        )}
      </div>

      {/* Remember Me + Forgot Password */}
      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 text-gray-600 text-xs cursor-pointer hover:text-gray-800 transition-colors">
          <input type="checkbox" className="w-3.5 h-3.5 rounded border-gray-300 text-orange-500 focus:ring-orange-500" />
          Remember me
        </label>

        <Link
          href="/forget-password"
          className="text-xs font-medium text-[#C63A07] hover:text-[#B33405] hover:underline transition-all"
        >
          Forgot password?
        </Link>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isSubmitting || isPending}
        className="
          w-full
          bg-[#C63A07]
          text-[#FFFFFF]
          py-2.5
          rounded-lg
          font-semibold
          shadow-md
          hover:bg-[#B33405]
          hover:shadow-lg
          active:bg-[#A82F04]
          transform hover:-translate-y-0.5
          transition-all
          duration-200
          disabled:opacity-50
          disabled:cursor-not-allowed
          disabled:transform-none
          disabled:shadow-sm
          text-sm
        "
      >
        {isPending ? "Signing In..." : "Sign In"}
      </button>

      {/* Register Link */}
      <div className="text-center pt-1">
        <span className="text-gray-600 text-xs">Don't have an account?</span>{" "}
        <Link
          href="/signup"
          className="text-xs font-semibold text-[#C63A07] hover:text-[#B33405] hover:underline transition-all"
        >
          Sign up here
        </Link>
      </div>
    </form>
  );
}

