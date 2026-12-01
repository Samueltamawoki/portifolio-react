import { useEffect, useMemo, useRef, useState } from 'react';
import './App.css';

const PERFIL_PADRAO = {
  nome: 'Samuel Tamawoki',
  cargo: 'Técnico em Desenvolvimento de Sistemas — Full-Stack Web',
  bio: 'Transformo requisitos e ideias em aplicações web completas, responsivas e funcionais. Foco em código limpo, estruturação back-end e experiências digitais úteis.',
  email: 'seuemail@exemplo.com',
  linkedin: 'linkedin.com/in/samueltamawoki',
  github: 'github.com/samueltamawoki',
  localizacao: 'São Paulo, SP',
};

const PROJETOS = [
  {
    id: 1,
    titulo: 'GreenWay — Mobilidade Sustentável',
    categoria: 'Acadêmico',
    ano: '2025',
    ambiente: 'GitHub Pages',
    cor: 'linear-gradient(135deg, #10b981, #047857)',
    icone: '🌿',
    resumo: 'Plataforma web voltada à mobilidade sustentável, incentivando o transporte ecológico e consciente nas cidades.',
    conceito: 'Promover alternativas de deslocamento com menor impacto ambiental, conectando usuários a rotas verdes e informações sobre sustentabilidade urbana.',
    processo: 'Estruturação semântica das informações, escolha de paleta de cores alinhada à natureza e desenvolvimento de layout responsivo para acesso rápido em qualquer tela.',
    participacao: 'Desenvolvimento completo da interface web, organização visual do conteúdo e publicação via GitHub Pages.',
    tecnologias: ['HTML5', 'CSS3', 'JavaScript', 'GitHub Pages'],
    linkDemo: 'https://samueltamawoki.github.io/GreenWay/',
    linkRepo: 'https://github.com/samueltamawoki/GreenWay',
  },
  {
    id: 2,
    titulo: 'LumaSat — Monitoramento e Tecnologia',
    categoria: 'Acadêmico',
    ano: '2025',
    ambiente: 'Render Cloud',
    cor: 'linear-gradient(135deg, #2563eb, #1e1b4b)',
    icone: '🛰️',
    imagem: '/LumaSat-Logo.png',
    resumo: 'Aplicação web em Node.js e Express focada em monitoramento inteligente, eficiência energética e soluções tecnológicas.',
    conceito: 'Apresentar dados e soluções de monitoramento industrial e energético de forma clara, acessível e profissional através de uma aplicação web completa.',
    processo: 'Desenvolvimento do servidor e rotas com Node.js e Express, versionamento de código com Git e deploy contínuo na nuvem via Render.',
    participacao: 'Atuei na estruturação do servidor back-end com Node.js/Express, construção das páginas, controle de versão com Git e hospedagem no Render.',
    tecnologias: ['Node.js', 'Express', 'Git', 'Render'],
    linkDemo: 'https://lumasat.onrender.com/',
    linkRepo: 'https://github.com/samueltamawoki',
  },
  {
    id: 3,
    titulo: 'Plataforma de Jogos — Catálogo Interativo',
    categoria: 'Pessoal',
    ano: '2025',
    ambiente: 'Netlify Edge',
    cor: 'linear-gradient(135deg, #7c3aed, #db2777)',
    icone: '🎮',
    resumo: 'Portal interativo para descoberta, navegação e visualização de jogos digitais com interface dinâmica.',
    conceito: 'Criar uma vitrine digital envolvente para gamers explorarem títulos, gêneros e detalhes de jogos de maneira fluida e organizada.',
    processo: 'Desenvolvimento de cards interativos, organização em grid responsivo, foco em contraste visual e otimização de carregamento.',
    participacao: 'Idealização do projeto pessoal, desenvolvimento front-end completo e deploy automatizado na Netlify.',
    tecnologias: ['JavaScript', 'HTML5', 'CSS3', 'Netlify'],
    linkDemo: 'https://plataforma-dejogos.netlify.app/',
    linkRepo: 'https://github.com/samueltamawoki',
  },
];

const HABILIDADES = [
  {
    titulo: 'Front-end & UI',
    itens: [
      'React.js, JavaScript (ES6+), HTML5 e CSS3',
      'Design responsivo, mobile-first e acessibilidade',
      'Componentes reutilizáveis e estados de interface',
      'Prototipação e noções práticas de UI/UX',
    ],
  },
  {
    titulo: 'Back-end & Dados',
    itens: [
      'Node.js e Express (rotas, middlewares e servidores)',
      'Lógica de programação e estruturação de sistemas',
      'Consumo e integração de APIs / serviços web',
      'Boas práticas de organização e manutenção de código',
    ],
  },
  {
    titulo: 'Deploy & Ferramentas',
    itens: [
      'Versionamento com Git e GitHub',
      'Deploy em Render, Netlify e GitHub Pages',
      'VS Code, Vite e fluxo de desenvolvimento moderno',
      'Testes manuais e depuração de aplicações',
    ],
  },
  {
    titulo: 'Soft Skills & Ágil',
    itens: [
      'Comunicação objetiva e trabalho em equipe',
      'Organização de tarefas com Scrum e Kanban',
      'Resolução de problemas e aprendizado contínuo',
      'Foco em entrega funcional e experiência do usuário',
    ],
  },
];

const COMANDOS_SUGERIDOS = ['help', 'projetos', 'skills', 'curriculo', 'tema', 'contato', 'sudo contratar'];

const Sun = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

const Moon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
  </svg>
);

const Close = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduzido) {
      setVisivel(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisivel(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visivel ? 'is-visible' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function Modal({ titulo, onClose, children }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-content"
        role="dialog"
        aria-modal="true"
        aria-label={titulo}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h3>{titulo}</h3>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Fechar">
            <Close />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const salvo = localStorage.getItem('tema');
    if (salvo) return salvo === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [filtro, setFiltro] = useState('Todos');
  const [secaoAtiva, setSecaoAtiva] = useState('inicio');
  const [projetoSelecionado, setProjetoSelecionado] = useState(null);
  const [modalCurriculo, setModalCurriculo] = useState(false);
  const [modalEditar, setModalEditar] = useState(false);
  const [modalTerminal, setModalTerminal] = useState(false);

  const [copiado, setCopiado] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [comandoInput, setComandoInput] = useState('');
  const [historicoTerminal, setHistoricoTerminal] = useState([
    {
      cmd: 'status',
      reply: 'Sistema online • Técnico em DS pronto para estágio, Jr. ou projetos web. Digite "help" ou clique em um comando.',
    },
  ]);

  const [perfil, setPerfil] = useState(() => {
    try {
      const salvo = localStorage.getItem('perfil_portfolio');
      return salvo ? { ...PERFIL_PADRAO, ...JSON.parse(salvo) } : PERFIL_PADRAO;
    } catch {
      return PERFIL_PADRAO;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('tema', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem('perfil_portfolio', JSON.stringify(perfil));
    } catch {
      // ignora bloqueio de armazenamento
    }
  }, [perfil]);

  useEffect(() => {
    const onShortcut = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setModalTerminal((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onShortcut);
    return () => window.removeEventListener('keydown', onShortcut);
  }, []);

  useEffect(() => {
    const atualizarScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      const progresso = total > 0 ? Math.min(Math.max(window.scrollY / total, 0), 1) : 0;
      doc.style.setProperty('--scroll-progress', progresso.toFixed(4));

      const secoes = ['inicio', 'projetos', 'conhecimentos', 'contato'];
      const pontoReferencia = window.scrollY + 140;

      for (const id of secoes) {
        const el = document.getElementById(id);
        if (!el) continue;
        const topo = el.offsetTop;
        const baixo = topo + el.offsetHeight;
        if (pontoReferencia >= topo && pontoReferencia < baixo) {
          setSecaoAtiva(id);
          break;
        }
      }
    };

    atualizarScroll();
    window.addEventListener('scroll', atualizarScroll, { passive: true });
    return () => window.removeEventListener('scroll', atualizarScroll);
  }, []);

  const irParaSecao = (e, id) => {
    e.preventDefault();
    const alvo = document.getElementById(id);
    if (!alvo) return;

    const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    alvo.scrollIntoView({
      behavior: reduzido ? 'auto' : 'smooth',
      block: 'start',
    });
    setSecaoAtiva(id);
  };

  const categorias = useMemo(
    () => ['Todos', ...new Set(PROJETOS.map((p) => p.categoria))],
    []
  );

  const projetosFiltrados =
    filtro === 'Todos' ? PROJETOS : PROJETOS.filter((p) => p.categoria === filtro);

  const campo = (chave) => ({
    value: perfil[chave],
    onChange: (e) => setPerfil({ ...perfil, [chave]: e.target.value }),
  });

  const copiarEmail = async () => {
    try {
      await navigator.clipboard.writeText(perfil.email);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      window.location.href = `mailto:${perfil.email}`;
    }
  };

  const enviarMensagem = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const assunto = encodeURIComponent(`Contato via portfólio — ${f.get('nome')}`);
    const corpo = encodeURIComponent(`${f.get('mensagem')}\n\n${f.get('nome')} (${f.get('email')})`);
    setEnviado(true);
    setTimeout(() => setEnviado(false), 4000);
    window.location.href = `mailto:${perfil.email}?subject=${assunto}&body=${corpo}`;
  };

  const executarComando = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    let reply = '';

    if (cmd === 'help') {
      reply = 'Comandos disponíveis: projetos, skills, curriculo, tema, contato, clear, sudo contratar';
    } else if (cmd === 'projetos') {
      reply = 'Navegando para #projetos...';
      setModalTerminal(false);
      document.getElementById('projetos')?.scrollIntoView({ behavior: 'smooth' });
    } else if (cmd === 'skills') {
      reply = 'Navegando para #conhecimentos...';
      setModalTerminal(false);
      document.getElementById('conhecimentos')?.scrollIntoView({ behavior: 'smooth' });
    } else if (cmd === 'curriculo') {
      reply = 'Abrindo currículo e carta de apresentação...';
      setModalTerminal(false);
      setModalCurriculo(true);
    } else if (cmd === 'tema') {
      setDarkMode((prev) => !prev);
      reply = `Tema alternado para ${!darkMode ? 'dark' : 'light'}.`;
    } else if (cmd === 'contato') {
      reply = 'Navegando para #contato...';
      setModalTerminal(false);
      document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
    } else if (cmd === 'sudo contratar') {
      reply = `Permissão concedida! Entre em contato pelo e-mail ${perfil.email} ou vá até a seção de contato.`;
    } else if (cmd === 'clear') {
      setHistoricoTerminal([]);
      setComandoInput('');
      return;
    } else {
      reply = `Comando não encontrado: "${cmd}". Digite "help" para ver as opções.`;
    }

    setHistoricoTerminal((prev) => [...prev, { cmd, reply }]);
    setComandoInput('');
  };

  return (
    <div className="portfolio-wrapper">
      <header className="navbar">
        <div className="container nav-content">
          <a href="#inicio" className="logo" onClick={(e) => irParaSecao(e, 'inicio')}>
            <span className="logo-prefix">&lt;/&gt;</span>{' '}
            {perfil.nome.split(' ')[0].toLowerCase()}
            <span>.ds</span>
            <i className="cursor-blink" aria-hidden="true" />
          </a>

          <nav className="nav-links" aria-label="Navegação principal">
            <a
              href="#projetos"
              className={secaoAtiva === 'projetos' ? 'active' : ''}
              onClick={(e) => irParaSecao(e, 'projetos')}
            >
              Projetos
            </a>
            <a
              href="#conhecimentos"
              className={secaoAtiva === 'conhecimentos' ? 'active' : ''}
              onClick={(e) => irParaSecao(e, 'conhecimentos')}
            >
              Skills
            </a>
            <a
              href="#contato"
              className={secaoAtiva === 'contato' ? 'active' : ''}
              onClick={(e) => irParaSecao(e, 'contato')}
            >
              Contato
            </a>

            <button
              type="button"
              className="cmd-trigger"
              onClick={() => setModalTerminal(true)}
              aria-label="Abrir terminal de comandos"
            >
              <span>&gt;_</span>
              <kbd>Ctrl K</kbd>
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={() => setDarkMode(!darkMode)}
              aria-label={darkMode ? 'Ativar tema claro' : 'Ativar tema escuro'}
            >
              {darkMode ? <Sun /> : <Moon />}
            </button>
          </nav>
        </div>
        <div className="scroll-progress" aria-hidden="true" />
      </header>

      <main>
        <section id="inicio" className="container hero">
          <div>
            <div className="status-bar hero-stagger" style={{ '--hero-delay': '40ms' }}>
              <span className="status-dot" aria-hidden="true" />
              <span>OPEN_TO_WORK = TRUE</span>
              <span>•</span>
              <span>{perfil.localizacao}</span>
            </div>

            <h1 className="hero-stagger" style={{ '--hero-delay': '120ms' }}>
              Olá, eu sou <em>{perfil.nome}.</em>
            </h1>
            <p className="hero-role hero-stagger" style={{ '--hero-delay': '190ms' }}>
              {perfil.cargo}
            </p>
            <p className="hero-bio hero-stagger" style={{ '--hero-delay': '250ms' }}>
              {perfil.bio}
            </p>

            <div className="hero-actions hero-stagger" style={{ '--hero-delay': '320ms' }}>
              <a
                href="#projetos"
                className="btn btn-primary"
                onClick={(e) => irParaSecao(e, 'projetos')}
              >
                Explorar projetos
              </a>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setModalCurriculo(true)}
              >
                Currículo &amp; carta
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setModalEditar(true)}
              >
                Editar dados
              </button>
            </div>
          </div>

          <aside
            className="sys-card hero-stagger"
            style={{ '--hero-delay': '220ms' }}
            aria-label="Resumo técnico do perfil"
          >
            <div className="sys-card-top">
              <div className="sys-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              <span>profile.config.json</span>
            </div>
            <div className="sys-body">
              <div className="sys-row">
                <span className="sys-key">formacao</span>
                <span className="sys-val accent">Técnico em DS</span>
              </div>
              <div className="sys-row">
                <span className="sys-key">front_end</span>
                <span className="sys-val">React • JS • HTML/CSS</span>
              </div>
              <div className="sys-row">
                <span className="sys-key">back_end</span>
                <span className="sys-val">Node.js • Express</span>
              </div>
              <div className="sys-row">
                <span className="sys-key">deploy</span>
                <span className="sys-val">Git • Render • Netlify</span>
              </div>
              <div className="sys-row">
                <span className="sys-key">projetos_ativos</span>
                <span className="sys-val accent">{PROJETOS.length} publicados</span>
              </div>
            </div>
          </aside>
        </section>

        <section id="projetos" className="section">
          <div className="container">
            <Reveal>
              <div className="section-header">
                <div>
                  <p className="eyebrow">// projetos</p>
                  <h2 className="section-title">Projetos em destaque</h2>
                  <p className="section-subtitle">
                    Aplicações web em produção — abra a demo ao vivo ou o estudo de caso técnico.
                  </p>
                </div>
                <div className="filters" role="tablist" aria-label="Filtrar projetos">
                  {categorias.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className={`filter-btn ${filtro === cat ? 'active' : ''}`}
                      onClick={() => setFiltro(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>

            <div className="grid-projects">
              {projetosFiltrados.map((proj, index) => (
                <Reveal key={proj.id} delay={index * 90}>
                  <article className="card">
                    <div className="card-media" style={{ background: proj.cor }}>
                      <span className="card-badge-top">{proj.ambiente}</span>
                      {proj.imagem ? (
                        <div className="card-logo">
                          <img src={proj.imagem} alt={`Logo ${proj.titulo}`} />
                        </div>
                      ) : (
                        <span className="card-glyph" aria-hidden="true">
                          {proj.icone}
                        </span>
                      )}
                    </div>
                    <div className="card-body">
                      <div className="card-meta">
                        <span>{proj.categoria}</span>
                        <span>{proj.ano}</span>
                      </div>
                      <h3 className="card-title">{proj.titulo}</h3>
                      <p className="card-desc">{proj.resumo}</p>
                      <div className="tags">
                        {proj.tecnologias.map((tech) => (
                          <span key={tech} className="tag">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="card-actions">
                        <a
                          href={proj.linkDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary"
                        >
                          Acessar ↗
                        </a>
                        <button
                          type="button"
                          className="btn btn-outline"
                          onClick={() => setProjetoSelecionado(proj)}
                        >
                          Estudo de caso
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="conhecimentos" className="section">
          <div className="container">
            <Reveal>
              <div className="section-header">
                <div>
                  <p className="eyebrow">// stack &amp; competências</p>
                  <h2 className="section-title">Conhecimentos &amp; habilidades</h2>
                  <p className="section-subtitle">
                    Tecnologias, ferramentas e práticas aplicadas no desenvolvimento de sistemas.
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="grid-skills">
              {HABILIDADES.map((grupo, index) => (
                <Reveal key={grupo.titulo} delay={index * 85}>
                  <div className="skill-box">
                    <h3>{grupo.titulo}</h3>
                    <ul className="skill-list">
                      {grupo.itens.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="contato" className="section">
          <div className="container contact-grid">
            <Reveal>
              <div>
                <p className="eyebrow">// contato</p>
                <h2 className="section-title">Vamos construir algo?</h2>
                <p className="section-subtitle">
                  Aberto a oportunidades de estágio, desenvolvedor júnior, freelas ou troca de ideias sobre tecnologia.
                </p>

                <ul className="contact-list">
                  <li>
                    <span>local</span>
                    <span>{perfil.localizacao}</span>
                  </li>
                  <li>
                    <span>email</span>
                    <div className="contact-value-group">
                      <a href={`mailto:${perfil.email}`}>{perfil.email}</a>
                      <button type="button" className="copy-btn" onClick={copiarEmail}>
                        {copiado ? 'Copiado ✓' : 'Copiar'}
                      </button>
                    </div>
                  </li>
                  <li>
                    <span>linkedin</span>
                    <a
                      href={`https://${perfil.linkedin}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {perfil.linkedin}
                    </a>
                  </li>
                  <li>
                    <span>github</span>
                    <a
                      href={`https://${perfil.github}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {perfil.github}
                    </a>
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <form className="form-box" onSubmit={enviarMensagem}>
                <div className="input-group">
                  <label htmlFor="nome">Nome</label>
                  <input id="nome" name="nome" type="text" required placeholder="Maria Silva" />
                </div>
                <div className="input-group">
                  <label htmlFor="email">E-mail</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="maria@empresa.com"
                  />
                </div>
                <div className="input-group">
                  <label htmlFor="mensagem">Mensagem</label>
                  <textarea
                    id="mensagem"
                    name="mensagem"
                    rows="4"
                    required
                    placeholder="Olá Samuel! Vi seu portfólio e gostaria de conversar..."
                  />
                </div>
                <button type="submit" className="btn btn-primary btn-block">
                  Enviar mensagem
                </button>
                {enviado && (
                  <p className="form-feedback" role="status">
                    Cliente de e-mail aberto com a mensagem pronta!
                  </p>
                )}
              </form>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>
          © {new Date().getFullYear()} {perfil.nome} • Feito com React &amp; café
        </p>
      </footer>

      {modalTerminal && (
        <Modal titulo="Terminal Rápido (>_)" onClose={() => setModalTerminal(false)}>
          <div className="terminal-chips">
            {COMANDOS_SUGERIDOS.map((c) => (
              <button
                key={c}
                type="button"
                className="terminal-chip"
                onClick={() => executarComando(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="terminal-output" aria-live="polite">
            {historicoTerminal.map((entry, idx) => (
              <div key={idx}>
                <div className="terminal-cmd">$ {entry.cmd}</div>
                <div className="terminal-reply">{entry.reply}</div>
              </div>
            ))}
          </div>

          <form
            className="terminal-form"
            onSubmit={(e) => {
              e.preventDefault();
              executarComando(comandoInput);
            }}
          >
            <span className="terminal-prompt">$</span>
            <input
              type="text"
              className="terminal-input"
              value={comandoInput}
              onChange={(e) => setComandoInput(e.target.value)}
              placeholder="Digite 'help', 'projetos', 'tema'..."
              autoFocus
            />
            <button type="submit" className="btn btn-primary">
              Executar
            </button>
          </form>
        </Modal>
      )}

      {projetoSelecionado && (
        <Modal
          titulo={projetoSelecionado.titulo}
          onClose={() => setProjetoSelecionado(null)}
        >
          <div className="detail-block">
            <h4>Conceito e objetivo</h4>
            <p>{projetoSelecionado.conceito}</p>
          </div>
          <div className="detail-block">
            <h4>Processo criativo e técnico</h4>
            <p>{projetoSelecionado.processo}</p>
          </div>
          <div className="detail-block">
            <h4>Minha participação</h4>
            <p>{projetoSelecionado.participacao}</p>
          </div>
          <div className="modal-actions">
            <a
              href={projetoSelecionado.linkDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Visitar site ↗
            </a>
            <a
              href={projetoSelecionado.linkRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              Ver no GitHub
            </a>
          </div>
        </Modal>
      )}

      {modalCurriculo && (
        <Modal
          titulo="Currículo &amp; carta de apresentação"
          onClose={() => setModalCurriculo(false)}
        >
          <div className="detail-block">
            <h4>Carta de apresentação</h4>
            <p>
              Olá! Sou {perfil.nome}, {perfil.cargo}. Tenho foco em atuar no desenvolvimento de
              sistemas e aplicações web modernas, unindo código limpo, back-end estruturado e boa
              experiência do usuário. Nos projetos deste portfólio — GreenWay, LumaSat e Plataforma
              de Jogos — demonstro minha capacidade de estruturar aplicações com React, Node.js e
              Express, resolver problemas reais e publicar projetos completos em produção.
            </p>
          </div>
          <div className="detail-block">
            <h4>Formação &amp; resumo profissional</h4>
            <p>Técnico em Desenvolvimento de Sistemas na área de Tecnologia da Informação.</p>
            <p>
              Desenvolvimento e publicação de aplicações web com React, Node.js, Express, JavaScript,
              HTML5 e CSS3.
            </p>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn btn-primary" onClick={() => window.print()}>
              Imprimir / salvar como PDF
            </button>
          </div>
        </Modal>
      )}

      {modalEditar && (
        <Modal titulo="Personalizar dados" onClose={() => setModalEditar(false)}>
          <div className="input-group">
            <label htmlFor="edit-nome">Nome completo</label>
            <input id="edit-nome" {...campo('nome')} />
          </div>
          <div className="input-group">
            <label htmlFor="edit-cargo">Cargo / título profissional</label>
            <input id="edit-cargo" {...campo('cargo')} />
          </div>
          <div className="input-group">
            <label htmlFor="edit-bio">Resumo profissional</label>
            <textarea id="edit-bio" rows="3" {...campo('bio')} />
          </div>
          <div className="input-group">
            <label htmlFor="edit-email">E-mail</label>
            <input id="edit-email" type="email" {...campo('email')} />
          </div>
          <div className="input-group">
            <label htmlFor="edit-linkedin">LinkedIn</label>
            <input id="edit-linkedin" {...campo('linkedin')} />
          </div>
          <div className="input-group">
            <label htmlFor="edit-github">GitHub</label>
            <input id="edit-github" {...campo('github')} />
          </div>
          <div className="input-group">
            <label htmlFor="edit-local">Localização</label>
            <input id="edit-local" {...campo('localizacao')} />
          </div>
          <div className="modal-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setModalEditar(false)}
            >
              Salvar e fechar
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                setPerfil(PERFIL_PADRAO);
                localStorage.removeItem('perfil_portfolio');
              }}
            >
              Restaurar padrão
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}