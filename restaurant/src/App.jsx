import './App.css'
import Header from "./components/Header";  // استيراد مكون Header
import Background from "./components/Background"; 
import Services from "./components/Services"
import Aboutus from "./components/Aboutus"
import Gallery from './components/Gallery';
import Menu from './components/Menu';
import ChefSection from "./components/ChefSection";
import BookTable from './components/BookTable';
import TopReviews from './components/TopReviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Infochef from './components/Infochef';
import ListMenu from "./components/ListMenu";
import MoreReviews from "./components/MoreReviews";


import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


function App() {
  return (
    <Router>
      <div>
        <Routes>
          <Route path="/" element={
            <>
              <Background />
              <Header />

              <Services/>
              <Aboutus/>
              <Gallery/>
              <Menu/>
              <ChefSection />
              <BookTable/>
              <TopReviews />
              <Contact/>
              <Footer />

            </>
          } />
          <Route path="/infochef" element={<Infochef />} />
          <Route path="/ListMenu" element={<ListMenu />} />
          <Route path="/MoreReviews" element={<MoreReviews />} />

        </Routes>
      </div>
    </Router>
  );
}

export default App
