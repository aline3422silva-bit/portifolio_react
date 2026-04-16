import { useEffect, useState } from "react";
import Logo from "./assets/WhatsApp Image 2026-04-16 at 19.34.50.jpeg";
import "./App.css";

export default function Portfolio() {
  const [projetos, setProjetos] = useState([]);

  useEffect(() => {
    const lista = [
      {
        nome: "Plataforma de Acompanhamento Escolar",
        descricao: "Sistema para monitorar o desempenho dos alunos, com relatórios individuais, registro de atividades e evolução pedagógica.",
        link: "#"
      },
      {
        nome: "Agenda Digital do Educador",
        descricao: "Aplicação para organização de tarefas pedagógicas, planejamento de aulas e acompanhamento de compromissos escolares.",
        link: "#"
      },
      {
        nome: "Sistema de Intervenção Pedagógica",
        descricao: "Ferramenta para registrar dificuldades de aprendizagem e aplicar planos de intervenção personalizados para cada aluno.",
        link: "#"
      },
      {
        nome: "Portal de Comunicação Escola-Família",
        descricao: "Plataforma que facilita a comunicação entre professores, equipe pedagógica e responsáveis, com envio de avisos e relatórios.",
        link: "#"
      }
    ];

    setProjetos(lista);
  }, []);

  return (
    <div>
      <header>
        <nav className="container">
          <h1>Aline da Silva Marques</h1>
          <ul>
            <li><a href="#sobre">Sobre</a></li>
            <li><a href="#projetos">Projetos</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
        </nav>
      </header>

      <section className="hero container">
        <img src={Logo} alt="Foto" className="foto" />
        <h2>Desenvolvedora</h2>
        <p>Unindo cuidado com tecnologia para transformar a saúde.</p>
      </section>

      <section id="sobre" className="container">
        <h2>Sobre Mim</h2>
        <p>
          Sou desenvolvedora , criando soluções digitais para melhorar processos hospitalares.
        </p>
      </section>

      <section id="projetos" className="container">
        <h2>Meus Projetos</h2>
        <div className="grid">
          {projetos.map((p, i) => (
            <div key={i} className="card">
              <h3>{p.nome}</h3>
              <p>{p.descricao}</p>
              <a href={p.link}>Ver Projeto</a>
            </div>
          ))}
        </div>
      </section>

      <footer id="contato">
        <p>© 2026 - Aline da Silva Marques</p>
      </footer>
    </div>
  );
}

