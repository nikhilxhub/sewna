
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Welcome from './pages/Welcome';
import NotFound from './pages/NotFound';
import TestCarousel from './pages/Test';

function App() {
  

  return (
    <>
     <BrowserRouter>
          <Routes>
            <Route path="/" element={<Welcome />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
            <Route path="/test" element={<TestCarousel />} />
          </Routes>
        </BrowserRouter>
    </>
  )
}

export default App
