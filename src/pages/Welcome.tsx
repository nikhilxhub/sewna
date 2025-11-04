
import { Logo } from "@/components/logo";
import { Carousel_002 } from "@/components/ui/skiper-ui/skiper48";
import  { useState, useEffect, type FC } from "react";
import { useNavigate } from "react-router-dom";


const useDecrypter = (
  text: string,
  speed: number,
  maxIterations: number,
  characters: string
): string => {
  const [decryptedText, setDecryptedText] = useState(text);

  useEffect(() => {
   
    let initialScrambled = text
      .split("")
      .map(char => {
        if (char === " ") return " ";
        return characters[Math.floor(Math.random() * characters.length)];
      })
      .join("");
    setDecryptedText(initialScrambled);

    const charList = characters || "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";
    let iteration = 0;

    const interval = setInterval(() => {
      setDecryptedText(
        text
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            
            if (index < iteration) {
              return text[index];
            }

            
            return charList[Math.floor(Math.random() * charList.length)];
          })
          .join("")
      );

 
      if (iteration >= text.length) {
        clearInterval(interval);
        setDecryptedText(text);
      }

      iteration += 1 / (maxIterations / text.length); 

    }, speed);

    return () => clearInterval(interval);
  }, [text, speed, maxIterations, characters]); 
  return decryptedText;
};
interface DecryptedTextProps {
  text: string;
  speed?: number;
  maxIterations?: number;
  characters?: string;
  className?: string;
  parentClassName?: string;
  encryptedClassName?: string;
}

const DecryptedText: FC<DecryptedTextProps> = ({
  text,
  speed = 100,
  maxIterations = 20,
  characters = "ABCD1234!?",
  className = "", // revealed
  parentClassName = "", // all-letters
  encryptedClassName = "" // encrypted
}) => {
  const decrypted = useDecrypter(text, speed, maxIterations, characters);

  return (
    <span className={parentClassName}>
      {decrypted.split("").map((char, i) => (
        <span key={i} className={decrypted[i] === text[i] ? className : encryptedClassName}>
          {char}
        </span>
      ))}
    </span>
  );
};





interface DesignerPanelProps {
  isHovered: boolean;
}
const DesignerPanel: FC<DesignerPanelProps>  = ({ isHovered }) => {

  const navigate = useNavigate(); // ✅ Correct hook usage
  return (


    <div
      className="flex-1 bg-black text-white p-8 md:p-12 relative overflow-hidden flex items-center justify-center min-h-[50vh] md:min-h-screen group cursor-pointer transition-all duration-700 ease-out"
    // onMouseEnter={() => setHover("designer")}
    // onMouseLeave={() => setHover(null)}
    >
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 ease-out"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1200&q=60)",
          transform: isHovered ? "scale(1.05)" : "scale(1)",
          filter: "brightness(0.6) saturate(0.8)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent transition-opacity duration-300" />
      <div className="relative z-10 w-full max-w-lg text-center font-edu">
        <button onClick={() => navigate("/test")} className="text-3xl sm:text-4xl md:text-5xl  drop-shadow-lg transition-transform duration-300 transform group-hover:scale-105 font-edu">
          I need a <DecryptedText
            text="designer"
            speed={100}
            maxIterations={20}
            characters="ABCD1234!?"
            className="revealed"
            parentClassName="all-letters"
            encryptedClassName="encrypted"
          />
        </button>
      </div>
    </div>

  );
};

const ClientPanel: FC = () => {


  const images = [
    {
      src: "https://static.vecteezy.com/system/resources/previews/023/273/518/large_2x/fashion-design-sketch-created-with-generative-ai-photo.jpg",
      alt: "Brand Identity",
    },
    {
      src: "https://img.freepik.com/premium-photo/fashion-design-sketch-created-with-generative-ai_916303-349.jpg",
      alt: "Podcast Design",
    },
    {
      src: "https://img.freepik.com/premium-photo/fashion-design-sketch-created-with-generative-ai_916303-349.jpg",
      alt: "Marketing Creatives",
    },
  ];

  return (
    <div
      className="flex-1 bg-white text-black p-8 md:p-12 relative overflow-hidden flex items-center justify-center min-h-[50vh] md:min-h-screen group cursor-pointer transition-all duration-700 ease-out"
    // onMouseEnter={() => setHover("client")}
    // onMouseLeave={() => setHover(null)}
    >
      {/* Carousel behind the text */}
      <div className="absolute inset-0 flex items-center justify-center z-10 opacity-80">
        <Carousel_002
          images={images}
          showPagination={true}
          showNavigation={false}
          loop={true}
          autoplay={true} 
          spaceBetween={40}
        />
      </div>

      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-white/50 group-hover:bg-white/30 transition-opacity duration-300 z-20" />

      {/* Foreground text/button */}
      <div className="relative z-30 w-full max-w-lg text-center">
        {/* <span className="text-3xl sm:text-4xl md:text-5xl inline-block align-middle p-4 rounded-md shadow-md transition-transform duration-300 transform group-hover:scale-105 leading-tight font-poppins">
          I am a designer
        </span> */}
        <span
  className="text-3xl sm:text-4xl md:text-5xl font-semibold text-gray-800 transition-transform duration-300 transform group-hover:scale-105 leading-tight font-mono drop-shadow-[0_2px_6px_rgba(0,0,0,0.3)]"
>
  I am a designer
</span>


      </div>
    </div>
  );
};

interface DesignerContactPageProps {
  onBack: () => void;
}
const DesignerContactPage: FC<DesignerContactPageProps> = ({ onBack }) => (
  <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-8 font-[Inter,sans-serif]">
    <header className="absolute top-0 left-0 right-0 z-20 p-6 md:p-8">
     
      <a
        href="#"
        className="focus:outline-none"
        onClick={(e) => {
          e.preventDefault();
          onBack();
        }}
      >
        <Logo /> 
      </a>
    </header>
    <div className="text-center bg-white p-12 rounded-lg shadow-xl max-w-lg w-full">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Let's Work Together</h1>
      <p className="text-lg text-gray-600 mb-8">
        This is where your contact form or project details page will go.
      </p>
      <button
        onClick={onBack}
        className="px-6 py-3 bg-[#00b67f] text-white font-semibold rounded-lg shadow-md hover:bg-[#00a070] transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[#00b67f] focus:ring-opacity-50"
      >
        Back to Home
      </button>
    </div>
  </div>
);



const App = () => {
  const [hover ] = useState(null);
  const [page, setPage] = useState('home'); // 'home' or 'contact'


  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Poppins:wght@400;500;600;700&family=Pacifico&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);

    // Add custom styles for the gradient text
    const style = document.createElement('style');
    style.innerHTML = `
      .gradient-text {
        background: linear-gradient(45deg, #00b67f, #007a55);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        text-fill-color: transparent;
      }
      // .font-edu {
      //   font-family: 'Poppins', sans-serif; /* Using Poppins as a fallback */
      // }
    `;
    document.head.appendChild(style);

  }, []);


  if (page === 'contact') {
    return <DesignerContactPage onBack={() => setPage('home')} />;
  }

  return (
    <div className="min-h-screen bg-white font-[Inter,sans-serif]">
      <header className="absolute top-0 left-0 right-0 z-20 p-6 md:p-8 z-[60]">
        <a href="#" onClick={(e) => { e.preventDefault(); setPage('home') }} className="focus:outline-none">
          <Logo />
        </a>
      </header>

      <div className="flex flex-col md:flex-row min-h-screen">
        <ClientPanel  />
        <DesignerPanel isHovered={hover === "designer"} />
      </div>
    </div>
  );
};

export default App;
