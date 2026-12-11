import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from './services/api';
import { formatarData, formatarHora, formatarPreco } from '../utils/formatar';
import { agruparPorFileira } from '../utils/assentos';
import './ReservaAssentos.css';

export const ReservaAssentos = () => {
  const { sessaoId } = useParams();
  const navigate = useNavigate();

  const [sessao, setSessao] = useState(null);
  const [assentos, setAssentos] = useState([]);

  const carregar = async () => {
    try {
      setSessao(await api.sessoes.buscarPorId(sessaoId));
      setAssentos(await api.sessoes.listarAssentos(sessaoId));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    carregar();
  }, [sessaoId]);

  // 👉 o passo 3 entra aqui
    const [selecionados, setSelecionados] = useState([]);   // ids das poltronas marcadas

  const clicarAssento = (assento) => {
    if (selecionados.includes(assento.id)) {
      setSelecionados(selecionados.filter((id) => id !== assento.id));   // desmarca
    } else {
      setSelecionados([...selecionados, assento.id]);                     // marca
    }
  };

  const classeDoAssento = (assento) => {
    if (!assento.disponivel) return 'seat occupied';
    if (selecionados.includes(assento.id)) return 'seat selected';
    return 'seat available';
  };

  if (!sessao) return <p className="container">Carregando...</p>;

  const fileiras = agruparPorFileira(assentos);

  return <p className="container">Sessão de {sessao.filme.titulo}</p>;   // provisório
};

export default ReservaAssentos;