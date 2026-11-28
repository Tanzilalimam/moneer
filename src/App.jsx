import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import Rootlayout from "./components/layouts/Rootlayout";
import Error from "./components/common/error/Error";
import HomeIndex from "./pages/home/HomeIndex";
import AboutIndex from "./pages/about/AboutIndex";


function App() {

const router = createBrowserRouter(
createRoutesFromElements(
  <>
    <Route element={<Rootlayout/>}>
      <Route path="/" element={<HomeIndex/>}></Route>
      <Route path="/about" element={<AboutIndex/>}></Route>
    </Route>
    <Route path="*" element={<Error/>}></Route>
  </>
));

  return (<RouterProvider router={router} />)
}

export default App
