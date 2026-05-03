// ============================================================
//  RPG Zelda SNES — Lógica Integrada com UI
// ============================================================

class Personagem {
  #nome;
  #vida;
  #vidaMaxima;
  #nivel;
  #forca;
  #curasRestantes;

  constructor(nome, vidaMaxima, forca) {
    this.nome = nome; 
    this.#vidaMaxima = vidaMaxima;
    this.#vida = vidaMaxima;
    this.#nivel = 1;
    this.#forca = forca;
    this.#curasRestantes = 5; // Limite de 5 curas por partida
  }

  // Getters & Setters
  get nome() { return this.#nome; }
  set nome(valor) {
    if (!valor || !valor.trim()) throw new Error('Nome inválido.');
    this.#nome = valor.trim();
  }
  get vida() { return this.#vida; }
  get vidaMaxima() { return this.#vidaMaxima; }
  get forca() { return this.#forca; }
  get estaVivo() { return this.#vida > 0; }
  get curasRestantes() { return this.#curasRestantes; }

  decrementarCuras() {
    if (this.#curasRestantes <= 0) throw new Error('Sem potions disponíveis!');
    this.#curasRestantes--;
  }

  atacar(alvo) {
    const dano = this.#forca;
    alvo.receberDano(dano);
    return { dano, tipo: 'base', critico: false };
  }

  receberDano(dano) {
    this.#vida = Math.max(0, this.#vida - dano);
  }

  curar(quantidade) {
    this.#vida = Math.min(this.#vidaMaxima, this.#vida + quantidade);
  }

  usarPocao() {
    if (this.#curasRestantes <= 0) throw new Error('Sem curas disponíveis!');
    this.#curasRestantes--;
    const valorCura = Math.floor(this.#vidaMaxima * 0.4); // Cura 40%
    this.curar(valorCura);
    return valorCura;
  }
}

class Guerreiro extends Personagem {
  #armadura;
  #stamina;
  #staminaMaxima;

  // Modificado para incluir Stamina conforme solicitado
  constructor(nome, vidaMaxima, forca, armadura = 10, staminaMax = 50) {
    super(nome, vidaMaxima, forca);
    this.#armadura = armadura;
    this.#staminaMaxima = staminaMax;
    this.#stamina = staminaMax;
  }

  get stamina() { return this.#stamina; }
  get staminaMaxima() { return this.#staminaMaxima; }

  usarPocaoStamina() {

    this.decrementarCuras();
    const recoveryStamina = Math.floor(this.staminaMaxima * 0.5); // Recupera 50% de stamina
    this.#stamina = Math.min(this.#staminaMaxima, this.#stamina + recoveryStamina);
    return recoveryStamina;
  }

  recuperarStamina(quantidade) {
    this.#stamina = Math.min(this.#staminaMaxima, this.#stamina + quantidade);
  }

  gastarStamina(quantidade) {
    this.#stamina = Math.max(0, this.#stamina - quantidade);
  }

  atacar(alvo) {
    if(this.#stamina < 5) throw new Error('Stamina insuficiente!');
    this.#stamina -= 5;
    const dano = Math.floor(this.forca * 1.2);
    const danoFinal = alvo.receberDanoComArmadura ? alvo.receberDanoComArmadura(dano) : dano;
    return { dano: danoFinal, tipo: 'espada', critico: false };
  }

  ataqueEspecial(alvo) {
    if(this.#stamina < 15) throw new Error('Stamina insuficiente para o Especial!');
    this.#stamina -= 15;
    // Mais chance de crítico (40%) e mais dano
    const critico = Math.random() < 0.40;
    const multiplicador = critico ? 2.5 : 1.5;
    const dano = Math.floor(this.forca * multiplicador);
    const danoFinal = alvo.receberDanoComArmadura ? alvo.receberDanoComArmadura(dano) : dano;
    return { dano: danoFinal, tipo: 'especial', critico };
  }

  receberDanoComArmadura(dano) {
    const danoFinal = Math.max(0, dano - this.#armadura);
    super.receberDano(danoFinal);
    return danoFinal;
  }
}

class Mago extends Personagem {
  #mana;
  #manaMaxima;

  constructor(nome, vidaMaxima, forca, manaMaxima = 80) {
    super(nome, vidaMaxima, forca);
    this.#manaMaxima = manaMaxima;
    this.#mana = manaMaxima;
  }

  get mana() { return this.#mana; }
  get manaMaxima() { return this.#manaMaxima; }

  usarPocaoMana() {
    this.decrementarCuras();
    const recoveryMana = Math.floor(this.#manaMaxima * 0.5); // Recupera 50% de mana
    this.#mana = Math.min(this.#manaMaxima, this.#mana + recoveryMana);
    return recoveryMana;
  }

  atacar(alvo) {
    if (this.#mana < 10) throw new Error('Mana insuficiente!');
    this.#mana -= 10;
    const dano = Math.floor(this.forca * 1.8);
    alvo.receberDano(dano);
    return { dano, tipo: 'magia', critico: false };
  }

  ataqueEspecial(alvo) {
    if (this.#mana < 20) throw new Error('Mana insuficiente para o Especial!');
    this.#mana -= 20;
    const critico = Math.random() < 0.40;
    const dano = Math.floor(this.forca * (critico ? 3.6 : 3.0));
    alvo.receberDano(dano);
    return { dano, tipo: 'magia especial', critico };
  }
}

class ArqueitoArcano extends Personagem {
  #mana;
  #manaMaxima;
  #flechas;
  #chanceCritico;

  constructor(nome, vidaMaxima, forca, manaMaxima = 60, flechas = 20) {
    super(nome, vidaMaxima, forca);
    this.#manaMaxima = manaMaxima;
    this.#mana = manaMaxima;
    this.#flechas = flechas;
    this.#chanceCritico = 0.35;
  }

  get mana() { return this.#mana; }
  get manaMaxima() { return this.#manaMaxima; }
  get flechas() { return this.#flechas; }

  usarPocaoHibrido() {
    this.decrementarCuras();
    const recoveryMana = Math.floor(this.#manaMaxima * 0.5);
    const recoveryFlechas = 10;
    this.#mana = Math.min(this.#manaMaxima, this.#mana + recoveryMana);
    this.#flechas = Math.min(25, this.#flechas + recoveryFlechas);
    return { mana: recoveryMana, flechas: recoveryFlechas };
  }

  atacar(alvo) {
    if (this.#mana < 10) throw new Error('Mana insuficiente!');
    if (this.#flechas <= 0) throw new Error('Sem flechas!');
    this.#mana -= 10;
    this.#flechas--;
    const critico = Math.random() < this.#chanceCritico;
    const danoMagia = Math.floor(this.forca * 1.4);
    const danoFlecha = Math.floor(this.forca * 1.2);
    const danoTotal = critico ? (danoMagia + danoFlecha) * 1.5 : danoMagia + danoFlecha;
    alvo.receberDano(danoTotal);
    return { dano: danoTotal, tipo: 'flecha mágica', critico };
  }

  ataqueEspecial(alvo) {
    if (this.#mana < 20) throw new Error('Mana insuficiente para o Especial!');
    if (this.#flechas < 2) throw new Error('Precisa de 2 flechas para o Especial!');
    this.#mana -= 20;
    this.#flechas -= 2;
    const critico = Math.random() < 0.50;
    const danoMagia = Math.floor(this.forca * 2);
    const danoFlecha = Math.floor(this.forca * 1.8);
    const danoTotal = critico ? (danoMagia + danoFlecha) * 2 : (danoMagia + danoFlecha) * 1.5;
    alvo.receberDano(danoTotal);
    return { dano: danoTotal, tipo: 'flechas mágicas', critico };
  }
}

class Arqueiro extends Personagem {
  #flechas;
  #chanceCritico;

  constructor(nome, vidaMaxima, forca, flechas = 20) {
    super(nome, vidaMaxima, forca);
    this.#flechas = flechas;
    this.#chanceCritico = 0.35;
  }

  get flechas() { return this.#flechas; }

  usarPocaoFlechas() {
    this.decrementarCuras();
    const recoveryFlechas = 10; // Recupera 10 flechas
    this.#flechas = Math.min(25, this.#flechas + recoveryFlechas);
    return recoveryFlechas;
  }

  atacar(alvo) {
    if (this.#flechas <= 0) throw new Error('Sem flechas!');
    this.#flechas--;
    const critico = Math.random() < this.#chanceCritico;
    const dano = critico ? this.forca * 2.2 : this.forca;
    alvo.receberDano(dano);
    return { dano, tipo: 'flecha', critico };
  }

  ataqueEspecial(alvo) {
    if (this.#flechas < 2) throw new Error('Precisa de 2 flechas para o Especial!');
    this.#flechas -= 2;
    const critico = Math.random() < 0.50;
    const dano = critico ? this.forca * 4.4 : this.forca * 2.2;
    alvo.receberDano(dano);
    return { dano, tipo: 'flecha especial', critico };
  }
}

class Cavaleiro extends Guerreiro {
  #flechas;

  constructor(nome, vidaMaxima, forca, armadura, flechas, staminaMax) {
    super(nome, vidaMaxima, forca, armadura, staminaMax);
    this.#flechas = flechas;
  }
  
  get flechas() { return this.#flechas; }

  usarPocaoHabilidades() {
    this.decrementarCuras();
    // Recupera stamina e flechas
    const recoveryStamina = Math.floor(this.staminaMaxima * 0.5);
    const recoveryFlechas = 10;
    this.recuperarStamina(recoveryStamina);
    this.#flechas = Math.min(25, this.#flechas + recoveryFlechas);
    return { stamina: recoveryStamina, flechas: recoveryFlechas };
  }

  ataqueDual(alvo) {
    if (this.#flechas <= 0) throw new Error('Sem flechas para o combo!');
    if (this.stamina < 10) throw new Error('Stamina insuficiente para Dual!');
    
    // Contornando encapsulamento chamando super
    this.atacar(alvo); // Gasta stamina e ataca
    this.#flechas--;
    const danoFlecha = Math.floor(this.forca * 1.1);
    alvo.receberDano(danoFlecha);
    
    return { msg: 'Cavaleiro executou Combo Dual (Espada + Flecha)!' };
  }

  ataqueEspecial(alvo) {
    if (this.#flechas < 2) throw new Error('Precisa de 2 flechas para o Especial!');
    if (this.stamina < 20) throw new Error('Stamina insuficiente para o Especial!');
    
    this.gastarStamina(20);
    this.#flechas -= 2;
    
    const critico = Math.random() < 0.40;
    const multiplicador = critico ? 2.4 : 2.0;
    const dano = Math.floor(this.forca * multiplicador * 1.2); // Espada base * multiplicador
    const danoFinal = alvo.receberDanoComArmadura ? alvo.receberDanoComArmadura(dano) : dano;
    // Adiciona o dano das flechas
    const danoFlecha = Math.floor(this.forca * multiplicador * 1.1);
    alvo.receberDano(danoFlecha);
    
    return { dano: danoFinal + danoFlecha, tipo: 'especial dual', critico };
  }
}

class Ganon extends Guerreiro {
  constructor(nome, hp, forca, armadura) {
    super(nome, hp, forca, armadura, 999);
  }

  agir(alvo) {
    const porcentagemVida = this.vida / this.vidaMaxima;
    
    // Cura obrigatória se vida < 10%. Cura aleatória (15% de chance) se vida < 80%
    if (porcentagemVida < 0.10 || (porcentagemVida < 0.80 && Math.random() < 0.15)) {
      const cura = Math.floor(this.vidaMaxima * 0.25);
      this.curar(cura);
      return `Ganon canaliza as sombras e recupera ${cura} de HP!`;
    }

    // Ataque misto
    if (Math.random() < 0.40) {
      const dano = Math.floor(this.forca * 1.5);
      alvo.receberDano(dano);
      return `Ganon lança magia sombria causando ${dano} de dano!`;
    }
    const danoEspada = Math.max(0, Math.floor(this.forca * 1.2) - (alvo.armadura || 0));
    alvo.receberDano(danoEspada);
    return `Ganon golpeia com a espada causando ${danoEspada} de dano!`;
  }
}

// --- CONTROLE DA UI E ESTADO DO JOGO ---
let jogador, inimigo;

async function carregarDados() {
  // Tenta carregar configuração de 'data.json' (melhora interatividade/configuração)
  try {
    const res = await fetch('data.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const dados = await res.json();
    logMsg('⚙️ Configurações carregadas de data.json.');
    return dados;
  } catch (e) {
    console.warn('Não foi possível carregar data.json — usando valores padrão:', e);
    logMsg('⚠️ Não foi possível carregar data.json — usando valores padrão (fallback).');
    return {
      inimigo: { nome: "Ganon Sombrio", vidaMaxima: 150, forca: 15, armadura: 10 },
      jogador: { vidaMaxima: 150, forca: 20, armadura: 12, staminaMax: 50, manaMaxima: 80, flechas: 20 }
    };
  }
}

function logMsg(msg) {
  const logDiv = document.getElementById('log');
  logDiv.innerHTML += `> ${msg}<br>`;
  logDiv.scrollTop = logDiv.scrollHeight;
}

function atualizarUI() {
  // Atualiza Jogador
  document.getElementById('p-hp-text').innerText = `${Math.floor(jogador.vida)}/${jogador.vidaMaxima}`;
  document.getElementById('p-hp-bar').style.width = `${(jogador.vida / jogador.vidaMaxima) * 100}%`;
  document.getElementById('p-curas').innerText = jogador.curasRestantes;

  let resourceLabel = "Recurso";
  let resourceMax = 1, resourceCurrent = 0;
  
  if (jogador instanceof Guerreiro && !(jogador instanceof Cavaleiro)) {
    resourceLabel = "Stamina"; resourceMax = jogador.staminaMaxima; resourceCurrent = jogador.stamina;
    document.getElementById('p-resource-bar').className = 'resource-bar-fill stamina-fill';
  } else if (jogador instanceof Mago) {
    resourceLabel = "Mana"; resourceMax = jogador.manaMaxima; resourceCurrent = jogador.mana;
  } else if (jogador instanceof ArqueitoArcano) {
    resourceLabel = `Mana: ${jogador.mana} | Flechas`; resourceMax = 25; resourceCurrent = jogador.flechas;
  } else if (jogador instanceof Arqueiro) {
    resourceLabel = "Flechas"; resourceMax = 25; resourceCurrent = jogador.flechas;
  } else if (jogador instanceof Cavaleiro) {
    resourceLabel = `Stamina: ${jogador.stamina} | Flechas`; resourceMax = 25; resourceCurrent = jogador.flechas;
  }

  document.getElementById('p-resource-label').innerHTML = `${resourceLabel}: <span id="p-resource-text">${resourceCurrent}</span>`;
  document.getElementById('p-resource-bar').style.width = `${(resourceCurrent / resourceMax) * 100}%`;

  // Atualiza Ganon
  document.getElementById('e-hp-text').innerText = `${Math.floor(inimigo.vida)}/${inimigo.vidaMaxima}`;
  document.getElementById('e-hp-bar').style.width = `${(inimigo.vida / inimigo.vidaMaxima) * 100}%`;

  if (!jogador.estaVivo) logMsg("❌ Você foi derrotado pelas sombras...");
  if (!inimigo.estaVivo) logMsg("🏆 Ganon foi destruído! Você venceu!");
  
  // Desativa botões se a luta acabou e mostra o botão de reinício
  if (!jogador.estaVivo || !inimigo.estaVivo) {
    document.querySelectorAll('#action-buttons button').forEach(b => b.disabled = true);
    document.getElementById('restart-container').style.display = 'flex';
  }
}

async function iniciarJogo() {
  const dados = await carregarDados();
  const classeSelecionada = document.getElementById('class-select').value;
  
  // Usando a API de getters/setters instanciando as classes
  inimigo = new Ganon(dados.inimigo.nome, dados.inimigo.vidaMaxima, dados.inimigo.forca, dados.inimigo.armadura);

  switch(classeSelecionada) {
    case 'Guerreiro': jogador = new Guerreiro("Link Guerreiro", 180, 25, 15, 60); break;
    case 'Mago': jogador = new Mago("Link Mago", 100, 15, dados.jogador.manaMaxima); break;
    case 'Arqueiro': jogador = new Arqueiro("Link Arqueiro", 130, 22, 25); break;
    case 'Arqueiro Arcano': jogador = new ArqueitoArcano("Link Arqueiro Arcano", 140, 24, 60, 25); break;
    case 'Cavaleiro': jogador = new Cavaleiro("Link Cavaleiro", 170, 27, 15, 25, 60); break;
  }

  document.getElementById('setup-screen').style.display = 'none';
  document.getElementById('arena').style.display = 'flex';
  document.getElementById('action-buttons').style.display = 'flex';
  document.getElementById('p-nome').innerText = jogador.nome;

  renderizarBotoes(classeSelecionada);
  logMsg(`Batalha iniciada! Você escolheu ${classeSelecionada}.`);
  atualizarUI();
}

function renderizarBotoes(classe) {
  const container = document.getElementById('action-buttons');
  container.innerHTML = ''; // Limpa botões

  const addBtn = (texto, classeCSS, acao) => {
    const btn = document.createElement('button');
    btn.innerText = texto;
    if (classeCSS) btn.classList.add(classeCSS);
    btn.onclick = () => executarTurno(acao);
    container.appendChild(btn);
  };

  if (classe === 'Guerreiro') {
    addBtn('Ataque Básico', '', () => {
      const res = jogador.atacar(inimigo);
      logMsg(`Você atacou com a espada causando ${res.dano} de dano!`);
    });
    addBtn('Ataque Especial', 'btn-special', () => {
      const res = jogador.ataqueEspecial(inimigo);
      logMsg(`Você usou Especial! ${res.critico ? 'CRÍTICO! ' : ''}Causou ${res.dano} de dano!`);
    });
    addBtn('Poção de Stamina', 'btn-heal', () => {
      const recuperado = jogador.usarPocaoStamina();
      logMsg(`Você usou uma poção e recuperou ${recuperado} de Stamina!`);
    });
  } 
  else if (classe === 'Arqueiro') {
    addBtn('Atirar Flecha', 'btn-special', () => {
      const res = jogador.atacar(inimigo);
      logMsg(`Flecha disparada! ${res.critico ? 'Acerto Crítico! ' : ''}Causou ${res.dano} de dano!`);
    });
    addBtn('Ataque Especial', 'btn-special', () => {
      const res = jogador.ataqueEspecial(inimigo);
      logMsg(`Você executou Ataque Especial! ${res.critico ? 'CRÍTICO! ' : ''}Causou ${res.dano} de dano!`);
    });
    addBtn('Poção de Flechas', 'btn-heal', () => {
      const recuperado = jogador.usarPocaoFlechas();
      logMsg(`Você usou uma poção e recuperou ${recuperado} flechas!`);
    });
  } 
  else if (classe === 'Mago') {
    addBtn('Lançar Magia', 'btn-special', () => {
      const res = jogador.atacar(inimigo);
      logMsg(`Magia arcana causou ${res.dano} de dano!`);
    });
    addBtn('Ataque Especial', 'btn-special', () => {
      const res = jogador.ataqueEspecial(inimigo);
      logMsg(`Você lançou Magia Especial! ${res.critico ? 'CRÍTICO! ' : ''}Causou ${res.dano} de dano!`);
    });
    addBtn('Poção de Mana', 'btn-heal', () => {
      const recuperado = jogador.usarPocaoMana();
      logMsg(`Você usou uma poção e recuperou ${recuperado} de Mana!`);
    });
  } 
  else if (classe === 'Arqueiro Arcano') {
    addBtn('Flecha Mágica', 'btn-special', () => {
      const res = jogador.atacar(inimigo);
      logMsg(`Flecha Mágica disparada! ${res.critico ? 'Acerto Crítico! ' : ''}Causou ${res.dano} de dano!`);
    });
    addBtn('Flechas Mágicas', 'btn-special', () => {
      const res = jogador.ataqueEspecial(inimigo);
      logMsg(`Você lançou Flechas Mágicas! ${res.critico ? 'CRÍTICO! ' : ''}Causou ${res.dano} de dano!`);
    });
    addBtn('Poção Híbrida', 'btn-heal', () => {
      const res = jogador.usarPocaoHibrido();
      logMsg(`Você usou uma poção e recuperou ${res.mana} de Mana e ${res.flechas} flechas!`);
    });
  }
  else if (classe === 'Cavaleiro') {
    addBtn('Ataque Básico', '', () => {
      const res = jogador.atacar(inimigo);
      logMsg(`Você atacou com a espada causando ${res.dano} de dano!`);
    });
    addBtn('Combo Dual', 'btn-special', () => {
      const res = jogador.ataqueDual(inimigo);
      logMsg(res.msg);
    });
    addBtn('Ataque Especial', 'btn-special', () => {
      const res = jogador.ataqueEspecial(inimigo);
      logMsg(`Você executou Ataque Especial Dual! ${res.critico ? 'CRÍTICO! ' : ''}Causou ${res.dano} de dano!`);
    });
    addBtn('Poção de Habilidades', 'btn-heal', () => {
      const res = jogador.usarPocaoHabilidades();
      logMsg(`Você usou uma poção e recuperou ${res.stamina} de Stamina e ${res.flechas} flechas!`);
    });
  }

  // Botão global de cura (Máx 3)
  addBtn('Usar Poção', 'btn-heal', () => {
    const curado = jogador.usarPocao();
    logMsg(`Você usou uma poção e recuperou ${curado} de HP!`);
  });
}

function executarTurno(acaoJogador) {
  try {
    acaoJogador(); // Tenta executar a ação escolhida
    if (inimigo.estaVivo) {
      setTimeout(() => {
        const acaoInimigo = inimigo.agir(jogador);
        logMsg(acaoInimigo);
        atualizarUI();
      }, 800); // Pequeno delay para o turno do inimigo
    }
    atualizarUI();
  } catch (erro) {
    // Se o erro for por falta de recursos (stamina, mana, flechas), Ganon ainda ataca
    const ehErroDeRecurso = erro.message.includes('Stamina') || 
                            erro.message.includes('Mana') || 
                            erro.message.includes('flechas') ||
                            erro.message.includes('Sem');
    
    logMsg(`Aviso: ${erro.message}`);
    
    if (ehErroDeRecurso && inimigo.estaVivo) {
      // Ganon ataca mesmo assim
      setTimeout(() => {
        const acaoInimigo = inimigo.agir(jogador);
        logMsg(acaoInimigo);
        atualizarUI();
      }, 800);
    }
  }
}

function reiniciarJogo() {
  // Reseta as variáveis globais
  jogador = null;
  inimigo = null;

  // Limpa o log
  document.getElementById('log').innerHTML = 'Aguardando início da batalha...';

  // Esconde a arena e botões de ação
  document.getElementById('arena').style.display = 'none';
  document.getElementById('action-buttons').style.display = 'none';
  document.getElementById('action-buttons').innerHTML = '';

  // Esconde o botão de reinício
  document.getElementById('restart-container').style.display = 'none';

  // Mostra a tela de seleção de classe
  document.getElementById('setup-screen').style.display = 'block';
}