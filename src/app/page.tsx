export default function Home() {
  return (
    <div>
      <h1>Bem-vindo à Documentação SSP-PI</h1>
      <p>Portal da Secretaria de Segurança Pública do Piauí.</p>

      

     <div className="card">
        <h2>Documentos</h2>
        <p>Consulta e download de documentos oficiais.</p>
        <a className="button" href="/credenciamento">Ver Documentos</a>
      </div>

      <div className="card">
        <h2>Sobre nós</h2>
        <p>Saiba a nossa historia</p>
        <a className="button" href="/sobre"> Acessar </a>
      </div>

      <div className="card">
        <h2>Ajuda</h2>
        <p>Auxílio e direcionamento para os usuários.</p>
        <a className="button" href="/contato">Ver Ajuda</a>
      </div>
    </div>
  );
}