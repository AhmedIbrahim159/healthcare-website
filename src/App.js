import logo from "./logo.svg";
import "./App.css";
import Navbr from "./components/Nav/Nav";
import Home from "./Pages/Home";
import Footer from "./Footer/Footer";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Outlet,
  Route,
  RouterProvider,
} from "react-router-dom";
import Layout from "./Layout/Layout";
import Contact from "./Pages/Contact";
import About from "./Pages/Aboutus";
import Team from "./Pages/Ourteam";
import Faq from "./Pages/Faq";
import Book from "./Pages/Book";
import Serv from "./Pages/Serv";
import Servdeta from "./Pages/Servdeta";
import Blog from "./Pages/Blog";
import Blogdeta from "./Pages/Blogdeta";
const routs = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route path="/" element={<Home />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/aboutus" element={<About />} />
      <Route path="/team" element={<Team />} />
      <Route path="/faq" element={<Faq />} />
      <Route path="/book" element={<Book />} />
      <Route path="/serv" element={<Serv />} />
      <Route path="/servdeta" element={<Servdeta />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blogdeta" element={<Blogdeta />} />
    </Route>
  )
);

function App() {
  return (
    <>
      <RouterProvider router={routs} />
      {/* <Navbr />
      <Home />
      <Footer /> */}
    </>
  );
}

export default App;
