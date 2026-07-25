import {Route, BrowserRouter as Router , Routes } from "react-router-dom";
import SideBar from "./components/SideBar";
import MainContent from "./components/MainContent"
import ProductPage from "./components/ProductPage";
import TopSellers from "./components/TopSellers";
import PopularBlogs from "./components/PopularBlogs";

export default function App  ()  {
  return <Router>
    <div className="flex h-screen">
      <SideBar/>


      <div className="rounded w-full flex justify-between flex-wrap">
        <Routes>
          <Route path="/" element={<MainContent/>}/>
          <Route path="/Product/:id" element={<ProductPage/>}/>
        </Routes>

        <div>
          <TopSellers/>
          <PopularBlogs/>
        </div>
      </div>
      </div>
  </Router>
    
  
}
