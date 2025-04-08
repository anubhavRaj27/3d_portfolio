import { BrowserRouter} from "react-router-dom";
import { About, Contact, Experience, Feedbacks, Hero, Navbar, Tech, Works, StarsCanvas} from "./components"
import CustomCursor from "./components/CustomCursor";
import { MobileProvider,useMobile } from "./components/context/MobileContext";

const AppContent = () => {
  const { isMobile } = useMobile();

  return (
    <div className="relative z-0 bg-primary">
      {!isMobile && <CustomCursor />}
      <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
        <Navbar />
        <Hero />
      </div>
      <About />
      <Experience />
      <Tech />
      <Works />
      <div className="relative z-0">
        <Contact />
        <StarsCanvas />
      </div>
    </div>
  );
};

const App = () => (
  <BrowserRouter>
    <MobileProvider>
      <AppContent />
    </MobileProvider>
  </BrowserRouter>
);

export default App;
