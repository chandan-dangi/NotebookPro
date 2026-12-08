import { LogIn, UserPlus } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const AuthButton = () => {
  return (
    <div className="flex items-center gap-4">
          <Link href="/login">
            <button className="flex items-center gap-2 text-[1rem] font-medium px-2 py-1 border rounded-lg hover:bg-gray-50 cursor-pointer md:text-[1.5rem] md:px-4 md:py-2 ">
              <LogIn size={20} />
              Login
            </button>
          </Link>
          <Link href="/signup">
            <button className="flex items-center gap-2 text-[1rem] font-medium px-2 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer md:text-[1.5rem] md:px-4 md:py-2">
              <UserPlus size={20} />
              Signup
            </button>
          </Link>
        </div>
  )
}

export default AuthButton
