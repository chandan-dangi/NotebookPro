export const Footer = () => {
  return (
    <footer className="border-t border-gray-800 mt-auto bg-gray-900">
      <div className="w-full mx-auto px-[5rem] py-8 flex flex-col md:flex-row justify-between items-center ">
        
        {/* Left Side: Brand & Copyright */}
        <div className="text-center md:text-left space-y-2">
          <h3 className="text-[1.8rem] font-semibold text-white tracking-tight">
            NotebookPro © 2026
          </h3>
          <p className="text-[1.3rem] text-gray-400">
           Notebook Inc. Precision focused writing.
          </p>
        </div>

        {/* Right Side: Links */}
        <div className="flex gap-8">
          <a 
            href="#" 
            className="text-[1.4rem] text-gray-400 hover:text-white transition-colors duration-300"
          >
            Privacy
          </a>
          <a 
            href="#" 
            className="text-[1.4rem] text-gray-400 hover:text-white transition-colors duration-300"
          >
            Terms
          </a>
          <a 
            href="#" 
            className="text-[1.4rem] text-gray-400 hover:text-white transition-colors duration-300"
          >
            Support
          </a>
        </div>
        
      </div>
    </footer>
  );
}