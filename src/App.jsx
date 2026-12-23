import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import Rootlayout from "./components/layouts/Rootlayout";
import Error from "./components/common/error/Error";
import SignupIndex from "./pages/signup/SignupIndex";
import HomeIndex from "./pages/home/HomeIndex";
import AboutIndex from "./pages/about/AboutIndex";
import FaqIndex from "./pages/faq/FaqIndex";
import DashIndex from "./pages/dash/DashIndex";
import ServiceIndex from "./pages/services/ServiceIndex";
import ServiceDtlsIndex from "./pages/servicedetails/ServiceDtlsIndex";
import PortfolioIndex from "./pages/portfolio/PortfolioIndex";
import PriceIndex from "./pages/prices/PriceIndex";
import BlogIndex from "./pages/blog/BlogIndex";
import BlogdtlsIndex from "./pages/blogdetails/BlogdtlsIndex";
import ContactIndex from "./pages/contact/ContactIndex";

function App() {

const router = createBrowserRouter(
createRoutesFromElements(
  <>
    <Route element={<Rootlayout/>}>
      <Route path="/signup" element={<SignupIndex/>}></Route>
      <Route path="/" element={<HomeIndex/>}></Route>
      <Route path="/about" element={<AboutIndex/>}></Route>
      <Route path="/service" element={<ServiceIndex/>}></Route>
      <Route path="/service/:id" element={<ServiceDtlsIndex/>}></Route>
      <Route path="/faq" element={<FaqIndex/>}></Route>
      <Route path="/dashpage" element={<DashIndex/>}></Route>
      <Route path="/portfolio" element={<PortfolioIndex/>}></Route>
      <Route path="/page" element={<PriceIndex/>}></Route>
      <Route path="/blog" element={<BlogIndex/>}></Route>
      <Route path="/blog/:id" element={<BlogdtlsIndex/>}></Route>
      <Route path="/contact" element={<ContactIndex/>}></Route>
    </Route>
    <Route path="*" element={<Error/>}></Route>
  </>
));

  return (<RouterProvider router={router} />)
}

export default App
