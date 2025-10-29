"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";

export default function SuccessScreen() {
  const router = useRouter();

  const handleBackToLogin = () => {
    router.push("/admin/auth/login");
  };

  return (
<>
    <div className="absolute inset-0 -z-[1]">
             <Image
               src="/images/background.png"
               alt="Background"
               fill
               className="object-cover"
               priority
               sizes="100vw"
             />
             
           </div>
    <div className="bg-white rounded-2xl  p-4 sm:p-6 md:p-8 text-center border border-gray-200/50  w-full max-w-md mx-auto">
       
      <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">
        Password Updated!
      </h2>
      <p className="text-sm sm:text-base text-gray-600 mb-6">
        Your password has been changed successfully. You're now protected with your new credentials.
      </p>
      <button
        onClick={handleBackToLogin}
        className="w-full bg-cyan-500 hover:bg-cyan-600 text-black py-2 sm:py-2.5 rounded-lg font-medium transition"
      >
        Back to Login
      </button>
    </div>
 </>
  );
}
