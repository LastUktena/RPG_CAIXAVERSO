Este é um sistema de batalha em turnos para navegador baseado em classes de RPG e inspirado no universo de Zelda. O jogo apresenta uma interface gráfica com barras de status, botões de ação dinâmicos e um registro de log de combate em tempo real.

## 📁 Estrutura de Arquivos

O projeto é composto por três arquivos principais integrados:

* **`index.html`**: Responsável pela interface de usuário (UI)[cite: 4]. Contém a estrutura da tela de seleção de classes, a arena de batalha, barras dinâmicas de vida e recursos, e os estilos CSS embutidos.
* **`game.js`**: Contém toda a lógica do jogo baseada em Programação Orientada a Objetos (POO). Gerencia instâncias de personagens, sistema de turnos, cálculo de dano e atualizações da interface.
* **`data.json`**: Arquivo de configuração que fornece os atributos iniciais. Ele define os status base do inimigo "Ganon Sombrio" e as configurações máximas dos recursos do jogador.

## ⚔️ Classes Jogáveis

O jogador pode escolher entre cinco classes antes de iniciar a batalha. Cada classe gerencia recursos e ações de forma distinta:

* **Guerreiro**: Utiliza *Stamina*. Possui ataques físicos, um ataque especial que consome mais energia para aumentar a chance de crítico, e poções exclusivas para recuperar *Stamina*.
* **Mago**: Depende de *Mana*[cite: 3]. Lança magias de dano alto, possui um ataque mágico especial com grande multiplicador de dano, e poções para restaurar *Mana*.
* **Arqueiro**: Requer *Flechas*. Dispara ataques à distância com alta chance de crítico nativa e usa poções para recarregar sua aljava.
* **Arqueiro Arcano**: Uma classe híbrida que consome tanto *Mana* quanto *Flechas*. Seus ataques combinam dano mágico e físico na mesma rodada, e sua poção híbrida restaura ambos os recursos.
* **Cavaleiro**: Combina as mecânicas de combate corpo a corpo e à distância usando *Stamina* e *Flechas*. Pode executar um "Combo Dual" e usar poções de habilidades que restauram ambas as reservas.

## ⚙️ Mecânicas de Jogo

* **Limite de Cura**: A dificuldade é balanceada com um limite estrito de 5 curas por partida para o jogador.
* **Inteligência do Inimigo (Ganon)**: O boss ataca misturando golpes de espada e magias sombrias. Ele possui uma mecânica de sobrevivência onde se cura obrigatoriamente se a vida cair para menos de 10%. Além disso, há 15% de chance de ele se curar aleatoriamente caso sua vida esteja abaixo de 80%.
* **Punição por Falta de Recursos**: Se o jogador tentar agir sem recursos suficientes (Mana, Stamina ou Flechas), ele perde a vez e o inimigo ataca mesmo assim.
* **Sistema de Fallback de Dados**: O sistema carrega os status primários do `data.json` através de uma requisição assíncrona (`fetch`). Caso o arquivo falhe ao carregar, o jogo aciona valores padrão predefinidos no código para garantir que a aplicação não quebre.

## 🚀 Como Executar

1. Faça o clone do repositório e certifique-se de que os três arquivos (`index.html`, `game.js` e `data.json`) estejam na mesma pasta.
2. Como o JavaScript utiliza a API `fetch` para ler o `data.json` localmente, é recomendado rodar o projeto através de um servidor local (como a extensão *Live Server* do VS Code ou rodando `python -m http.server` no terminal) para evitar bloqueios de CORS do navegador.
3. Se executado abrindo diretamente o arquivo HTML sem um servidor, o jogo reconhecerá a falha na leitura do JSON e ativará automaticamente o sistema de status reserva.
4. Selecione sua classe na tela inicial e clique em "Iniciar Batalha".
5. Quando um dos lados for derrotado, a UI desativará os botões de combate e exibirá um botão para reiniciar a partida[cite: 3, 4].
