import { HashRouter, Routes, Route } from 'react-router'

import "./App.css"

import pages from "./data/pages.json";

import Navbar from "./components/Navbar/Nav";
import Footer from "./components/Footer/Footer"
import Home from "./pages/Home";
import Research from "./pages/Research";
import About from "./pages/About"

export default function App() {

  let page_dict = {};
  pages.forEach((page) => {
    page_dict[page.title] = page;
  })


  return (
    <HashRouter>
      <Navbar pages = {pages}></Navbar>
      <Routes>
        <Route path="/" element={<div className="page"><Home content={page_dict["Home"]}/></div>} />
        <Route path="/about" element={<div className="page"><About content={page_dict["About"]}/></div>} />
        <Route path="/research" element={<div className="page"><Research content={page_dict["Research"]}/></div>}/>
      </Routes>
      <Footer></Footer>
    </HashRouter>
  )
}