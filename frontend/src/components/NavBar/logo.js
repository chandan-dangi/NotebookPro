import { FileText } from "lucide-react";
import Link from "next/link";
import React from "react";

export const Logo = () => {
  return (
    <Link href="/" className="flex items-center gap-3 cursor-pointer">
      <div className="p-2 bg-blue-600 rounded-xl">
        <FileText className={`text-white size-8 md:size-14`} />
      </div>
      <h1 className=" text-[1.5rem] md:text-[3rem] font-bold">
        Notebook<span className="text-blue-600">Pro</span>
      </h1>
    </Link>
  );
};

export default Logo;
