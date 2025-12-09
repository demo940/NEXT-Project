"use client"
import Button from "@/src/components/button"
import { useSignInMutation } from "@/src/store/api/authApi";
import Link from "next/link"
import { useRouter } from "next/navigation";
import { ChangeEvent, useState } from "react";
import toast from "react-hot-toast";


interface UserAuth {
  email: string;
  password: string;
}

const SignIn = () => {

   const [userAuthVal, setUserAuthValue] = useState<UserAuth>({
    email: "",
    password: ""
  });

  const [SignIn, { isLoading, data, error }] = useSignInMutation();
  const router = useRouter()

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const key = e.target.name as keyof UserAuth;
    const value = e.target.value;
    setUserAuthValue(prev => ({
      ...prev,
      [key]: value
    }));
  };

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    const result = await SignIn(userAuthVal).unwrap(); 
    toast.success("Login Successfully 🎉");

    router.push("/profile");

  } catch (error: any) {
    const message = error?.data?.error|| "Signup failed. Please try again.";

    toast.error(message);
  }
};

  return (
    <>
      <div className="w-full h-screen px-6 py-12 lg:px-8 flex flex-col justify-center items-center bg-gray-900">
        
        <div className="sm:w-full sm:max-w-auto my-4">
          <h2 className="text-center text-2xl/9 font-bold tracking-tight text-white">Sign in to your Account</h2>
        </div>

        <div className="mt-5 sm:mx-auto sm:w-full sm:max-w-sm">
          <form method="Post" onSubmit={handleSubmit}>
            <div className=" mt-2 block text-sm/6 font-medium text-gray-100">
              <label className="mt-2">Email address</label>
              <input 
              name="email" 
              className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" 
              onChange={handleChange}
              />
            </div>

            <div className="mt-2 block text-sm/6 font-medium text-gray-100">
              <label className="mt-2">Password</label>
              <input
              type="password" 
              name="password" 
              onChange={handleChange}
              className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" 
              />
              
            </div>

            <div className="mt-4">
            <Button label="Sign In" disabled={isLoading}/>
            </div>
          </form>

           <p className="mt-4 text-center text-sm text-gray-300">
            Don't have an account?{" "}
            <Link href="/signUp" className="text-indigo-400 hover:underline">
              SignUp
            </Link>
          </p>
        </div>

      </div>
    </>
  )
}

export default SignIn
