import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './Marmitaria.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import { NotFoundPage } from './pages/NotFound.tsx'
import { LoginPage } from './pages/LoginPage.tsx'
import { CadastroPage } from './pages/CadastroPage.tsx'
import { PerfilPage } from './pages/PerfilPage.tsx'
import { CategoriaListPage } from './pages/CategoriaListPage.tsx'
import { CategoriaFormPage } from './pages/CategoriaFormPage.tsx'
import { MarmitaListPage } from './pages/MarmitaListPage.tsx'
import { MarmitaFormPage } from './pages/MarmitaFormPage.tsx'
import { BebidaListPage } from './pages/BebidaListPage.tsx'
import { BebidaFormPage } from './pages/BebidaFormPage.tsx'
import { PedidoListPage } from './pages/PedidoListPage.tsx'
import { PedidoFormPage } from './pages/PedidoFormPage.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <div className='page-content'>

        <Routes>
          <Route path='/' element={<MarmitaListPage />} />
          <Route path='/marmitas/cadastro' element={<MarmitaFormPage />} />
          <Route path='/marmitas/:id/editar' element={<MarmitaFormPage />} />
          <Route path='/bebidas' element={<BebidaListPage />} />
          <Route path='/bebidas/cadastro' element={<BebidaFormPage />} />
          <Route path='/bebidas/:id/editar' element={<BebidaFormPage />} />
          <Route path='/categorias' element={<CategoriaListPage />} />
          <Route path='/categorias/cadastro' element={<CategoriaFormPage />} />
          <Route path='/categorias/:id/editar' element={<CategoriaFormPage />} />
          <Route path='/pedidos' element={<PedidoListPage />} />
          <Route path='/pedidos/cadastro' element={<PedidoFormPage />} />
          <Route path='/pedidos/:id/editar' element={<PedidoFormPage />} />
          <Route path='/perfil' element={<PerfilPage />} />
          <Route path='/login' element={<LoginPage />} />
          <Route path='/cadastro' element={<CadastroPage />} />
          <Route path='*' element={<NotFoundPage />} />
        </Routes>

        <ToastContainer />
      </div>
    </BrowserRouter>
  </StrictMode>,
)
