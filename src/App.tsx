import { SmoothScroll } from './components/SmoothScroll';
import { ScrollReveal } from './components/ScrollReveal';
import { SignatureDayEscapes } from './components/SignatureDayEscapes';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <SmoothScroll>
      <ScrollReveal>
        <div className="relative">
          {/* Signature Day Escapes - Private Day Tours Main Page */}
          <SignatureDayEscapes />
          
          {/* Footer */}
          <Footer />
        </div>
      </ScrollReveal>
    </SmoothScroll>
  );
}