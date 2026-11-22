import { Link, useNavigate } from "react-router-dom";

export function Header() {
    const navigate = useNavigate();

    function logout() {
        localStorage.removeItem("token")
        localStorage.removeItem("usuario")
        navigate("/login")
    }

    return (
        <div className="page-header">
            <h1>Marmitaria</h1>

            <nav className="nav">
                <Link to="/">Marmitas</Link>
                <Link to="/bebidas">Bebidas</Link>
                <Link to="/categorias">Categorias</Link>
                <Link to="/pedidos">Pedidos</Link>
                <Link to="/perfil">Meu perfil</Link>
                <button onClick={logout}>Sair</button>
            </nav>
        </div>
    )
}
