"use client";

import TextInputComp from "@/app/components/form_components.tsx/text_input";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { BsArrowLeft } from "react-icons/bs";
import { FaArrowTrendUp, FaUser, FaPhone } from "react-icons/fa6";
import { MailIcon, LockIcon } from "lucide-react";

export default function SignUp() {
  return (
    <div className="flex flex-col items-center justify-center bg-linear-to-br from-[#000015] to-blue-950 h-screen w-screen px-10 md:px-20 py-5">
      
      {/* Link to go back to home page */}
      <div className="flex flex-col justify-start items-start py-5 min-w-[60%] md:min-w-[65%] lg:min-w-[40%] xl:min-w-[30%]">
        <Link href="/" className="flex items-center gap-2">
          <BsArrowLeft size={14} color="#fff" />
          <span className="text-[#fff]">Back</span>
        </Link>
      </div>

      {/* Sign Up Form Card */}
      <div className="loginFormCard flex flex-col justify-center items-center p-5 bg-[#fff] rounded-md h-auto min-w-[60%] md:min-w-[65%] lg:min-w-[40%] xl:min-w-[30%]">
        {/* Logo */}
        <span className="bg-blue-500 p-3 rounded-md">
          <FaArrowTrendUp size={20} color="#fff" />
        </span>

        <div className="text-[#000] text-lg font-bold text-center pt-5">Create Account</div>
        <div className="text-[#000] text-sm text-center pb-5">Fill in the details to get started</div>

        <form method="POST" className="flex flex-col items-center justify-start gap-4 w-full">
          <TextInputComp label="First Name" placeholder="Enter your first name" IconData={FaUser} />
          <TextInputComp label="Last Name" placeholder="Enter your last name" IconData={FaUser} />
          <TextInputComp label="Email" type="email" placeholder="Enter your email" IconData={MailIcon} />
          <TextInputComp label="Phone Number" type="tel" placeholder="Enter your phone number" IconData={FaPhone} />
          <TextInputComp
            label="Password"
            type="password"
            placeholder="Enter your password"
            IconData={LockIcon}
            showPasswordToggle={true}
          />

          <Button
            onClick={() => {}}
            className="bg-blue-500 hover:bg-blue-600 w-full"
          >
            Sign Up
          </Button>
        </form>

        <div className="border-[0.4px] border-[#00000014] w-full my-5"></div>

        <div className="text-[#000] text-sm text-center pb-5">
          Already have an account?
          <span
            className="text-blue-500 cursor-pointer"
            onClick={() => {
              window.location.href = "/screens/auth/signin";
            }}
          >
            {" "}
            Sign In
          </span>
        </div>
      </div>
    </div>
  );
}
