

import LoginFormZod from "../_components/LoginFormZod";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-7xl bg-white rounded-2xl overflow-hidden shadow-xl grid md:grid-cols-2 min-h-[600px] lg:min-h-[700px]">
        {/* Left Side - Hero Section */}
         <div className="bg-gradient-to-br from-[#FF8C42] via-[#FFA766] to-[#FFC28B] flex flex-col items-center justify-center p-8 md:p-12 lg:p-16 relative overflow-hidden">
          {/* Subtle Pattern Overlay */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-40 h-40 border border-white/20 rounded-full"></div>
            <div className="absolute bottom-10 right-10 w-60 h-60 border border-white/20 rounded-full"></div>
            <div className="absolute top-1/2 left-1/4 w-32 h-32 border border-white/20 rounded-full"></div>
          </div>

          <div className="relative z-10 flex flex-col items-center justify-center text-center space-y-8 max-w-md">
            {/* Logo */}
            <img
              src="/images/logo.png"
              alt="Sajilo Stay"
              className="w-full max-w-[200px] md:max-w-[250px] lg:max-w-[300px] object-contain drop-shadow-2xl"
            />

            {/* Hero Content */}
            <div className="space-y-4">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight">
                Find Your Perfect Stay
              </h1>
              <p className="text-white/90 text-base md:text-lg font-medium">
                Discover beautiful properties across Nepal with ease
              </p>
            </div>

            {/* Stats/Features */}
            <div className="grid grid-cols-2 gap-6 pt-4 w-full max-w-xs">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white">
                  Local Stays
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white"> Trusted Hosts
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="bg-white flex items-center justify-center p-8 md:p-12 lg:p-16">
          <div className="w-full max-w-md">
            <LoginFormZod />
          </div>
        </div>
      </div>
    </div>
  );
}



