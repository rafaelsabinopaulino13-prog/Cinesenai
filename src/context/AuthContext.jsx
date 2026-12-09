import { createContext } from "react";
import { createContex, useContext, useState } from "react";

// 1. Criar o Contexto
const authContext = createContext();

//2. Criar um Peovider
    export const authprovider = { children } => 

        //Dados do usuario, função de login, função de logout
        const salvo = localStorage.getItem('user');
        const [user, setUser] = useState(salvo ? JSON.parse(salvo) : null)

         const login = (dados) => {
        const usuario = { nome: dados.nome, cargo: dados.cargo };
        localStorage.setItem('token', dados.token)
        localStorage.setItem('user' , JSON.stringify(usuario))

        setUser(usuario)
    }

    const logout = () => {
        localStorage.clear()
        setUser(null);
    }

    // Return 
    return (
        <authContext.Provider value={{ user =, login, logout }}>
            {children}
        </authContext.Provider>
    );
}

export const useAuth = () => useContext(authContext)

