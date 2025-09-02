export default function Contato() {
  return (
    <div>
      <h1>Contato</h1>
      <div className="card">
        <p>Endereço: Rua Walfran Batista, 91 – São Cristóvão, Teresina – PI</p>
        <p>Telefone: (86) 99403-3844</p>
        <p>Email: ouvidoria@ssp.pi.gov.br</p>
      </div>
      <div className="card">
        <h2>Vá ao site oficial</h2>
        <p>Clique aqui!</p>
        <a className="button" href="https://www.ssp.pi.gov.br/contato/">Nosso contato</a>
      </div>
    </div>
  );
}