"use client";
import PageHeader from "@/app/components/PageHeader";
import { moonblossom } from "@/app/fonts";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

const Checkout = () => {
  const searchParams = useSearchParams();

  const email = searchParams.get("email");

  return (
    <main
      className={`${moonblossom.className} flex min-h-screen flex-col items-center`}
    >
      <div className="relative flex flex-col place-items-center pt-10 md:pt-30">
        <PageHeader />
        <div className="mb-10 flex w-full max-w-md flex-col gap-3 items-center justify-center rounded-xl border-2 border-pink-200 bg-orange-100 p-10 shadow-pink">
          <h1 className="text-4xl font-bold">Thank You!</h1>
          <h2 className="text-2xl font-bold text-center mb-3">
            A download code has been sent to:
          </h2>
          <h2 className="text-xl font-bold bg-green-200 p-3 rounded-md text-white mb-5">
            {email}
          </h2>
          <Link
            className="rounded-lg border-2 border-pink-200 bg-orange-100 p-3 text-xl text-gray-500 shadow-pinkSmall"
            href="/"
          >
            Back to shop
          </Link>
        </div>
      </div>
    </main>
  );
};

export default Checkout;
