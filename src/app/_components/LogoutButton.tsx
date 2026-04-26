"use client";
import React from "react";
import { logoutAction } from "../actions/auth";
import { redirect, useRouter } from "next/navigation";

const LogoutButton = () => {
  const router = useRouter();
  const handleLogout = async () => {
    try {
      await logoutAction();
      //incase redirect doesn't work in server action
      // redirect("/login");
      router.push("/login");
      router.refresh();
    } catch (error) {
      console.log("Logout failed: ", error);
    }
  };
  return (
    <button
      className="cursor-pointer px-4 py-2 rounded-md bg-red-500 hover:bg-red-600 text-white transition-colors"
      onClick={handleLogout}
    >
      Logout
    </button>
  );
};

export default LogoutButton;
