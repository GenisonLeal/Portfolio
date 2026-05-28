const PORTFOLIO_DATA = {
  name: "Genison Leal",
  roles: [
    "Desenvolvedor Jr",
    "Aprendendo Backend",
    "Aprendendo Frontend"
  ],
  description: "Eu busco construir sistemas backend robustos, automatizar fluxos complexos e criar interfaces ricas e interativas de ponta a ponta.",

  about: {
    bio1: "Olá, eu sou um Desenvolvedor de Software com paixão por criar produtos digitais que causam impacto. Meu foco está no aprendizado do desenvolvimento de APIs escaláveis utilizando Python (FastAPI, Django) e Node.js, integrando bancos de dados de alta eficiência e buscando entender a resiliência de microsserviços modernos.",
    bio2: "Além do interesse em engenharia de backend, possuo forte dedicação em aprender desenvolvimento frontend com React e JavaScript vanilla, criando designs imersivos, rápidos e focados no usuário. Acredito em escrever código limpo, testável e legível, buscando sempre me manter atualizado com as melhores práticas da tecnologia e segurança da informação."
  },

  contact: {
    email: "genisonleal@gmail.com",
    location: "Goiânia, Go, Brasil",
  },

  socials: [
    {
      name: "GitHub",
      url: "https://github.com/genisonleal",
      iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>`
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com/in/genisonleal",
      iconSvg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>`
    }
  ],

  skills: [
    { name: "Python", level: 85, color: "#3b82f6, #2563eb", icon: "code" },
    { name: "Java", level: 80, color: "#f97316, #ea580c", icon: "code" },
    { name: "Dart & Flutter", level: 75, color: "#60a5fa, #3b82f6", icon: "zap" },
    { name: "SQL (MySQL/MariaDB)", level: 80, color: "#7c3aed, #6d28d9", icon: "database" },
    { name: "HTML5 & CSS3", level: 85, color: "#ec4899, #d01c70", icon: "code" },
    { name: "Git & GitHub", level: 85, color: "#ef4444, #dc2626", icon: "git-branch" },
    { name: "Zabbix & Grafana", level: 70, color: "#10b981, #059669", icon: "cloud" },
    { name: "Linux & Shell Script", level: 78, color: "#1f2937, #111827", icon: "server" }
  ],

  additionalSkills: [
    "Análise de Sistemas (ADS)", "Inteligência Artificial (IA)", "Machine Learning", 
    "Ubuntu/Linux Desktop", "Shell Scripting", "React (Básico)", "Docker", "802.1x Authentication"
  ],

  projects: [
    {
      title: "E-ducando",
      description: "Plataforma web interativa desenvolvida com foco em educação aberta, facilitando o compartilhamento de materiais de estudos acadêmicos e videoaulas organizadas.",
      icon: "🎓",
      image: "img/profile.png",
      tech: ["React", "JavaScript", "HTML5", "CSS3", "Git"],
      github: "https://github.com/GenisonLeal/E-ducando",
      live: "https://github.com/GenisonLeal/E-ducando",
      gradient: "var(--accent-purple), var(--accent-pink)",
      features: ["Grade de aulas dinâmica", "Filtro por disciplinas", "Interface amigável", "Design responsivo moderno"]
    },
    {
      title: "app_facul",
      description: "Aplicativo mobile acadêmico completo desenvolvido em Flutter para otimizar a organização de tarefas, horários e acompanhamento de notas de estudantes.",
      icon: "📱",
      image: "img/profile.png",
      tech: ["Flutter", "Dart", "Android", "iOS", "Git"],
      github: "https://github.com/GenisonLeal/app_facul",
      live: "https://github.com/GenisonLeal/app_facul",
      gradient: "var(--accent-blue), var(--accent-purple)",
      features: ["Grade horária interativa", "Organizador de tarefas", "Cálculo automático de médias", "Notificações push"]
    },
    {
      title: "santander-dev-2025",
      description: "API RESTful desenvolvida durante o Bootcamp Santander Dev 2025, focada em boas práticas de engenharia de software, POO e persistência robusta.",
      icon: "☕",
      image: "img/profile.png",
      tech: ["Java", "Spring Boot", "Spring Data JPA", "PostgreSQL", "REST API"],
      github: "https://github.com/GenisonLeal/santander-dev-2025",
      live: "https://github.com/GenisonLeal/santander-dev-2025",
      gradient: "var(--accent-pink), #f97316",
      features: ["Arquitetura em camadas (DTO)", "Tratamento global de exceções", "Documentação Swagger/OpenAPI", "Persistência em PostgreSQL"]
    },
    {
      title: "projeto-spring",
      description: "Projeto prático de API empresarial com o ecossistema Spring Boot, explorando a integração de banco de dados relacional e padrões de desenvolvimento modernos.",
      icon: "🌱",
      image: "img/profile.png",
      tech: ["Java", "Spring Boot", "Hibernate", "H2 Database", "Git"],
      github: "https://github.com/GenisonLeal/projeto-spring",
      live: "https://github.com/GenisonLeal/projeto-spring",
      gradient: "#f97316, var(--accent-blue)",
      features: ["Mapeamento Objeto-Relacional", "Injeção de dependências", "Queries customizadas", "Endpoints REST estruturados"]
    },
    {
      title: "board-java",
      description: "Simulador interativo de quadro de tarefas no terminal, exercitando conceitos fundamentais de POO, lógica estruturada e fluxo de dados em Java.",
      icon: "📋",
      image: "img/profile.png",
      tech: ["Java", "POO", "Lógica de Programação", "Git", "Console CLI"],
      github: "https://github.com/GenisonLeal/board-java",
      live: "https://github.com/GenisonLeal/board-java",
      gradient: "var(--accent-blue), var(--accent-pink)",
      features: ["Programação Orientada a Objetos", "Estrutura de dados em memória", "Menu CLI interativo", "Gerenciamento de estados de tarefas"]
    }
  ],

  experiences: [
    {
      role: "Desenvolvedor de Software (Voluntário)",
      company: "Pipoca Ágil",
      location: "Brasília e Região (Remoto)",
      period: "Fevereiro 2025 - Presente",
      description: "Atuação voluntária no desenvolvimento de soluções de software e projetos colaborativos de ciência e tecnologia na comunidade Pipoca Ágil.",
      achievements: [
        "Colaboração no desenvolvimento de aplicações ágeis com foco em melhoria contínua de software.",
        "Participação ativa em rituais ágeis (Scrum/Kanban) integrando equipes multidisciplinares."
      ],
      color: "var(--accent-blue)"
    },
    {
      role: "Analista de Suporte Técnico Jr",
      company: "Magazine Luiza",
      location: "Goiânia, Go, Brasil",
      period: "Setembro 2023 - Presente",
      description: "Gestão da infraestrutura de TI da filial, assegurando a continuidade do negócio, suporte aos usuários de nível local e remoto e melhoria contínua.",
      achievements: [
        "Colaboração direta com o time em projetos de infraestrutura de TI e novas implementações.",
        "Criação de manuais e procedimentos técnicos para replicação em outras unidades.",
        "Aplicação de metodologias (Yellow Belt) para otimização de atendimentos e soluções definitivas."
      ],
      color: "var(--accent-purple)"
    },
    {
      role: "Analista de Logística Jr",
      company: "Magazine Luiza",
      location: "Goiânia, Go, Brasil",
      period: "Julho 2022 - Agosto 2023",
      description: "Gestão e acompanhamento de níveis de serviço (SLA), transportes e performance de parceiros de distribuição.",
      achievements: [
        "Monitoramento diário do status de entregas e gestão de transporte de curta distância.",
        "Avaliação técnica de performance de parceiros logísticos identificando melhorias.",
        "Solução rápida de intercorrências de transporte minimizando impactos para os clientes."
      ],
      color: "var(--accent-pink)"
    },
    {
      role: "Assistente Administrativo II",
      company: "Magazine Luiza",
      location: "Goiânia, Go, Brasil",
      period: "Janeiro 2022 - Junho 2022",
      description: "Responsável pelo faturamento de pedidos, controle fiscal e relatórios de vendas da filial.",
      achievements: [
        "Emissão de notas fiscais, controle de faturamento diário e gestão de XMLs/arquivos fiscais.",
        "Elaboração de planilhas de controle e relatórios de faturamento via Google Sheets e ERP."
      ],
      color: "#f97316"
    }
  ]
};

document.addEventListener('DOMContentLoaded', () => {
  const devName = document.getElementById('devName');
  if (devName) devName.textContent = PORTFOLIO_DATA.name;
  const devDescription = document.getElementById('devDescription');
  if (devDescription) devDescription.textContent = PORTFOLIO_DATA.description;
  const aboutText1 = document.getElementById('aboutText1');
  if (aboutText1) aboutText1.textContent = PORTFOLIO_DATA.about.bio1;
  const aboutText2 = document.getElementById('aboutText2');
  if (aboutText2) aboutText2.textContent = PORTFOLIO_DATA.about.bio2;
  const contactEmail = document.getElementById('contactEmail');
  if (contactEmail) contactEmail.textContent = PORTFOLIO_DATA.contact.email;
  const contactPhone = document.getElementById('contactPhone');
  if (contactPhone && PORTFOLIO_DATA.contact.phone) contactPhone.textContent = PORTFOLIO_DATA.contact.phone;
  const contactLocation = document.getElementById('contactLocation');
  if (contactLocation) contactLocation.textContent = PORTFOLIO_DATA.contact.location;
  const footerBrandText = document.getElementById('footerBrandText');
  if (footerBrandText) footerBrandText.textContent = PORTFOLIO_DATA.description;
  const footerCopyright = document.getElementById('footerCopyright');
  if (footerCopyright) footerCopyright.innerHTML = `&copy; 2026 ${PORTFOLIO_DATA.name}. Feito com paixão, dedicação e engenharia moderna.`;

  renderSocialLinks();
  renderSkills();
  renderProjects();
  renderTimeline();
  startTypewriter();

  setupNavbarScroll();
  setupMobileMenu();
  setupIntersectionObserver();
  setupContactForm();
  setupScrollTopBtn();
});

function renderSocialLinks() {
  const container = document.getElementById('socialLinksContainer');
  const footerContainer = document.getElementById('footerSocialsContainer');

  if (container) container.innerHTML = '';
  if (footerContainer) footerContainer.innerHTML = '';

  PORTFOLIO_DATA.socials.forEach(social => {
    const link = document.createElement('a');
    link.href = social.url;
    link.target = "_blank";
    link.className = "social-icon";
    link.setAttribute('aria-label', social.name);
    link.innerHTML = social.iconSvg;

    if (container) container.appendChild(link);

    const footerLink = link.cloneNode(true);
    if (footerContainer) footerContainer.appendChild(footerLink);
  });
}

function renderSkills() {
  const skillsGrid = document.getElementById('skillsGrid');
  const techTags = document.getElementById('techTags');
  if (!skillsGrid || !techTags) return;

  skillsGrid.innerHTML = '';
  PORTFOLIO_DATA.skills.forEach((skill, index) => {
    const card = document.createElement('div');
    card.className = "skill-card";
    card.style.opacity = "0";

    const iconHTML = getSkillIcon(skill.icon);

    card.innerHTML = `
      <div class="skill-header">
        <div class="skill-icon-wrapper" style="background: linear-gradient(135deg, ${skill.color});">
          ${iconHTML}
        </div>
        <h3 class="skill-name">${skill.name}</h3>
      </div>
      <div class="skill-progress">
        <div class="skill-progress-bar" style="background: linear-gradient(135deg, ${skill.color}); width: 0%;" data-width="${skill.level}%"></div>
      </div>
      <div class="skill-footer">
        <span class="skill-level">${skill.level}% Proficiência</span>
      </div>
    `;

    skillsGrid.appendChild(card);
  });

  techTags.innerHTML = '';
  PORTFOLIO_DATA.additionalSkills.forEach(tagText => {
    const tag = document.createElement('span');
    tag.className = "tech-tag";
    tag.textContent = tagText;
    techTags.appendChild(tag);
  });
}

function getSkillIcon(iconName) {
  const icons = {
    'code': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    'zap': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    'server': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>`,
    'cloud': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>`,
    'database': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`,
    'git-branch': `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>`
  };
  return icons[iconName] || icons['code'];
}

function renderProjects() {
  const projectsGrid = document.getElementById('projectsGrid');
  const toggleBtn = document.getElementById('projectsToggleBtn');
  if (!projectsGrid || !toggleBtn) return;

  const LIMIT = 3;
  let showAll = false;

  function draw() {
    if (projectsGrid) projectsGrid.innerHTML = '';
    const items = showAll ? PORTFOLIO_DATA.projects : PORTFOLIO_DATA.projects.slice(0, LIMIT);

    items.forEach((project, idx) => {
      const card = document.createElement('div');
      card.className = "project-card";
      card.style.opacity = "0";

      card.innerHTML = `
        <div class="project-card-inner">
          <div class="project-card-front">
            <div class="project-media-container">
              <img src="${project.image}" alt="${project.title}" class="project-thumb">
              <div class="project-stats">
                <div class="stat-badge">⭐ ${project.stars}</div>
                <div class="stat-badge">👁️ ${project.views}</div>
              </div>
              <div class="flip-hint">
                <span>🔄</span> Hover para explorar
              </div>
            </div>
            <div class="project-content">
              <div>
                <h3 class="project-title">${project.icon} ${project.title}</h3>
                <p class="project-description">${project.description}</p>
              </div>
              <div class="project-tech">
                ${project.tech.slice(0, 3).map(t => `<span class="tech-badge">${t}</span>`).join('')}
                ${project.tech.length > 3 ? `<span class="tech-badge">+${project.tech.length - 3}</span>` : ''}
              </div>
            </div>
          </div>
          
          <div class="project-card-back" style="background: linear-gradient(135deg, ${project.gradient});">
            <div class="project-back-content">
              <h3 class="project-back-title">${project.title}</h3>
              <p class="project-back-description">${project.description}</p>
              
              <div class="project-features">
                <h4 class="features-title">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
                  Recursos Chave
                </h4>
                <div class="features-grid-2col">
                  ${project.features.slice(0, 4).map(f => `
                    <div class="feature-item">
                      <div class="feature-dot"></div>
                      <span>${f}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
              
              <div class="project-tech-list">
                <h4 class="tech-list-title">Tecnologias</h4>
                <div class="tech-list">
                  ${project.tech.map(t => `<span class="tech-list-badge">${t}</span>`).join('')}
                </div>
              </div>
            </div>
            
            <div class="project-buttons">
              <a href="${project.github}" target="_blank" class="btn-code" onclick="event.stopPropagation();">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                Código
              </a>
              <a href="#" class="btn-demo" onclick="event.stopPropagation(); zoomProjectImage('${project.image}'); return false;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                Zoom
              </a>
            </div>
          </div>
        </div>
      `;

      if (projectsGrid) projectsGrid.appendChild(card);
    });

    if (PORTFOLIO_DATA.projects.length <= LIMIT) {
      if (toggleBtn) toggleBtn.style.display = "none";
    } else {
      if (toggleBtn) {
        toggleBtn.style.display = "inline-block";
        toggleBtn.textContent = showAll ? "Ver Menos" : `Ver Mais (${PORTFOLIO_DATA.projects.length - LIMIT})`;
      }
    }

    setupIntersectionObserver();
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      showAll = !showAll;
      draw();
    });
  }

  draw();
}

function renderTimeline() {
  const container = document.getElementById('experienceTimeline');
  if (!container) return;

  container.innerHTML = '';
  PORTFOLIO_DATA.experiences.forEach((exp, index) => {
    const item = document.createElement('div');
    item.className = "timeline-item";
    item.style.opacity = "0";

    item.innerHTML = `
      <div class="timeline-marker" style="box-shadow: 0 0 12px ${exp.color}80; background: ${exp.color};"></div>
      
      <div class="timeline-content">
        <div class="timeline-date" style="color: ${exp.color};">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/>
            <line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
          ${exp.period}
        </div>
        
        <h3 class="timeline-role">${exp.role}</h3>
        
        <div class="timeline-company">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
          </svg>
          ${exp.company}
        </div>
        
        <div class="timeline-location">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
          </svg>
          ${exp.location}
        </div>
        
        <p class="timeline-description">${exp.description}</p>
        
        <div class="timeline-achievements">
          <div class="timeline-achievements-title">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>
            </svg>
            Resultados Entregues
          </div>
          ${exp.achievements.map(ach => `
            <div class="timeline-achievement-item">
              <span class="achievement-check">✓</span>
              <span>${ach}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    container.appendChild(item);
  });
}

function startTypewriter() {
  const target = document.getElementById('typed');
  if (!target) return;

  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function tick() {
    const currentRole = PORTFOLIO_DATA.roles[roleIdx];

    if (isDeleting) {
      target.textContent = currentRole.substring(0, charIdx - 1);
      charIdx--;
      typingSpeed = 50;
    } else {
      target.textContent = currentRole.substring(0, charIdx + 1);
      charIdx++;
      typingSpeed = 100;
    }

    if (!isDeleting && charIdx === currentRole.length) {
      isDeleting = true;
      typingSpeed = 2000;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % PORTFOLIO_DATA.roles.length;
      typingSpeed = 500;
    }

    setTimeout(tick, typingSpeed);
  }

  tick();
}

const cube = document.getElementById('pythonCube');
const hero = document.getElementById('home');

if (cube && hero) {
  let rotX = -20;
  let rotY = 35;

  let targetRotX = -20;
  let targetRotY = 35;
  let isMouseOverHero = false;

  hero.addEventListener('mousemove', (e) => {
    isMouseOverHero = true;

    const normalizedX = (e.clientX / window.innerWidth) - 0.5;
    const normalizedY = (e.clientY / window.innerHeight) - 0.5;

    targetRotY = normalizedX * 90 + 35;
    targetRotX = -normalizedY * 90 - 20;
  });

  hero.addEventListener('mouseleave', () => {
    isMouseOverHero = false;
    targetRotX = -20;
    targetRotY = 35;
  });

  function updateCubeRotation() {
    if (!isMouseOverHero) {
      targetRotY += 0.15;
    }

    rotX += (targetRotX - rotX) * 0.05;
    rotY += (targetRotY - rotY) * 0.05;

    cube.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;

    requestAnimationFrame(updateCubeRotation);
  }

  updateCubeRotation();
}

function setupNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}

const logoLink = document.getElementById('logoLink');
if (logoLink) {
  logoLink.addEventListener('click', () => scrollToSection('home'));
}

function setupIntersectionObserver() {
  const animateElements = document.querySelectorAll('.feature-card, .timeline-item, .contact-item, .skill-card, .project-card');
  const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const fadeObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.transition = "all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)";
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";

        if (entry.target.classList.contains('skill-card')) {
          const bar = entry.target.querySelector('.skill-progress-bar');
          if (bar) {
            const finalWidth = bar.getAttribute('data-width');
            setTimeout(() => {
              bar.style.width = finalWidth;
            }, 100);
          }
        }

        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animateElements.forEach(el => {
    if (el.style.opacity !== "1") {
      el.style.transform = "translateY(30px)";
      fadeObserver.observe(el);
    }
  });
}

function setupMobileMenu() {
  const toggle = document.getElementById('navbarToggle');
  const menu = document.getElementById('mobileMenu');
  const links = document.querySelectorAll('.mobile-nav-link, .nav-link');

  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    menu.classList.toggle('active');
  });

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();

      const targetSection = link.getAttribute('data-section');
      scrollToSection(targetSection);

      toggle.classList.remove('active');
      menu.classList.remove('active');

      links.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });
}

function setupContactForm() {
  const form = document.getElementById('contactForm');
  const modal = document.getElementById('submitModal');
  const closeBtns = [
    document.getElementById('modalClose'),
    document.getElementById('modalOk'),
    document.getElementById('modalBackdrop')
  ];

  if (!form || !modal) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const payload = new URLSearchParams(formData).toString();

    const submitBtn = form.querySelector('.btn-submit');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>Enviando...</span> <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="animation: spin 1s linear infinite;"><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/></svg>`;

    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: payload
    })
      .then(response => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;

        if (response.ok) {
          modal.classList.add('active');
          form.reset();
        } else {
          alert("Ocorreu um erro no servidor do Netlify ao tentar enviar o formulário. Por favor, tente enviar diretamente por e-mail!");
        }
      })
      .catch(error => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        console.error("Form submit error:", error);
        alert("Houve um erro na sua conexão. Por favor, tente novamente.");
      });
  });

  closeBtns.forEach(btn => {
    if (btn) {
      btn.addEventListener('click', () => {
        modal.classList.remove('active');
      });
    }
  });
}

const scriptStyle = document.createElement('style');
scriptStyle.textContent = `
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`;
document.head.appendChild(scriptStyle);

function zoomProjectImage(imagePath) {
  const modal = document.getElementById('projectImageModal');
  const img = document.getElementById('projectModalImg');
  const closeBtns = [
    document.getElementById('projectModalClose'),
    document.getElementById('projectModalBackdrop')
  ];

  if (!modal || !img) return;

  img.src = imagePath;
  modal.classList.add('active');

  closeBtns.forEach(btn => {
    if (btn) {
      btn.addEventListener('click', () => {
        modal.classList.remove('active');
      });
    }
  });
}

function setupScrollTopBtn() {
  const btn = document.getElementById('scrollTopBtn');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function downloadResumeAction() {
  const url = (PORTFOLIO_DATA.contact && PORTFOLIO_DATA.contact.resumeUrl) || "#";
  if (url === "#") {
    alert("Currículo pronto para ser anexado! Adicione o link para o seu arquivo PDF no objeto de dados em 'script.js' para ativá-lo.");
  } else {
    window.open(url, "_blank");
  }
}