import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { SingleProduct } from "./Pages/SingleProducts";


const App = () => {
  return (

    <BrowserRouter>
        <Routes>
                  <Route path="/getAllProducts" element={<SingleProduct/>}/>
        </Routes>
    </BrowserRouter>
  )
}

export default App
