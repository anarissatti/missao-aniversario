// ====== CONFIGURAÇÃO DAS RESPOSTAS ======
const RESPOSTAS_MISSAO1 = {
  q1: "[fatec]", 
  q2: "[amoreco]", 
  q3: "[bagunça]" 
};

// ====== ELEMENTOS E ESTADO ======
const app = document.getElementById('app');
let estado = {
  missao: 0,
  respostas: {},
  carta: '',
};

// ====== UTILITÁRIOS ======
function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

function typeText(element, text, speed = 28, cb) {
  // Remove conteúdo
  element.innerHTML = '';
  let i = 0;
  function type() {
    if (i < text.length) {
      element.innerHTML += text[i] === '\n' ? '<br>' : text[i];
      element.classList.add('typing');
      i++;
      setTimeout(type, speed);
    } else {
      element.classList.remove('typing');
      if (cb) cb();
    }
  }
  type();
}

// ====== TELAS ======
function telaConvocacao() {
  app.innerHTML = `
    <section class="panel">
      <div id="convocacao-texto" class="terminal"></div>
      <button id="btn-aceitar">EU ACEITO A MISSÃO</button>
    </section>
  `;
  const texto = `🚨 ALERTA DE SEGURANÇA 🚨  \nAGENTE MARCELO IDENTIFICADO.  \nACESSO RESTRITO.  \nMISSÃO DE ANIVERSÁRIO EM ANDAMENTO.`;
  typeText(document.getElementById('convocacao-texto'), texto, 38);
  document.getElementById('btn-aceitar').onclick = telaMissao1;
}

function telaMissao1() {
  estado.missao = 1;
  app.innerHTML = `
    <section class="panel">
      <h2>MISSÃO 1 — TESTE DE MEMÓRIA</h2>
      <form id="form-memoria">
        <label>1. Onde a gente se conheceu?
          <input type="text" name="q1" autocomplete="off" required />
        </label>
        <div id="resp-q1"></div>
        <label>2. Qual apelido eu uso com você?
          <input type="text" name="q2" autocomplete="off" required />
        </label>
        <div id="resp-q2"></div>
        <label>3. O que eu mais reclamo, mas continuo fazendo?
          <input type="text" name="q3" autocomplete="off" required />
        </label>
        <div id="resp-q3"></div>
        <button type="submit">ENVIAR RESPOSTAS</button>
      </form>
      <div id="analise-memoria" class="fake-analyze"></div>
    </section>
  `;
  const form = document.getElementById('form-memoria');
  form.onsubmit = async (e) => {
    e.preventDefault();
    let acertos = 0;
    ['q1','q2','q3'].forEach(q => {
      const val = form[q].value.trim();
      if (val.toLowerCase() === RESPOSTAS_MISSAO1[q].toLowerCase()) {
        document.getElementById('resp-'+q).textContent = '🧠 Memória acima da média.';
        acertos++;
      } else {
        document.getElementById('resp-'+q).textContent = '🤨 Resposta suspeita… mas vamos deixar passar.';
      }
    });
    document.getElementById('analise-memoria').textContent = 'Analisando padrões comportamentais…';
    await sleep(2000);
    telaMissao2();
  };
}

function telaMissao2() {
  estado.missao = 2;
  app.innerHTML = `
    <section class="panel">
      <h2>MISSÃO 2 — DECODIFICAÇÃO</h2>
      <div class="terminal">Mensagem criptografada:<br><br><b>Uifsf jt b qsftfouf qbsb wpdê.</b></div>
      <div class="fake-analyze">DICA: Cada letra está UM passo à frente.</div>
      <form id="form-cifra">
        <label>Mensagem decodificada:
          <input type="text" name="decod" autocomplete="off" required />
        </label>
        <div id="resp-cifra"></div>
        <button type="submit">ENVIAR</button>
      </form>
    </section>
  `;
  document.getElementById('form-cifra').onsubmit = function(e) {
    e.preventDefault();
    const val = this.decod.value.trim();
    if (val.toLowerCase() === 'there is a presente para voce'.toLowerCase()) {
      document.getElementById('resp-cifra').textContent = '✔ Decodificação correta!';
      setTimeout(telaMissao3, 1200);
    } else {
      document.getElementById('resp-cifra').textContent = 'Resposta incorreta. Tente de novo!';
    }
  };
}

function telaMissao3() {
  estado.missao = 3;
  app.innerHTML = `
    <section class="panel">
      <h2>MISSÃO 3 — PROVA FINAL</h2>
      <div class="terminal" style="margin-bottom:1.5em;">
        Envie um áudio para a agente responsável contendo:
        <ul style="margin:0.7em 0 0 1.2em;">
          <li>• Uma coisa que você ama em mim</li>
          <li>• Uma coisa minha que te irrita, mas você aceita</li>
          <li>• Por que você merece o presente</li>
        </ul>
        <br>A sinceridade será analisada.<br>A zoeira será julgada.
      </div>
      <button id="btn-audio">ÁUDIO ENVIADO (CONFIA)</button>
      <div id="analise-audio" class="fake-analyze"></div>
    </section>
  `;
  document.getElementById('btn-audio').onclick = async () => {
    const analise = document.getElementById('analise-audio');
    analise.textContent = 'Analisando tom de voz…';
    await sleep(900);
    analise.textContent = 'Detectando carinho…';
    await sleep(900);
    analise.textContent = 'Detectando paciência…';
    await sleep(900);
    analise.textContent = 'Detectando amor…';
    await sleep(1200);
    telaMissao4();
  };
}

function telaMissao4() {
  estado.missao = 4;
  app.innerHTML = `
    <section class="panel">
      <div class="terminal">
        ARQUIVO: CARTA_CONFIDENCIAL.txt<br>
        STATUS: <span style="color:#ff5555">BLOQUEADO</span><br>
        MOTIVO: NÍVEL EMOCIONAL INSUFICIENTE
      </div>
      <button id="btn-chave">ATIVAR CHAVE EMOCIONAL</button>
      <div id="desbloqueio" class="fake-analyze"></div>
    </section>
  `;
  document.getElementById('btn-chave').onclick = async () => {
    const desbloq = document.getElementById('desbloqueio');
    desbloq.textContent = 'Cruzando dados…';
    await sleep(900);
    desbloq.textContent = 'Revisitando memórias…';
    await sleep(900);
    desbloq.textContent = 'Contabilizando risadas…';
    await sleep(900);
    desbloq.textContent = 'Verificando saudade…';
    await sleep(900);
    desbloq.textContent = 'Verificando amor…';
    await sleep(1200);
    desbloq.innerHTML = '<b>CHAVE EMOCIONAL VALIDADA<br>ACESSO CONCEDIDO</b>';
    await sleep(1200);
    telaMissao5();
  };
}

function telaMissao5() {
  estado.missao = 5;
  app.innerHTML = `
    <section class="carta-final">
      <div id="carta-typing"></div>
    </section>
  `;
  const carta = `Oi, meu amor… Dia da minha vida, feliz aniversário 

Obrigada por existir do jeitinho que você é e por todo o apoio que me dá todos os dias, mesmo quando eu não sei pedir. Sou completamente apaixonada pelos seus olhos escuros e meio go, pelo seu sorriso que chega antes de você e por esse seu jeito único que me acalma, me diverte e me faz sentir em casa.

Eu te desejo um mundo inteiro de amor. Que você conquiste até os sonhos mais profundos, aqueles que só você conhece. Que a vida te presenteie com risadas gostosas, leves e sinceras, e que, nos dias difíceis, você enfrente tudo com essa coragem linda que existe dentro de você. Que você ame intensamente e seja amado na mesma medida.

Sou imensamente grata a Deus por ter você na minha vida. Por me fazer feliz, por me acolher, por me dar um suporte que ninguém jamais daria e por ser esse porto seguro que eu nem sabia que precisava. Que esse novo ano venha com paz, saúde, conquistas e com a certeza de que você nunca está sozinho.

Te amo mais do que consigo colocar em palavras. 

Com amor,
Ana amor da sua vidinha`;
  typeText(document.getElementById('carta-typing'), carta, 55, () => {
    setTimeout(telaMissaoFinal, 6000);
  });
}

function telaMissaoFinal() {
  estado.missao = 6;
  app.innerHTML = `
    <section class="panel">
      <div id="final-typing" class="terminal"></div>
    </section>
  `;
  const texto = `AGENTE MARCELO,\n\nAPÓS ANÁLISE COMPLETA:\n\n✔ MISSÕES CONCLUÍDAS  \n✔ COMPORTAMENTO ACEITÁVEL  \n✔ POTENCIAL PARA RECEBER PRESENTES  \n\nO presente NÃO está na sua cidade.  \nO presente NÃO está acessível agora.  \n\nO presente está sob custódia da agente responsável.  \n(Sim. EU.)\n\nA entrega ocorrerá quando:\n✔ As cidades coincidirem  \n✔ O abraço for presencial  \n✔ O beijo for demorado  \n\nMISSÃO CONCLUÍDA COM SUCESSO 🕵️‍♂️💚`;
  typeText(document.getElementById('final-typing'), texto, 38);
}

// ====== INICIAR ======
telaConvocacao();
