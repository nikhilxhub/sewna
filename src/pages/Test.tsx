import { Logo } from '@/components/logo';
import { useState, type ChangeEvent,  type MouseEvent } from 'react';



export default function TestCarousel() {
  const [email, setEmail] = useState('');

  return (

    <div className="h-screen w-screen flex items-center justify-center bg-white font-[Inter,sans-serif] p-4">

      <header className="absolute top-0 left-0 right-0 z-20 p-4 md:p-6">
        <a
          href="/"
          className="focus:outline-none"
          onClick={(e: MouseEvent<HTMLAnchorElement>) => {
            e.preventDefault();
            // Your navigation logic
          }}
        >
          <Logo />
        </a>
      </header>

      <div className="flex-1 flex items-center justify-center">
        <div className="max-w-2xl w-full mx-auto text-center transform transition-all duration-700">

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-8 leading-tight">
            <div>You want the <span style={{ color: "rgb(0, 182, 127)" }}>best</span>,</div>
            <div>you gotta wait for the <span style={{ letterSpacing: "-0.02em" }}>best!</span></div>
          </h1>

          <p className="text-lg sm:text-xl text-gray-600 leading-relaxed mb-8">
            Give us just <span className="font-bold text-black">two weeks</span> to fully onboard the amazing designers <br />
            who will listen and understand your vision.
          </p>

          <form className="max-w-md mx-auto mb-6">

            <div className="mb-4">
              <input
                placeholder="Enter your gemail"

                className="w-full px-4 py-3 border-2 focus:outline-none text-base transition-all duration-200 border-gray-200 focus:border-[#00b67f] focus:ring-2 focus:ring-[#00b67f]/30 rounded-lg"
                type="email"
                value={email}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
              />
            </div>

            <div className="mb-4">
              <textarea
                placeholder="Tell us a bit about your project (optional)"

                className="w-full px-4 py-3 border-2 focus:outline-none text-base transition-all duration-200 border-gray-200 focus:border-[#00b67f] focus:ring-2 focus:ring-[#00b67f]/30 rounded-lg"
                rows={3}
              />
            </div>

            <button
              type="submit"

              className="w-full px-8 py-3 font-medium text-base transition-all duration-200 bg-black hover:bg-gray-800 text-white disabled:opacity-50 disabled:cursor-not-allowed rounded-md"


              disabled={email.trim() === ''}
            >
              Notify me when ready
            </button>
          </form>

          <div className="flex items-center justify-center gap-4 text-sm text-gray-500">

            <a href="#" className="hover:text-black transition-colors duration-200 font-medium">
              ← Go back
            </a>
          </div>
        </div>
      </div>

    </div>
  );
}