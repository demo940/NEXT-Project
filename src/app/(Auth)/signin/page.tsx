"use client"
import Button from "@/src/components/button"
import Link from "next/link"

const SignIn = () => {

  const handleClick = ()=>{
    console.log("User submit the form")
  }
  return (
    <>
      <div className="w-full h-screen px-6 py-12 lg:px-8 flex flex-col justify-center items-center bg-gray-900">
        
        <div className="sm:w-full sm:max-w-auto my-4">
          <h2 className="text-center text-2xl/9 font-bold tracking-tight text-white">Sign in to your Account</h2>
        </div>

        <div className="mt-5 sm:mx-auto sm:w-full sm:max-w-sm">
          <form method="Post">
            <div className=" mt-2 block text-sm/6 font-medium text-gray-100">
              <label className="mt-2">Email address</label>
              <input name="email" className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" />
            </div>

            <div className="mt-2 block text-sm/6 font-medium text-gray-100">
              <label className="mt-2">Password</label>
              <input type="password" name="passwors" className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" />
            </div>

            <div className="mt-4">
            <Button label="Sign In"/>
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
