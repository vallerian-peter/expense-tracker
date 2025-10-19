'use client';

import TextInputComp from "@/app/components/form_components.tsx/text_input";
import { Button } from "@/components/ui/button";
import { LockIcon, MailIcon } from "lucide-react";
import Link from "next/link";
import { BsArrowLeft } from "react-icons/bs";
import { FaArrowTrendUp } from "react-icons/fa6";
import { useAuth } from "@/app/contexts/AuthContext";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignIn() {
    const { login } = useAuth();
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    const handleSignIn = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        
        // Simulate login process
        setTimeout(() => {
            // For demo purposes, we'll just set a token
            login('demo-token-123');
            router.push('/screens/body/dashboard');
            setIsLoading(false);
        }, 1000);
    };
    return (
        <div className="flex flex-col items-center justify-center bg-linear-to-br from-[#000015] to-blue-950  h-screen w-screen px-10 md:px-20 py-5">

            {/* Link to go back to home page */}
            <div className="flex flex-col justify-start items-start py-5 min-w-[60%] md:min-w-[65%] lg:min-w-[40%] xl:min-w-[30%]">
                <Link href="/" className="flex items-center gap-2">
                    <BsArrowLeft size={14} color='#fff' />
                    <span className="text-[#fff]">Back</span>
                </Link>
            </div>

            {/* Login Form Card */}
             <div className="loginFormCard flex flex-col justify-center items-center p-5 bg-[#fff] rounded-md h-auto min-w-[60%] md:min-w-[65%] lg:min-w-[40%] xl:min-w-[30%]">
                    {/* Logo */}
                    <span className='bg-blue-500 p-3 rounded-md'>
                        <FaArrowTrendUp size={20} color='#fff' />
                    </span>

                    <div className="text-[#000] text-lg font-bold text-center pt-5">Welcome Back</div>
                    <div className="text-[#000] text-sm text-center pb-5">Sign in to your account to continue</div>

                    <form onSubmit={handleSignIn} className="flex flex-col items-center justify-start gap-4 w-full">
                        <TextInputComp label="Email" type="email" placeholder="Enter email" IconData={MailIcon} />
                        <TextInputComp label="Password" type="password" placeholder="Enter Password" IconData={LockIcon} showPasswordToggle={true} />

                        <Button
                        type="submit"
                        disabled={isLoading}
                        className="text-[#fff] bg-blue-500 w-full hover:bg-blue-600"
                        >
                            {isLoading ? 'Signing In...' : 'Login'}
                        </Button>
                    </form>

                    <div className="border-[0.4px] border-[#00000014] w-full my-5"></div>

                    <div className="text-[#000] text-sm text-center pb-5">
                        Don&apos;t have an account?
                        <span className="text-blue-500 cursor-pointer" onClick={() => {window.location.href = '/screens/auth/signup'}}> Sign Up</span>
                    </div>
                </div>
        </div>
    )
}