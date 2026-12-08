"use client";
import Logo from "./logo";
import AuthButton from "./auth-button";
import { usePathname } from "next/navigation";
import MenuButton from "./menu-button";

export const NavBar = () => {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div className=" mx-auto px-2 py-4 flex justify-between items-center md:px-6 ">
        {/* Logo */}
        <Logo />

        {/* Auth & Menu */}
        {pathname === "/" ? <AuthButton /> : <MenuButton />}
      </div>
    </nav>
  );
};
