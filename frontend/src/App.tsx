import { Route, Routes } from 'react-router-dom';
import Home from './pages/home';
import Login from './pages/login';
import Register from './pages/register';
import NotFound from './pages/not-found';
import Header from './components/header';
import PetPage from './pages/pet';
import TodosAnimais from './pages/all-pets';
import Usuario from './pages/usuario';
import { UsuarioLogadoProvider } from './contexts/contextAuth';
import Footer from './components/footer';

function App() {
  return (
    <UsuarioLogadoProvider>
      <Header />
      <Routes>
        <Route path="*" element={<NotFound />} />
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/usuario" element={<Usuario />} />
        <Route path="/pet/:id" element={<PetPage />} />
        <Route path="/allpets" element={<TodosAnimais />} />
      </Routes>
      <Footer />
    </UsuarioLogadoProvider>
  );
}

export default App;
