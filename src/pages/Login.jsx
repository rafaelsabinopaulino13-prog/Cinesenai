Login.jsx:

import { Link,usenavigate } from 'react-router-dom';
import './Login.css';
import { useState } from 'react';
import { api } from "../services/api";
import { useAuth } from '../Context/AuthContext';

export const Login = () => {
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");

    const [erro, setErro] = useState("")

    const { login } = useAuth();

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        // Evita que a pagina recarregue
        e.preventDefault();

        if (!email || !senha) {
            setErro("Informe o email e a senha!")
            return;
        }

        try {
           const dados = await api.auth.login(email, senha) login(dados)
           navigate("/")
        } catch (err) {
            setErro(err.Message)
        }

    };

    return (
        <div className="auth-container">
            <div className="auth-card glass">
                <div className="auth-header">
                    <div className="auth-logo">Cine<span>Senai</span></div>
                    <p className="login-subtitle">Acesse sua conta</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="email">E-mail</label>
                        <input id="email" type="email" className="form-control"
                            value={email} onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>


<p style={{ color: '#f87171', marginBottom: '1rem' }}>{erro}</p>

                    <div className="form-group">
                        <label htmlFor="senha">Senha</label>
                        <input id="senha" type="password" className="form-control"
                            value={senha} onChange={(e) => setSenha(e.target.value)}
                        />
                    </div>

                    <button type="submit" className="btn btn-primary login-submit-btn">Entrar</button>
                </form>

                <div className="auth-toggle">
                    Não tem uma conta? <Link to="/cadastro">Cadastre-se</Link>
                </div>
            </div>
        </div>
    );
};

export default Login;




-------------------------------------------------------------
Login.css

/* ============================================================
   Login.css: estilos da página de login e cadastro
   ============================================================ */

.login-subtitle {
    color: var(--text-secondary);
    font-size: 0.9rem;
}

.login-submit-btn {
    width: 100%;
    margin-top: 1rem;
    padding: 0.85rem;
}