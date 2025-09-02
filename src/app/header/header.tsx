"use client";

import { useState } from "react";


// Removido bloco duplicado e inválido de export default function CredenciamentoPage




export default function Credenciamento() {
  const [form, setForm] = useState({
    nome: "",
    nascimento: "",
    registro: "",
    endereco: "",
    telefone: "",
    email: "",
    cpf: "",
    deficiencia: false,
    laudo: "",
    nit: "",
    cnh: "",
    titulo: "",
    tipoSanguineo: "",
    carteiraTrabalho: "",
    reservista: "",
    sus: "",
  });




  const [confirmacao, setConfirmacao] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = new Date();
    setConfirmacao(
      `Agendamento confirmado para ${data.toLocaleDateString()} às ${data.toLocaleTimeString()}. 
      Por favor, leve todos os documentos físicos.`
    );
  };

  return (
    <div className="page-container">
      <h1>Credenciamento</h1>
      <p>Preencha o formulário para solicitar o credenciamento.</p>

      <div className="card">
        <form onSubmit={handleSubmit} className="formulario">
          <h2>Informações Obrigatórias</h2>
          <input name="nome" placeholder="Nome completo" value={form.nome} onChange={handleChange} required />
          <input name="nascimento" type="date" placeholder="Data de nascimento" value={form.nascimento} onChange={handleChange} required />
          <input name="registro" placeholder="Nº do registro de nascimento/casamento" value={form.registro} onChange={handleChange} required />
          <input name="endereco" placeholder="Endereço completo" value={form.endereco} onChange={handleChange} required />
          <input name="telefone" type="tel" placeholder="Telefone" value={form.telefone} onChange={handleChange} required />
          <input name="email" type="email" placeholder="E-mail" value={form.email} onChange={handleChange} required />
          <input name="cpf" placeholder="Nº do CPF" value={form.cpf} onChange={handleChange} required />

          <label>
            <input type="checkbox" name="deficiencia" checked={form.deficiencia} onChange={handleChange} />
            Pessoa com Deficiência
          </label>
          {form.deficiencia && (
            <input name="laudo" type="file" onChange={handleChange} required />
          )}

          <h2>Informações Opcionais</h2>
          <input name="nit" placeholder="NIT/PIS/PASEP" value={form.nit} onChange={handleChange} />
          <input name="cnh" placeholder="CNH" value={form.cnh} onChange={handleChange} />
          <input name="titulo" placeholder="Título de eleitor" value={form.titulo} onChange={handleChange} />
          <input name="tipoSanguineo" placeholder="Tipo sanguíneo" value={form.tipoSanguineo} onChange={handleChange} />
          <input name="carteiraTrabalho" placeholder="Carteira de trabalho" value={form.carteiraTrabalho} onChange={handleChange} />
          <input name="reservista" placeholder="Certificado de reservista (homem)" value={form.reservista} onChange={handleChange} />
          <input name="sus" placeholder="Cartão do SUS" value={form.sus} onChange={handleChange} />

          <button type="submit" className="button">Enviar</button>
        </form>
      </div>

      {confirmacao && <div className="card confirmacao">{confirmacao}</div>}
    </div>
  );
}