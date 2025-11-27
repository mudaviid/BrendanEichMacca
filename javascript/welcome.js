document.addEventListener("DOMContentLoaded", () => {
 
  const introWrapper = document.getElementById("intro-wrapper");
  const step1 = document.getElementById("texto_digitado");
  const step2 = document.getElementById("intro");
  const step3 = document.getElementById("step-name");
  const step4 = document.getElementById("step-curiosity");
  
  const nameInput = document.getElementById("user-name");
  const btnName = document.getElementById("btn-confirm-name");
  const curiosityWrapper = document.getElementById("curiosity-text-container");
  const btnExplore = document.getElementById("btn-explore");

 
  const mainSiteContainer = document.getElementById("main-site-container");
  const dynamicNamePlaceholders = document.querySelectorAll(".dynamic-name");

  
  const modalOverlay = document.getElementById("info-modal");
  const closeModalBtn = document.getElementById("close-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalContent = document.getElementById("modal-content");
  const modalIcon = document.getElementById("modal-icon");

  let userName = "Visitante";

  
  const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
  const scrollObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
      });
  }, observerOptions);

  function initScrollAnimations() {
      const elementsToReveal = document.querySelectorAll('.reveal-on-scroll');
      elementsToReveal.forEach(el => scrollObserver.observe(el));
  }


  const curiosidadesBrendan = [
    "Brendan Eich criou o JavaScript.",
    "Brendan Eich desenvolveu a primeira versão da linguagem em apenas 10 dias.",
    "Brendan Eich quase chamou sua criação de Mocha antes do nome JavaScript surgir.",
    "Brendan Eich trabalhou no navegador Netscape, um dos primeiros da internet.",
    "Brendan Eich ajudou a fundar a Mozilla, que depois criou o Firefox.",
    "Brendan Eich criou o SpiderMonkey, o primeiro motor que rodava JavaScript.",
    "Brendan Eich também criou o navegador Brave.",
    "Brendan Eich focou o Brave em privacidade, bloqueando anúncios por padrão.",
    "Brendan Eich estudou matemática e ciência da computação.",
    "Brendan Eich continua ativo e influente no mundo da tecnologia até hoje."
  ];


  const modalData = {
      'origem': {
          icon: '📜', title: 'Os 10 Dias de Maio',
          text: `
            <p>Em 1995, a <strong>Netscape</strong> estava em uma corrida contra a Microsoft pelo domínio da web. Eles precisavam de uma linguagem leve para rodar no navegador, algo que complementasse o Java (que era pesado e complexo).</p>
            <p><span class="highlight-text">[[NAME]]</span>, Brendan Eich foi contratado para fazer isso. Ele trabalhou sem parar por 10 dias. O resultado foi o <strong>Mocha</strong>, uma linguagem com sintaxe parecida com C, funções de Scheme e objetos baseados em protótipos de Self.</p>
            <p>Apesar de ter sido feito às pressas, a flexibilidade do JS permitiu que ele evoluísse para a linguagem mais usada do mundo.</p>`
      },
      'netscape': {
          icon: '🌐', title: 'A Era Netscape',
          text: `
            <p>O Netscape Navigator foi o primeiro navegador comercial de sucesso. Eich entrou na empresa em abril de 1995.</p>
            <p>Sua missão era criar uma linguagem de script que fosse acessível para designers e amadores, a "cola" da web. O lançamento do JavaScript no Netscape 2.0 marcou o início da web dinâmica, permitindo formulários interativos e pequenas animações.</p>`
      },
      'mozilla': {
          icon: '🦊', title: 'Fundação Mozilla',
          text: `
            <p>Quando a Microsoft venceu a primeira guerra dos navegadores com o Internet Explorer, a Netscape abriu seu código fonte. Eich foi fundamental nesse processo, ajudando a fundar a <strong>Mozilla.org</strong> em 1998.</p>
            <p>Como Arquiteto Chefe e depois CTO, ele liderou o desenvolvimento do <strong>Firefox</strong>, que reintroduziu a competição e a inovação na web, e supervisionou a evolução do motor JavaScript SpiderMonkey.</p>`
      },
      'brave': {
          icon: '🦁', title: 'Brave Browser',
          text: `
            <p>Em 2015, Eich fundou a <strong>Brave Software</strong>. Sua visão: a web atual está quebrada por causa de rastreadores e anúncios invasivos.</p>
            <p>O Brave bloqueia tudo isso por padrão, tornando a navegação muito mais rápida e segura. Além disso, introduziu o <strong>BAT (Basic Attention Token)</strong>, uma criptomoeda que recompensa usuários por sua atenção e paga criadores de conteúdo diretamente.</p>`
      },
      'v8': {
          icon: '⚡', title: 'Motor V8 & Performance',
          text: `
            <p>O JavaScript costumava ser lento. Mas com a chegada do motor <strong>V8</strong> do Google (usado no Chrome), o JS passou a ser compilado diretamente para código de máquina.</p>
            <p>Isso tornou a linguagem incrivelmente rápida, <span class="highlight-text">[[NAME]]</span>, permitindo rodar jogos 3D, editores de vídeo e aplicações complexas direto no navegador.</p>`
      },
      'node': {
          icon: '📦', title: 'Node.js: JS no Servidor',
          text: `
            <p>Por muito tempo, o JS vivia preso no navegador. O <strong>Node.js</strong> libertou a linguagem, permitindo que ela rodasse em servidores (backend).</p>
            <p>Hoje, empresas como Netflix, Uber e LinkedIn usam JavaScript em seus servidores para lidar com milhões de conexões simultâneas.</p>`
      },
      'wasm': {
          icon: '📱', title: 'WebAssembly (WASM)',
          text: `
            <p>Eich é um grande defensor do <strong>WebAssembly</strong>. É um formato que permite rodar código de outras linguagens (como C++ e Rust) no navegador com velocidade quase nativa.</p>
            <p>Isso não substitui o JS, mas trabalha junto com ele para criar uma web ainda mais poderosa.</p>`
      }
  };

  const tempoLeitura = 5000; 
  const intervaloTroca = 1000; 

  function sair(elemento) { elemento.classList.remove("active"); elemento.classList.add("exit-up"); }
  function entrar(elemento) { elemento.classList.remove("initial-hidden"); setTimeout(() => { elemento.classList.add("active"); }, 100); }

 
  setTimeout(() => {
    sair(step1);
    setTimeout(() => {
      entrar(step2);
      setTimeout(() => {
        sair(step2);
        setTimeout(() => {
          entrar(step3);
          setTimeout(() => nameInput.focus(), 500);
        }, intervaloTroca);
      }, tempoLeitura);
    }, intervaloTroca);
  }, tempoLeitura);


  function processarNome() {
    const nomeDigitado = nameInput.value.trim();
    if (nomeDigitado === "") {
        nameInput.style.borderBottomColor = "#ef4444"; 
        setTimeout(() => nameInput.style.borderBottomColor = "#a855f7", 500);
        return;
    }
    userName = nomeDigitado;
    sair(step3);
    const curiosidadeSorteada = curiosidadesBrendan[Math.floor(Math.random() * curiosidadesBrendan.length)];
    curiosityWrapper.innerHTML = `<div class="curiosity-intro">${userName}, você sabia que...</div><div class="highlight-fact">${curiosidadeSorteada}</div>`;
    setTimeout(() => { entrar(step4); }, intervaloTroca);
  }

  btnName.addEventListener("click", processarNome);
  nameInput.addEventListener("keypress", (e) => { if (e.key === "Enter") processarNome(); });


  btnExplore.addEventListener("click", () => {
    sair(step4);
    document.querySelectorAll('.blur-circle').forEach(circle => {
        circle.style.transition = "transform 1.5s ease-in-out, opacity 1.5s ease";
        circle.style.transform = "scale(3)";
        circle.style.opacity = "0.2";
    });

    setTimeout(() => {
        introWrapper.style.display = "none";
        document.body.classList.add('site-unlocked');
        dynamicNamePlaceholders.forEach(spot => spot.textContent = userName);
        mainSiteContainer.style.display = "flex"; 
        setTimeout(() => { mainSiteContainer.style.opacity = "1"; }, 50);
        
        setupModalButtons();
        setTimeout(initScrollAnimations, 100); 

    }, 800);
  });

 
  function setupModalButtons() {
      document.querySelectorAll('.open-modal-btn').forEach(btn => {
          btn.addEventListener('click', (e) => {
              e.preventDefault();
              const topic = btn.getAttribute('data-topic');
              if(modalData[topic]) {
                  modalTitle.textContent = modalData[topic].title;
                  modalIcon.textContent = modalData[topic].icon;
                  let personalizedText = modalData[topic].text.replace(/\[\[NAME\]\]/g, userName);
                  modalContent.innerHTML = personalizedText;
                  modalOverlay.classList.add('active');
              }
          });
      });
  }

  closeModalBtn.addEventListener('click', () => { modalOverlay.classList.remove('active'); });
  modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) modalOverlay.classList.remove('active'); });
});