document.documentElement.classList.add('js');

const menuToggle = document.querySelector('.menu-toggle');
const menuLinks = document.getElementById('menu-links');

if (menuToggle && menuLinks) {
  const fecharMenu = () => {
    menuLinks.classList.remove('aberto');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu');
  };

  menuToggle.addEventListener('click', () => {
    const aberto = menuLinks.classList.toggle('aberto');
    menuToggle.setAttribute('aria-expanded', String(aberto));
    menuToggle.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
  });

  menuLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', fecharMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuLinks.classList.contains('aberto')) {
      fecharMenu();
      menuToggle.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (
      menuLinks.classList.contains('aberto') &&
      !menuLinks.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      fecharMenu();
    }
  });
}

const voltarTopo = document.querySelector('.voltar-topo');

if (voltarTopo) {
  const atualizarBotao = () => {
    voltarTopo.classList.toggle('visivel', window.scrollY > 400);
  };

  atualizarBotao();
  window.addEventListener('scroll', atualizarBotao, { passive: true });

  voltarTopo.addEventListener('click', () => {
    const reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduzMovimento ? 'auto' : 'smooth' });
  });
}

const secoes = document.querySelectorAll('main section[id]');
const linksMenu = document.querySelectorAll('.menu-links a');

if ('IntersectionObserver' in window && secoes.length && linksMenu.length) {
  const observerSecoes = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          linksMenu.forEach((link) => {
            const ativo = link.getAttribute('href') === `#${entry.target.id}`;
            link.classList.toggle('ativo', ativo);

            if (ativo) {
              link.setAttribute('aria-current', 'location');
            } else {
              link.removeAttribute('aria-current');
            }
          });
        }
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );

  secoes.forEach((secao) => observerSecoes.observe(secao));
}

const linkInicio = document.querySelector('.menu-links a[href="#home"]');

if (linkInicio) {
  const atualizarInicio = () => {
    const noTopo = window.scrollY < 200;
    linkInicio.classList.toggle('ativo', noTopo);

    if (noTopo) {
      linkInicio.setAttribute('aria-current', 'location');
    } else {
      linkInicio.removeAttribute('aria-current');
    }
  };

  atualizarInicio();
  window.addEventListener('scroll', atualizarInicio, { passive: true });
}

const elementosRevelar = document.querySelectorAll('.revelar');

if (elementosRevelar.length) {
  if ('IntersectionObserver' in window) {
    const observerRevelar = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visivel');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: '0px 0px -10% 0px' }
    );

    elementosRevelar.forEach((el) => observerRevelar.observe(el));
  } else {
    elementosRevelar.forEach((el) => el.classList.add('visivel'));
  }
}

const videoMoldura = document.querySelector('.video-moldura');

if (videoMoldura) {
  const videoCapa = videoMoldura.querySelector('.video-capa');
  const videoPlay = videoMoldura.querySelector('.video-play');
  const videoTexto = videoPlay ? videoPlay.querySelector('span') : null;
  const videoIdValido = (id) => /^[\w-]{11}$/.test(id);
  const idInicial = (videoMoldura.dataset.video || '').trim();
  const poster = videoMoldura.dataset.poster;

  if (videoCapa) {
    videoCapa.src = videoIdValido(idInicial)
      ? `https://i.ytimg.com/vi/${idInicial}/hqdefault.jpg`
      : poster || videoCapa.src;
  }

  if (videoPlay && videoIdValido(idInicial)) {
    videoPlay.disabled = false;
    videoPlay.setAttribute('aria-label', 'Assistir Vídeo do Arraial');

    if (videoTexto) {
      videoTexto.textContent = 'Assistir vídeo';
    }

    videoPlay.addEventListener('click', () => {
      const id = (videoMoldura.dataset.video || '').trim();

      if (!videoIdValido(id)) {
        return;
      }

      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`;
      iframe.title = 'Vídeo do Arraial';
      iframe.allow =
        'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';

      videoMoldura.replaceChildren(iframe);
      iframe.focus();
    });
  }
}

const videoCurto = document.querySelector('.video-curto-player');
const videoCurtoFallback = document.querySelector('.video-curto-fallback');

if (videoCurto && videoCurtoFallback) {
  videoCurto.addEventListener('error', () => {
    videoCurtoFallback.hidden = false;
  });
}

const filtrosRegistro = Array.from(document.querySelectorAll('.registro-filtro'));
const cardsRegistro = Array.from(document.querySelectorAll('.registro-grade .registro-card'));
const modalRegistro = document.querySelector('.registro-modal');
const contadorRegistro = document.querySelector('.registro-contador');

if (cardsRegistro.length && modalRegistro) {
  const imgModal = modalRegistro.querySelector('.registro-modal-img');
  const tagModal = modalRegistro.querySelector('.registro-modal-tag');
  const tituloModal = modalRegistro.querySelector('#registro-modal-titulo');
  const descricaoModal = modalRegistro.querySelector('.registro-modal-descricao');
  const fecharModal = modalRegistro.querySelector('.registro-modal-fechar');
  const anteriorModal = modalRegistro.querySelector('.registro-modal-anterior');
  const proximoModal = modalRegistro.querySelector('.registro-modal-proxima');

  if (imgModal && tagModal && tituloModal && descricaoModal) {
    const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let indiceAtual = 0;
    let cartaoOrigem = null;
    let filtroAtual = 'todos';
    let timerFiltro;

    const cardsVisiveis = () =>
      cardsRegistro.filter(
        (card) => filtroAtual === 'todos' || card.dataset.categoria === filtroAtual
      );

    const atualizarContador = () => {
      if (!contadorRegistro) {
        return;
      }

      const total = cardsVisiveis().length;
      contadorRegistro.textContent = `${total} ${total === 1 ? 'registro' : 'registros'}`;
    };

    const aplicarFiltro = (filtro) => {
      filtroAtual = filtro;

      filtrosRegistro.forEach((botao) => {
        botao.setAttribute('aria-pressed', String(botao.dataset.filtro === filtro));
      });

      window.clearTimeout(timerFiltro);
      cardsRegistro.forEach((card) => {
        const visivel = filtroAtual === 'todos' || card.dataset.categoria === filtroAtual;

        card.toggleAttribute('inert', !visivel);
        card.setAttribute('aria-hidden', String(!visivel));

        if (visivel) {
          card.classList.remove('oculto', 'saindo');
        } else {
          card.classList.add('saindo');
        }
      });

      atualizarContador();

      const finalizar = () => {
        cardsRegistro.forEach((card) => {
          const visivel = filtroAtual === 'todos' || card.dataset.categoria === filtroAtual;

          card.classList.toggle('oculto', !visivel);
          card.classList.remove('saindo');
        });
      };

      if (semMovimento) {
        finalizar();
        return;
      }

      timerFiltro = window.setTimeout(finalizar, 220);
    };

    const atualizarModal = (card) => {
      if (!card) {
        return;
      }

      imgModal.src = card.dataset.imagem;
      imgModal.alt = card.dataset.titulo;
      tagModal.textContent = card.dataset.tag;
      tituloModal.textContent = card.dataset.titulo;
      descricaoModal.textContent = card.dataset.descricao;
    };

    const abrirModal = (card, origem) => {
      const visiveis = cardsVisiveis();
      const indice = visiveis.indexOf(card);

      indiceAtual = indice >= 0 ? indice : 0;
      cartaoOrigem = origem || null;
      atualizarModal(visiveis[indiceAtual]);

      if (typeof modalRegistro.showModal === 'function') {
        modalRegistro.showModal();
      } else {
        modalRegistro.setAttribute('open', '');
      }
    };

    const fecharModalDialog = () => {
      if (typeof modalRegistro.close === 'function') {
        modalRegistro.close();
      } else {
        modalRegistro.removeAttribute('open');

        if (cartaoOrigem) {
          cartaoOrigem.focus({ preventScroll: true });
          cartaoOrigem = null;
        }
      }
    };

    const navegarModal = (direcao) => {
      const visiveis = cardsVisiveis();

      if (!visiveis.length) {
        return;
      }

      indiceAtual = (indiceAtual + direcao + visiveis.length) % visiveis.length;
      atualizarModal(visiveis[indiceAtual]);
    };

    cardsRegistro.forEach((card) => {
      const botao = card.querySelector('.registro-cartao');

      if (botao) {
        botao.addEventListener('click', () => abrirModal(card, botao));
      }
    });

    filtrosRegistro.forEach((botao) => {
      botao.addEventListener('click', () => aplicarFiltro(botao.dataset.filtro));
    });

    if (fecharModal) {
      fecharModal.addEventListener('click', fecharModalDialog);
    }

    if (anteriorModal) {
      anteriorModal.addEventListener('click', () => navegarModal(-1));
    }

    if (proximoModal) {
      proximoModal.addEventListener('click', () => navegarModal(1));
    }

    modalRegistro.addEventListener('click', (event) => {
      if (event.target === modalRegistro) {
        fecharModalDialog();
      }
    });

    modalRegistro.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        navegarModal(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        navegarModal(1);
      }
    });

    modalRegistro.addEventListener('close', () => {
      if (cartaoOrigem) {
        cartaoOrigem.focus({ preventScroll: true });
        cartaoOrigem = null;
      }
    });

    atualizarContador();
  }
}

const percursoPainel = document.querySelector('.percurso-painel');

if (percursoPainel) {
  const trilha = percursoPainel.querySelector('.percurso-trilha');
  const marcos = Array.from(percursoPainel.querySelectorAll('.percurso-marco'));
  const passos = Array.from(percursoPainel.querySelectorAll('.percurso-passo'));
  const progresso = percursoPainel.querySelector('.percurso-stepper-progresso');
  const chapeu = percursoPainel.querySelector('[data-percurso-chapeu]');
  const linha = percursoPainel.querySelector('.percurso-cobra-linha');
  const status = percursoPainel.querySelector('[data-percurso-status]');
  const setaAnterior = percursoPainel.querySelector('.percurso-seta--anterior');
  const setaProxima = percursoPainel.querySelector('.percurso-seta--proxima');

  if (trilha && marcos.length && passos.length && linha && chapeu) {
    const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const comprimento = linha.getTotalLength();
    const pontosMarco = marcos.map((marco) => {
      const x = Number(marco.dataset.x);
      let inicio = 0;
      let fim = comprimento;

      for (let i = 0; i < 24; i += 1) {
        const meio = (inicio + fim) / 2;

        if (linha.getPointAtLength(meio).x < x) {
          inicio = meio;
        } else {
          fim = meio;
        }
      }

      return linha.getPointAtLength((inicio + fim) / 2);
    });

    let indiceAtual = 0;
    let posicaoChapeu = { x: pontosMarco[0].x, y: pontosMarco[0].y };
    let animacaoChapeu = null;
    let travarSync = false;
    let timerSync;
    let timerScroll;
    let arrastando = false;
    let capturado = false;
    let pontoInicial = 0;
    let scrollInicial = 0;
    let distanciaArraste = 0;

    const centroMarco = (marco) => marco.offsetLeft;

    const moverChapeu = (destino, animar) => {
      if (animacaoChapeu !== null) {
        window.cancelAnimationFrame(animacaoChapeu);
        animacaoChapeu = null;
      }

      if (!animar) {
        posicaoChapeu = { x: destino.x, y: destino.y };
        chapeu.setAttribute('transform', `translate(${posicaoChapeu.x} ${posicaoChapeu.y})`);
        return;
      }

      const animarPasso = () => {
        posicaoChapeu.x += (destino.x - posicaoChapeu.x) * 0.14;
        posicaoChapeu.y += (destino.y - posicaoChapeu.y) * 0.14;
        chapeu.setAttribute('transform', `translate(${posicaoChapeu.x} ${posicaoChapeu.y})`);

        if (
          Math.abs(destino.x - posicaoChapeu.x) > 0.4 ||
          Math.abs(destino.y - posicaoChapeu.y) > 0.4
        ) {
          animacaoChapeu = window.requestAnimationFrame(animarPasso);
        } else {
          posicaoChapeu = { x: destino.x, y: destino.y };
          chapeu.setAttribute('transform', `translate(${posicaoChapeu.x} ${posicaoChapeu.y})`);
          animacaoChapeu = null;
        }
      };

      animacaoChapeu = window.requestAnimationFrame(animarPasso);
    };

    const atualizarInterface = (indice) => {
      marcos.forEach((marco, i) => {
        marco.classList.toggle('ativo', i === indice);
      });

      passos.forEach((passo, i) => {
        passo.classList.toggle('ativo', i === indice);

        if (i === indice) {
          passo.setAttribute('aria-current', 'step');
        } else {
          passo.removeAttribute('aria-current');
        }
      });

      if (progresso) {
        const total = marcos.length > 1 ? marcos.length - 1 : 1;
        progresso.style.width = `${(indice / total) * 100}%`;
      }

      if (setaAnterior) {
        setaAnterior.disabled = indice === 0;
      }

      if (setaProxima) {
        setaProxima.disabled = indice === marcos.length - 1;
      }

      if (status) {
        const ano = marcos[indice].querySelector('.linha-ano');
        const titulo = marcos[indice].querySelector('h4');
        status.textContent = `Marco ${indice + 1} de ${marcos.length}: ${ano ? ano.textContent : ''}, ${titulo ? titulo.textContent : ''}.`;
      }

      moverChapeu(pontosMarco[indice], !semMovimento);
    };

    const rolarPara = (indice, suave) => {
      trilha.scrollTo({
        left: centroMarco(marcos[indice]) - trilha.clientWidth / 2,
        behavior: suave ? 'smooth' : 'auto'
      });
    };

    const definirAtivo = (indice, centralizar = true) => {
      indiceAtual = Math.max(0, Math.min(marcos.length - 1, indice));
      atualizarInterface(indiceAtual);

      if (!centralizar) {
        return;
      }

      rolarPara(indiceAtual, !semMovimento);
      travarSync = true;
      window.clearTimeout(timerSync);
      timerSync = window.setTimeout(() => {
        travarSync = false;
      }, semMovimento ? 80 : 550);
    };

    const detectarCentro = () => {
      const centroVisual = trilha.scrollLeft + trilha.clientWidth / 2;
      let maisProximo = 0;
      let menorDistancia = Infinity;

      marcos.forEach((marco, i) => {
        const distancia = Math.abs(centroMarco(marco) - centroVisual);

        if (distancia < menorDistancia) {
          menorDistancia = distancia;
          maisProximo = i;
        }
      });

      if (maisProximo !== indiceAtual) {
        definirAtivo(maisProximo, false);
      }
    };

    passos.forEach((passo) => {
      passo.addEventListener('click', () => definirAtivo(Number(passo.dataset.indice)));
    });

    marcos.forEach((marco, indice) => {
      marco.addEventListener('click', (event) => {
        if (distanciaArraste > 6) {
          return;
        }

        const destino = event.target.closest('[data-percurso-destino]');
        definirAtivo(destino ? Number(destino.dataset.percursoDestino) : indice);
      });
    });

    if (setaAnterior) {
      setaAnterior.addEventListener('click', () => definirAtivo(indiceAtual - 1));
    }

    if (setaProxima) {
      setaProxima.addEventListener('click', () => definirAtivo(indiceAtual + 1));
    }

    percursoPainel.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        definirAtivo(indiceAtual - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        definirAtivo(indiceAtual + 1);
      } else if (event.key === 'Home') {
        event.preventDefault();
        definirAtivo(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        definirAtivo(marcos.length - 1);
      }
    });

    trilha.addEventListener('scroll', () => {
      if (travarSync) {
        return;
      }

      window.clearTimeout(timerScroll);
      timerScroll = window.setTimeout(detectarCentro, 80);
    }, { passive: true });

    trilha.addEventListener('wheel', (event) => {
      const delta = Math.abs(event.deltaY) > Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
      const maximo = trilha.scrollWidth - trilha.clientWidth;
      const podeMover =
        (delta > 0 && trilha.scrollLeft < maximo - 1) ||
        (delta < 0 && trilha.scrollLeft > 1);

      if (!podeMover) {
        return;
      }

      event.preventDefault();
      trilha.scrollLeft += delta;
    }, { passive: false });

    trilha.addEventListener('pointerdown', (event) => {
      if (event.pointerType === 'mouse' && event.button !== 0) {
        return;
      }

      arrastando = true;
      capturado = false;
      pontoInicial = event.clientX;
      scrollInicial = trilha.scrollLeft;
      distanciaArraste = 0;
      trilha.classList.add('arrastando');
    });

    trilha.addEventListener('pointermove', (event) => {
      if (!arrastando) {
        return;
      }

      distanciaArraste = Math.max(distanciaArraste, Math.abs(event.clientX - pontoInicial));

      if (distanciaArraste <= 4) {
        return;
      }

      if (!capturado) {
        trilha.setPointerCapture(event.pointerId);
        capturado = true;
      }

      trilha.scrollLeft = scrollInicial - (event.clientX - pontoInicial);
      event.preventDefault();
    });

    const finalizarArraste = () => {
      if (!arrastando) {
        return;
      }

      arrastando = false;
      capturado = false;
      trilha.classList.remove('arrastando');
      detectarCentro();
      window.setTimeout(() => {
        distanciaArraste = 0;
      }, 0);
    };

    window.addEventListener('pointerup', finalizarArraste);
    window.addEventListener('pointercancel', finalizarArraste);

    window.addEventListener('resize', () => {
      rolarPara(indiceAtual, false);
    });

    atualizarInterface(0);
  }
}

const agendaItens = document.querySelectorAll('.agenda .etapa-item, .agenda .ponto-rota');
const detalheEtiqueta = document.getElementById('detalhe-etiqueta');
const detalheTitulo = document.getElementById('detalhe-titulo');
const detalheDescricao = document.getElementById('detalhe-descricao');
const mapaAlternar = document.getElementById('alternar-mapa');
const mapaWrapper = document.querySelector('.agenda .mapa-wrapper');

const AGENDA_PONTOS = [
  {
    etiqueta: 'Início',
    titulo: 'Onde Começa • Concentração (08h00 – 09h00)',
    descricao: 'Início na Praça da República, onde brincantes, músicos, pernaltas e o boi se reúnem para aquecer, ajustar o chapéu de fitas e dar início à caminhada.'
  },
  {
    etiqueta: 'Passagem 1',
    titulo: 'Saída e Avanço (09h00)',
    descricao: 'A banda puxa o cortejo pela Av. Presidente Vargas e o público acompanha nas ruas.'
  },
  {
    etiqueta: 'Passagem 2',
    titulo: 'Pontos de Passagem (Meio do trajeto)',
    descricao: 'Trajeto pela Rua Municipalidade com encontros festivos e troca de energia com os brincantes.'
  },
  {
    etiqueta: 'Término',
    titulo: 'Onde Termina • Chegada e Encerramento (Fim do cortejo)',
    descricao: 'Término na Praça Waldemar Henrique, onde o cortejo se reencontra para a celebração final e o show de encerramento.'
  }
];

if (agendaItens.length && detalheEtiqueta && detalheTitulo && detalheDescricao) {
  const selecionarPonto = (indice) => {
    const ponto = AGENDA_PONTOS[indice];

    if (!ponto) {
      return;
    }

    agendaItens.forEach((item) => {
      const ativo = Number(item.dataset.indice) === indice;
      const alvoAria = item.classList.contains('etapa-item') ? item.querySelector('.etapa-gatilho') : item;

      item.classList.toggle('ativo', ativo);
      alvoAria.setAttribute('aria-pressed', String(ativo));
    });

    detalheEtiqueta.textContent = ponto.etiqueta;
    detalheTitulo.textContent = ponto.titulo;
    detalheDescricao.textContent = ponto.descricao;
  };

  agendaItens.forEach((item) => {
    const indice = Number(item.dataset.indice);

    item.addEventListener('mouseenter', () => selecionarPonto(indice));
    item.addEventListener('focusin', () => selecionarPonto(indice));
    item.addEventListener('click', () => selecionarPonto(indice));
    item.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') {
        return;
      }

      event.preventDefault();
      selecionarPonto(indice);
    });
  });

  selecionarPonto(0);
}

if (mapaAlternar && mapaWrapper) {
  mapaAlternar.addEventListener('click', () => {
    const esquematico = mapaWrapper.classList.toggle('modo-esquematico');

    mapaAlternar.textContent = esquematico ? 'Ver Mapa Urbano' : 'Ver Esquemático';
    mapaAlternar.setAttribute('aria-pressed', String(esquematico));
  });
}
