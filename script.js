document.addEventListener('DOMContentLoaded', () => {
  const translations = {
    pt: {
      aboutTitle: 'Sobre Mim',
      aboutObjective:
        '<strong>Resumo Profissional:</strong> Editor de vídeo desde 2014, profissionalmente desde 2019, atuando também em produção audiovisual, som direto e marketing digital: social media, estratégia de conteúdo e vídeos para redes sociais.',
      marketingTitle: 'Marketing Digital e Conteúdo',
      marketingBody:
        '<p>Além de editar, eu planejo e publico conteúdo para redes sociais, do roteiro à análise dos resultados.</p>' +
        '<div class="mkt-case"><h3>Case · Nosso Olhar Carioca</h3>' +
        '<p><strong>Desafio:</strong> manter uma página sobre o Rio de Janeiro relevante no Instagram com conteúdo em vídeo frequente e com cara de cinema.</p>' +
        '<p><strong>O que eu faço:</strong> pautas, roteiros curtos, captação, edição, color grading, legendas e publicação dos Reels, e acompanho os resultados para ajustar ganchos e formatos.</p>' +
        '<p><strong>Resultado:</strong> página com cerca de 22 mil seguidores. <a href="https://www.instagram.com/nossoolharcarioca/" target="_blank" rel="noopener">Ver no Instagram</a></p></div>' +
        '<div class="mkt-case"><h3>Case · CoreboysHubClips</h3>' +
        '<p><strong>Desafio:</strong> transformar horas de live em vídeos curtos que prendam quem está rolando o feed no TikTok e no YouTube Shorts.</p>' +
        '<p><strong>O que eu faço:</strong> curadoria dos momentos com potencial de viralizar, gancho nos primeiros segundos, edição em ritmo de corte, legendas e publicação, e acompanho as métricas para repetir os formatos que funcionam.</p>' +
        '<p><strong>Resultado:</strong> vídeos com 2,2 milhões, 1,3 milhão, 810 mil e 742 mil visualizações orgânicas e cerca de 1 milhão de curtidas no TikTok. <a href="https://www.tiktok.com/@coreboyshubclips" target="_blank" rel="noopener">Ver no TikTok</a></p></div>' +
        '<ul>' +
        '<li><strong>Social media · Nosso Olhar Carioca (2025 – atual):</strong> pautas, roteiros curtos, captação e edição de Reels para uma página sobre o Rio com cerca de 22 mil seguidores, com foco em alcance e engajamento orgânico.</li>' +
        '<li><strong>Conteúdo para TikTok e YouTube Shorts · CoreboysHubClips:</strong> curadoria, edição e publicação de cortes, com vídeos de 2,2 milhões, 1,3 milhão e 810 mil visualizações e acompanhamento das métricas de cada post.</li>' +
        '<li><strong>Criação de conteúdo e copy · Lado B da Cena e @insidereismind:</strong> roteiros, carrosséis, legendas e newsletters no Substack sobre cinema e cultura pop, com gestão de comunidade.</li>' +
        '<li><strong>Captação de clientes:</strong> criei uma <a href="orcamento/">página de orçamento com calculadora</a> e faço prospecção por e-mail para os meus serviços de vídeo.</li>' +
        '</ul>' +
        '<p><strong>Tráfego pago (formação Meta Blueprint):</strong> Gerenciador de Anúncios da Meta, objetivos de campanha, públicos, orçamento e posicionamentos, Advantage+, conversões e otimização da veiculação.</p>' +
        '<p><strong>Ferramentas:</strong> Instagram, TikTok, YouTube Shorts, Google Analytics, Canva, CapCut, Notion, Google Planilhas e IA (ChatGPT, Gemini, Claude) para pesquisa e roteiro.</p>' +
        '<p><strong>Certificações:</strong> Meta Blueprint, 9 credenciais em publicidade e compra de mídia na Meta (2026) · Redes Sociais e Estratégias de Engajamento (Senac, 2026) · Google Analytics (Google).</p>',
      aboutEducation:
        '<strong>Formação Acadêmica:</strong> Comunicação Social – PUC-Rio, formado em Junho/2024.',
      aboutLanguages:
        '<strong>Idiomas:</strong><br>• Inglês: Avançado<br>• Espanhol: Avançado',

      youtubeTitle: 'Canal no YouTube',
      youtubeDesc:
        'Meu canal pessoal: vídeo-ensaios, cinema, games e cultura pop.',
      youtubeFeatured: 'Vídeos em Destaque',
      youtubeCta: 'Inscrever-se',

      portfolioTitle: 'Portfólio',
      filmsTitle: 'Trabalhos Selecionados',
      verticalTitle: 'Short-form · Redes Sociais',
      showreelCaption: 'Showreel 2026 · 1:28',
      equipmentTitle: 'Equipamentos:',
      designTitle: 'Design para Divulgação',
      designDesc: 'Pôsteres, flyers e identidade visual para divulgação em redes sociais e eventos.',

      roteirosTitle: 'Roteiros',
      semifinalistTitle: 'Roteiro Semifinalista',
      otherScreenplaysTitle: 'Outros Roteiros',

      skillsTitle: 'Habilidades Técnicas',
      experienceTitle: 'Experiência Profissional',

      projectTitle: 'Projeto Pessoal',
      projectDesc:
        "Perfil no TikTok sobre moda, cinema e música: <a href='https://www.tiktok.com/@ladobdacena' target='_blank'>Lado B da Cena</a>",

      certificatesTitle: 'Certificados',
      contactTitle: 'Contato',

      contactPhone: 'Telefone: (21) 9 7455-4444',
      contactEmail:
        "E-mail: <a href='mailto:lipereis99@hotmail.com'>lipereis99@hotmail.com</a>",
      contactLinkedIn:
        "LinkedIn: <a href='https://www.linkedin.com/in/felipe-gomes-0220b7247/' target='_blank'>Felipe Gomes</a>",

      ctaPortfolio: 'Ver Portfólio',
      ctaCvPt: 'Baixar CV · PT',
      ctaCvEn: 'Baixar CV · EN',
      themeLight: 'Modo Claro',
      themeDark: 'Modo Escuro',

      navAbout: 'Sobre',
      navYoutube: 'YouTube',
      navPortfolio: 'Portfólio',
      navDesign: 'Design',
      navMarketing: 'Marketing Digital',
      navRoteiros: 'Roteiros',
      navSkills: 'Habilidades',
      navExperience: 'Experiência',
      navContact: 'Contato',
    },

    en: {
      aboutTitle: 'About Me',
      aboutObjective:
        '<strong>Professional Summary:</strong> Video editor since 2014, professionally since 2019, also working in audiovisual production, direct sound and digital marketing: social media, content strategy and videos for social platforms.',
      marketingTitle: 'Digital Marketing & Content',
      marketingBody:
        '<p>Beyond editing, I plan and publish content for social media, from the script to the results.</p>' +
        '<div class="mkt-case"><h3>Case · Nosso Olhar Carioca</h3>' +
        '<p><strong>Challenge:</strong> keep an Instagram page about Rio de Janeiro relevant with frequent, cinematic video content.</p>' +
        '<p><strong>What I do:</strong> topics, short scripts, shooting, editing, color grading, captions and publishing the Reels, and I track results to adjust hooks and formats.</p>' +
        '<p><strong>Result:</strong> page with around 22K followers. <a href="https://www.instagram.com/nossoolharcarioca/" target="_blank" rel="noopener">See it on Instagram</a></p></div>' +
        '<div class="mkt-case"><h3>Case · CoreboysHubClips</h3>' +
        '<p><strong>Challenge:</strong> turn hours of livestream into short videos that stop people scrolling on TikTok and YouTube Shorts.</p>' +
        '<p><strong>What I do:</strong> pick the moments with viral potential, hook viewers in the first seconds, edit at clip pace, add captions and publish, and track metrics to repeat the formats that work.</p>' +
        '<p><strong>Result:</strong> videos with 2.2M, 1.3M, 810K and 742K organic views and around 1M likes on TikTok. <a href="https://www.tiktok.com/@coreboyshubclips" target="_blank" rel="noopener">See it on TikTok</a></p></div>' +
        '<ul>' +
        '<li><strong>Social media · Nosso Olhar Carioca (2025 – present):</strong> topics, short scripts, shooting and editing Reels for an Instagram page about Rio with around 22K followers, focused on organic reach and engagement.</li>' +
        '<li><strong>TikTok & YouTube Shorts content · CoreboysHubClips:</strong> curating, editing and publishing clips, with videos at 2.2M, 1.3M and 810K views and per-post performance tracking.</li>' +
        '<li><strong>Content creation & copywriting · Lado B da Cena and @insidereismind:</strong> scripts, carousels, captions and Substack newsletters about cinema and pop culture, plus community management.</li>' +
        '<li><strong>Client acquisition:</strong> I built a <a href="orcamento/">quote page with a price calculator</a> and run email prospecting for my video services.</li>' +
        '</ul>' +
        '<p><strong>Paid social (Meta Blueprint training):</strong> Meta Ads Manager, campaign objectives, audiences, budget and placements, Advantage+, conversions and delivery optimization.</p>' +
        '<p><strong>Tools:</strong> Instagram, TikTok, YouTube Shorts, Google Analytics, Canva, CapCut, Notion, Google Sheets and AI (ChatGPT, Gemini, Claude) for research and scripting.</p>' +
        '<p><strong>Certifications:</strong> Meta Blueprint, 9 credentials in Meta advertising and media buying (2026) · Social Media and Engagement Strategies (Senac, 2026) · Google Analytics (Google).</p>',
      aboutEducation:
        '<strong>Education:</strong> Social Communication – PUC-Rio, graduated in June 2024.',
      aboutLanguages:
        '<strong>Languages:</strong><br>• English: Advanced<br>• Spanish: Advanced',

      youtubeTitle: 'YouTube Channel',
      youtubeDesc:
        'My personal channel: video essays, cinema, games and pop culture.',
      youtubeFeatured: 'Featured Videos',
      youtubeCta: 'Subscribe',

      portfolioTitle: 'Portfolio',
      filmsTitle: 'Selected Work',
      verticalTitle: 'Short-form · Social Media',
      showreelCaption: 'Showreel 2026 · 1:28',
      equipmentTitle: 'Equipment:',
      designTitle: 'Promotional Design',
      designDesc: 'Posters, flyers and visual identity to promote content on social media and events.',

      roteirosTitle: 'Screenplays',
      semifinalistTitle: 'Semifinalist Screenplay',
      otherScreenplaysTitle: 'Other Screenplays',

      skillsTitle: 'Technical Skills',
      experienceTitle: 'Professional Experience',

      projectTitle: 'Personal Project',
      projectDesc:
        "TikTok profile about fashion, cinema, and music: <a href='https://www.tiktok.com/@ladobdacena' target='_blank'>Lado B da Cena</a>",

      certificatesTitle: 'Certificates',
      contactTitle: 'Contact',

      contactPhone: 'Phone: (21) 9 7455-4444',
      contactEmail:
        "Email: <a href='mailto:lipereis99@hotmail.com'>lipereis99@hotmail.com</a>",
      contactLinkedIn:
        "LinkedIn: <a href='https://www.linkedin.com/in/felipe-gomes-0220b7247/' target='_blank'>Felipe Gomes</a>",

      ctaPortfolio: 'View Portfolio',
      ctaCvPt: 'Download CV · PT',
      ctaCvEn: 'Download CV · EN',
      themeLight: 'Light Mode',
      themeDark: 'Dark Mode',

      navAbout: 'About',
      navYoutube: 'YouTube',
      navPortfolio: 'Portfolio',
      navDesign: 'Design',
      navMarketing: 'Digital Marketing',
      navRoteiros: 'Screenplays',
      navSkills: 'Skills',
      navExperience: 'Experience',
      navContact: 'Contact',
    },
  };

  const root = document.documentElement;
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) root.setAttribute('data-theme', savedTheme);

  let currentLanguage =
    localStorage.getItem('language') ||
    (navigator.language.startsWith('en') ? 'en' : 'pt');

  const languageSelect = document.getElementById('language-select');
  languageSelect.value = currentLanguage;
  updateContent();

  window.changeLanguage = function () {
    currentLanguage = languageSelect.value;
    localStorage.setItem('language', currentLanguage);
    updateContent();
  };

  function updateContent() {
    const lang = translations[currentLanguage];
    if (!lang) return;

    document.getElementById('about-title').textContent = lang.aboutTitle;
    document.getElementById('about-objective').innerHTML = lang.aboutObjective;
    document.getElementById('about-education').innerHTML = lang.aboutEducation;
    document.getElementById('about-languages').innerHTML = lang.aboutLanguages;

    document.getElementById('youtube-title').textContent = lang.youtubeTitle;
    document.getElementById('youtube-desc').textContent = lang.youtubeDesc;
    document.getElementById('youtube-featured-title').textContent =
      lang.youtubeFeatured;
    document.getElementById('youtube-cta').textContent = lang.youtubeCta;

    document.getElementById('portfolio-title').textContent =
      lang.portfolioTitle;
    document.getElementById('films-title').textContent = lang.filmsTitle;
    document.getElementById('vertical-title').textContent = lang.verticalTitle;
    document.getElementById('showreel-caption').textContent = lang.showreelCaption;
    document.getElementById('equipment-title').textContent = lang.equipmentTitle;
    document.getElementById('design-title').textContent = lang.designTitle;
    document.getElementById('design-desc').textContent = lang.designDesc;
    document.getElementById('marketing-title').textContent = lang.marketingTitle;
    document.getElementById('marketing-body').innerHTML = lang.marketingBody;

    document.getElementById('roteiros-title').textContent = lang.roteirosTitle;
    document.getElementById('semifinalist-title').textContent =
      lang.semifinalistTitle;
    document.getElementById('other-screenplays-title').textContent =
      lang.otherScreenplaysTitle;

    document.getElementById('skills-title').textContent = lang.skillsTitle;
    document.getElementById('experience-title').textContent =
      lang.experienceTitle;

    document.getElementById('project-title').textContent = lang.projectTitle;
    document.getElementById('project-desc').innerHTML = lang.projectDesc;

    document.getElementById('certificates-title').textContent =
      lang.certificatesTitle;

    document.getElementById('contact-title').textContent = lang.contactTitle;
    document.getElementById('contact-phone').innerHTML = lang.contactPhone;
    document.getElementById('contact-email').innerHTML = lang.contactEmail;
    document.getElementById('contact-linkedin').innerHTML =
      lang.contactLinkedIn;

    document.getElementById('cta-portfolio').textContent = lang.ctaPortfolio;
    document.getElementById('cta-cv-pt').textContent = lang.ctaCvPt;
    document.getElementById('cta-cv-en').textContent = lang.ctaCvEn;

    const themeToggleBtn = document.getElementById('themeToggle');
    const isLightTheme = document.documentElement.getAttribute('data-theme') === 'light';
    themeToggleBtn.textContent = isLightTheme ? lang.themeDark : lang.themeLight;

    document.getElementById('nav-about').textContent = lang.navAbout;
    document.getElementById('nav-youtube').textContent = lang.navYoutube;
    document.getElementById('nav-portfolio').textContent = lang.navPortfolio;
    document.getElementById('nav-design').textContent = lang.navDesign;
    document.getElementById('nav-marketing').textContent = lang.navMarketing;
    document.getElementById('nav-roteiros').textContent = lang.navRoteiros;
    document.getElementById('nav-skills').textContent = lang.navSkills;
    document.getElementById('nav-experience').textContent = lang.navExperience;
    document.getElementById('nav-contact').textContent = lang.navContact;
  }

  // CANAL DO YOUTUBE (@reisocriador) - vídeos em destaque
  // Para adicionar: use o ID do vídeo (watch?v=ID) em https://www.youtube.com/embed/ID
  const youtubeFeatured = [
    {
      title: '13 anos esperando o GTA 6… e eu nem vou jogar',
      url: 'https://www.youtube.com/embed/AF9RufiXu1A',
    },
    {
      title: 'Hollywood não consegue deixar essa história em paz. E talvez tenha um motivo…',
      url: 'https://www.youtube.com/embed/T07afyg31zU',
    },
  ];

  // PORTFÓLIO — 8 trabalhos selecionados.
  // role: função no projeto (aparece abaixo do título). Deixe '' se não quiser mostrar.
  const films = [
    {
      title: 'O mundo que ela trouxe · Documentário (2026)',
      role: 'Direção · Direção de Fotografia · Edição',
      url: 'https://www.youtube.com/embed/o2RNlff0gdg',
    },
    {
      title: 'Incertezas · Videoclipe (2024)',
      role: 'Direção · Câmera · Edição',
      url: 'https://www.youtube.com/embed/zlg6i-vp2tU',
    },
    {
      title: 'Vestido de Noiva · Curta-metragem (2024)',
      role: 'Som Direto · Montagem',
      url: 'https://player.vimeo.com/video/1121862329',
    },
    {
      title: 'HIGH · High Company (2024)',
      role: 'Videomaker',
      url: 'https://player.vimeo.com/video/1121867258',
    },
    {
      title: 'O que os videogames me ensinaram sobre contar histórias',
      role: 'Vídeo-ensaio · Canal Reis, o Criador',
      url: 'https://www.youtube.com/embed/-i2qpSbiT2Q',
    },
    {
      title: 'Yosemite (2026)',
      role: '',
      url: 'https://player.vimeo.com/video/1157398045',
    },
  ];

  const verticals = [
    {
      title: 'CoreboysHubClips (2025)',
      role: 'Edição short-form · TikTok / YouTube',
      url: 'https://www.tiktok.com/embed/7561680704942230815',
    },
    {
      title: 'Scarface',
      role: '',
      url: 'https://www.tiktok.com/embed/7494026388328959238',
    },
  ];

  function renderGallery(containerId, items) {
    const container = document.getElementById(containerId);
    items.forEach((v) => {
      const card = document.createElement('div');
      card.className = 'video-card';
      const role = v.role ? `<p class="video-role">${v.role}</p>` : '';
      card.innerHTML = `<iframe src="${v.url}" loading="lazy" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe><h3>${v.title}</h3>${role}`;
      container.appendChild(card);
    });
  }

  renderGallery('youtube-gallery', youtubeFeatured);
  renderGallery('video-gallery', films);
  renderGallery('vertical-gallery', verticals);

  // DESIGN
  const designWorks = [
    { title: 'Cilada Poster', img: './design/cilada_poster.png' },
    { title: 'Mbappé', img: './design/mbappe.jpg' },
    { title: 'Nights', img: './design/nights_poster.png' },
    { title: 'Estado de Emergencia', img: './design/poster_ruido.png ' },
    { title: 'Skate Logo', img: './design/reis_skate_logo.png ' },
    { title: 'WHATMORE Flyer', img: './design/whatmore_poster.png ' },
    { title: 'Marty Supreme Poster', img: './design/martysupremeposter.png ' },
    { title: 'ASAP ROCKY', img: './design/dontbedumbbrutalista.jpeg' },
  ];

  const designGallery = document.getElementById('design-gallery');
  designWorks.forEach((d) => {
    const card = document.createElement('div');
    card.className = 'design-card';
    card.innerHTML = `
      <img src="${d.img}" alt="${d.title}">
      <h3>${d.title}</h3>
    `;
    designGallery.appendChild(card);
  });

  // Scroll suave
  document.querySelectorAll('nav a').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const id = a.getAttribute('href').substring(1);
      document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Tema claro/escuro
  const themeToggleBtn = document.getElementById('themeToggle');
  themeToggleBtn.addEventListener('click', () => {
    const isLight = root.getAttribute('data-theme') === 'light';
    root.setAttribute('data-theme', isLight ? 'dark' : 'light');
    localStorage.setItem('theme', isLight ? 'dark' : 'light');
    updateContent();
  });

  // Timecode (24fps, desde o carregamento da página)
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tc = document.getElementById('tc');
  const tcStart = performance.now();
  const pad = (n) => String(n).padStart(2, '0');
  function tick(now) {
    const elapsed = now - tcStart;
    const totalFrames = Math.floor((elapsed / 1000) * 24);
    const ff = totalFrames % 24;
    const totalSeconds = Math.floor(totalFrames / 24);
    const ss = totalSeconds % 60;
    const mm = Math.floor(totalSeconds / 60) % 60;
    const hh = Math.floor(totalSeconds / 3600);
    tc.textContent = `${pad(hh)}:${pad(mm)}:${pad(ss)}:${pad(ff)}`;
    if (reducedMotion) { setTimeout(() => tick(performance.now()), 1000); }
    else { requestAnimationFrame(tick); }
  }
  requestAnimationFrame(tick);

  // Cursor customizado (viewfinder reticle)
  const cursor = document.getElementById('cursor');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (finePointer && cursor) {
    window.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    });
    document.querySelectorAll('a, button, .video-card, .design-card, .screenplay-card').forEach((el) => {
      el.addEventListener('mouseenter', () => cursor.classList.add('active'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
    });
  }

  // Scroll reveal + réguas de perfuração
  const revealTargets = document.querySelectorAll('.reveal, .filmrule');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0, rootMargin: '0px 0px -80px 0px' });
  revealTargets.forEach((el) => io.observe(el));
});
