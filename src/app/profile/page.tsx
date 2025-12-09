"use client";
import Button from "@/src/components/button";
import { useProfileQuery, useLogOutMutation } from "@/src/store/api/authApi";
import React from "react";
import { ImProfile } from "react-icons/im";
import toast from 'react-hot-toast';
import Loading from "@/src/components/loading";
import { useRouter } from "next/navigation";

const UserProfile: React.FC = () => {

  const { data: user, isLoading, error } = useProfileQuery();
  const [LogOut, { isLoading: logoutLoading, error: logoutError }] = useLogOutMutation();
  const router = useRouter();

const handleLogOut = async () => {
  try {
    await LogOut().unwrap(); 
    toast.success("Logged out successfully!");
    router.push("/signin");
  } catch (error: any) {
   
    let message = "Error occurs while logging out";

    if ('data' in error) {
      message = (error.data as any)?.error || message;
    }

    toast.error(message);
  }
};

  if (error) return toast.error("Error occurs while loading the Profile");;

  return (
    <>
    
    <div className="max-w-sm mx-auto bg-white shadow-lg rounded-xl overflow-hidden p-6 flex flex-col items-center space-y-4">
  
      <ImProfile className="w-24 h-24 rounded-full object-cover text-gray-400" />

      { isLoading &&<Loading/>}
      <div className="text-center">
        <h2 className="text-xl font-semibold text-gray-800">
          { "John Doe"}
        </h2>
        <p className="text-gray-500">{user?.email || "johndoe@example.com"}</p>
        <p className="text-gray-400 text-sm">Role: {"Member"}</p>
      </div>
      
      <div className="flex justify-around w-full text-center mt-2">
        <div>
          <p className="font-bold text-gray-800">150</p>
          <p className="text-gray-400 text-sm">Posts</p>
        </div>
        <div>
          <p className="font-bold text-gray-800">2.3K</p>
          <p className="text-gray-400 text-sm">Followers</p>
        </div>
        <div>
          <p className="font-bold text-gray-800">180</p>
          <p className="text-gray-400 text-sm">Following</p>
        </div>
      </div>

      <div className="flex space-x-2">
        <Button disabled={logoutLoading} label="Logout" onClick={handleLogOut} />
      </div>
    </div>
    </>
  );
};

export default UserProfile;
