import { useState } from "react"
import { api } from "./services/api"
import { useSearchParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

// Components
export const Sessoes = () => {
    const [searchParams] = useSearchParams();
  const filmeId = searchParams.get('filmeId');
  const navigate = useNavigate();

  const [sessoes, setSessoes] = useState([]);
  const [loading, setLoading] = useState(true);

  const carregarSessoes = async () => {
    try {
      setSessoes(await api.sessoes.listarPorFilme(filmeId));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

     return (
        <div className="movie-card glass glass-hover">
            {/* <div className="movie-poster-wrapper">
                <img 
                src={urlPoster} 
                alt={`Pôster do filme ${titulo}`}
                className="movie-poster" 
                />
            </div> */}

            <div className="movie-poster-wrapper">
                {urlPoster ? (
                    <img src={urlPoster} alt={`Pôster do filme ${titulo}`} className="movie-poster" />) : (
                    <div className="movie-poster-fallback">
                        <span>{titulo}</span>
                    </div>
                )}
            </div>

            <div className="movie-info">
                <h3 className="movie-title">{titulo}</h3>
                <span className="badge badge-primary movie-badge">{genero}</span>
                <p className="movie-description">{descricao}</p>
                <div className="movie-meta movie-meta--bottom">
                    <span>{duracaoMinutos} min</span>
                    <Link to={`/filmes/${id}`} className="movie-details-link">Ver detalhes &gt;</Link>
                </div>

            </div>
        </div>
    );
};

export default Sessoes