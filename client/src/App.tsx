import { Routes, Route, Link } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ScrollToTop } from './components/ScrollToTop';
import Home from './pages/Home';
import Accommodation from './pages/Accommodation';
import Restaurant from './pages/Restaurant';
import Bar from './pages/Bar';
import About from './pages/About';
import Contact from './pages/Contact';

function NotFound() {
  return (
    <section className="max-w-4xl mx-auto px-4 py-24 text-center">
      <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Page not found</p>
      <h1 className="font-serif text-4xl text-navy">404</h1>
      <p className="mt-4 text-charcoal/70">
        The page you are looking for does not exist or has moved.
      </p>
      <Link to="/" className="btn-outline mt-8 inline-flex">Back Home</Link>
    </section>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/accommodation" element={<Accommodation />} />
          <Route path="/restaurant" element={<Restaurant />} />
          <Route path="/bar" element={<Bar />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}