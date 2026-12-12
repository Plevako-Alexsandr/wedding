
import { HooksProvider } from "./providers/HooksProvider"
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "@/pages/Home";
import NotFound from "@/pages/NotFound";
import Auth from "@/pages/Auth";
import Register from "@/pages/Register";
import Layout from "./layout";

import "@/app/styles"

function App() {

  return (

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
  )

}

export default App;
