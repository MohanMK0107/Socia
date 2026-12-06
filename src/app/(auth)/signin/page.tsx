"use client";
import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import AuthForm from "@/components/AuthForm";

const SigninPage = () => {
  const [showPass, setShowPass] = useState(false);

  return <AuthForm type="login"/>
};

export default SigninPage;
