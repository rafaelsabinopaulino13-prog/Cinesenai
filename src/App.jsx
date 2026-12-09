import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Home } from "./pages/Home";
import { Rodape } from "./components/Rodape"
import DetalheFilme from "./pages/DetalheFilme"
import Login from "./pages/Login";
import { authprovider } from "./context/AuthContext";

function App() {

  return (
    <BrowserRouter>
    <authprovider>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/filmes/:id" element={<DetalheFilme />} />
        <Route path="*" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/"
      </Routes>

      <Rodape />
     </authprovider>
    </BrowserRouter>
  );
}

export default App;