const MODAL_ANIMATION_TIME = 320;
const LOADING_TIME = 10000;

const historicoAtendimentos = [];

const topStatus = document.getElementById('topStatus');

const modalEmissaoOverlay = document.getElementById('modalEmissaoOverlay');
const modalConfirmacaoOverlay = document.getElementById('modalConfirmacaoOverlay');
const modalPreviewOverlay = document.getElementById('modalPreviewOverlay');
const loadingOverlay = document.getElementById('loadingOverlay');
const loadingTitulo = document.getElementById('loadingTitulo');
const loadingTexto = document.getElementById('loadingTexto');

const rpaItems = document.querySelectorAll('.rpa-item');

const btnLight = document.getElementById('btnLight');
const btnDark = document.getElementById('btnDark');
const btnExportarCsv = document.getElementById('btnExportarCsv');

const historicoVazio = document.getElementById('historicoVazio');
const historicoLista = document.getElementById('historicoLista');

let resetTimeout = null;
let loadingAtivo = false;
let persistenciaTimeout = null;

const STORAGE_KEYS_RPA = {
  tema: 'gerenciador_rpa_tema',
  historico: 'gerenciador_rpa_historico',
  rpa1: 'gerenciador_rpa_formulario_1',
  rpa20: 'gerenciador_rpa_formulario_20'
};

function salvarJsonStorageRpa(chave, valor) {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
  } catch (erro) {
    console.warn('Não foi possível salvar no armazenamento local.', erro);
  }
}

function lerJsonStorageRpa(chave, valorPadrao = null) {
  try {
    const valor = localStorage.getItem(chave);
    return valor ? JSON.parse(valor) : valorPadrao;
  } catch (erro) {
    console.warn('Não foi possível ler do armazenamento local.', erro);
    return valorPadrao;
  }
}

function removerStorageRpa(chave) {
  try {
    localStorage.removeItem(chave);
  } catch (erro) {
    console.warn('Não foi possível remover do armazenamento local.', erro);
  }
}

function persistirTemaAtual() {
  salvarJsonStorageRpa(STORAGE_KEYS_RPA.tema, {
    tema: document.body.classList.contains('light-theme') ? 'light' : 'dark'
  });
}

function restaurarTemaPersistido() {
  const temaSalvo = lerJsonStorageRpa(STORAGE_KEYS_RPA.tema, { tema: 'dark' });

  if (temaSalvo && temaSalvo.tema === 'light') {
    document.body.classList.add('light-theme');
    btnLight.classList.add('active');
    btnDark.classList.remove('active');
  } else {
    document.body.classList.remove('light-theme');
    btnDark.classList.add('active');
    btnLight.classList.remove('active');
  }
}

function persistirHistoricoAtual() {
  salvarJsonStorageRpa(STORAGE_KEYS_RPA.historico, historicoAtendimentos);
}

function restaurarHistoricoPersistido() {
  const historicoSalvo = lerJsonStorageRpa(STORAGE_KEYS_RPA.historico, []);
  historicoAtendimentos.splice(0, historicoAtendimentos.length);

  if (Array.isArray(historicoSalvo)) {
    historicoSalvo.forEach(item => historicoAtendimentos.push(item));
  }
}

function persistirEstadoGlobal() {
  persistirTemaAtual();
  persistirHistoricoAtual();

  if (typeof window.capturarEstadoRpa1 === 'function') {
    salvarJsonStorageRpa(STORAGE_KEYS_RPA.rpa1, window.capturarEstadoRpa1());
  }

  if (typeof window.capturarEstadoRpa20 === 'function') {
    salvarJsonStorageRpa(STORAGE_KEYS_RPA.rpa20, window.capturarEstadoRpa20());
  }
}

function agendarPersistenciaGlobal() {
  clearTimeout(persistenciaTimeout);
  persistenciaTimeout = setTimeout(() => {
    persistirEstadoGlobal();
  }, 160);
}

function restaurarEstadosPersistidos() {
  restaurarTemaPersistido();
  restaurarHistoricoPersistido();
  renderizarHistorico();

  const estadoRpa1 = lerJsonStorageRpa(STORAGE_KEYS_RPA.rpa1, null);
  if (estadoRpa1 && typeof window.aplicarEstadoRpa1 === 'function') {
    window.aplicarEstadoRpa1(estadoRpa1);
  }

  const estadoRpa20 = lerJsonStorageRpa(STORAGE_KEYS_RPA.rpa20, null);
  if (estadoRpa20 && typeof window.aplicarEstadoRpa20 === 'function') {
    window.aplicarEstadoRpa20(estadoRpa20);
  }
}

window.persistenciaGerenciadorRpa = {
  STORAGE_KEYS_RPA,
  salvarJsonStorageRpa,
  lerJsonStorageRpa,
  removerStorageRpa,
  persistirEstadoGlobal,
  agendarPersistenciaGlobal
};

window.agendarPersistenciaGlobal = agendarPersistenciaGlobal;
window.persistirEstadoGlobal = persistirEstadoGlobal;

const COLABORADORES_AUTORIZADOS_RAW = `ALINE APARECIDA COCATO	aline.cocato@vitru.com.br
ALINE DE OLIVEIRA BIFF	aline.biff@vitru.com.br
ALINE KELLY CARRARA SILVA DUTRA	aline.dutra@vitru.com.br
AMANDA LEAO SANTOS	amanda.leao@vitru.com.br
ANA CAROLINA ALVES DA SILVA	ana.adsilva@vitru.com.br
ANA FLAVIA TALHAMENTO GUIMARAES	ana.guimaraes@vitru.com.br
ANA JULIA SANSIVERINATO PINHEIRO	ana.jpinheiro@vitru.com.br
ANA LAURA CAVALHEIRO	ana.cavalheiro@vitru.com.br
ANDREIA CAROLINE DA SILVA SIQUEIRA	andreia.csiqueira@vitru.com.br
BIANCA CAROLINE DOS SANTOS	bianca.csantos@vitru.com.br
BRENDA CAROLAYNI MIOTTO DA SILVA	brenda.carolayni@vitru.com.br
BRUNA LETICIA SIQUEIRA LOBATO	bruna.leticia@vitru.com.br
CAIO ALEXANDRE TOLEDO DE FARIA	caio.faria@vitru.com.br
CAIO BENICIO DE SOUZA FILHO	caio.filho@vitru.com.br
CAMILA KAROLINE DOS SANTOS	camila.ksantos@vitru.com.br
CARLA PEREIRA COVRE	carla.covre@vitru.com.br
DEBORA DE ALMEIDA VIGNANDO	debora.vignando@vitru.com.br
EDER RINCON DE MORAES	eder.rmoraes@vitru.com.br
EDUARDO FRANCISCHINI TAVARES	eduardo.tavares@vitru.com.br
GABRIELA HERRERA DE SOUZA	gabriela.souza@vitru.com.br
GEOVANA DE BARCELLOS	geovana.barcellos@vitru.com.br
ISABELA EMANUELLE DO NASCIMENTO	isabela.emanuelle@vitru.com.br
ISABELLA PACHECO DE OLIVEIRA	isabella.poliveira@vitru.com.br
ISABELLA TOSATTI SOARES	isabella.tsoares@vitru.com.br
ISABELLY DE MATOS ROSSE	isabelly.rosse@vitru.com.br
ISADORA ALMEIDA DE SOUZA	isadora.souza@vitru.com.br
JHONATAN SOUZA DOS SANTOS	jhonatan.souza@vitru.com.br
JOAO LEONARDO LIMA DOS SANTOS	joao.lsantos@vitru.com.br
JOAO VITOR SILVERIO	joao.silverio@vitru.com.br
JULIANA BATISTA MIGUEL	juliana.batista@vitru.com.br
JULIANA SILVA DE SOUZA	juliana.souza@vitru.com.br
KARINA DA SILVA VASCONCELOS	karina.vasconcelos@vitru.com.br
KAUA GABRIEL ESTEVAN FERREIRA	kaua.ferreira@vitru.com.br
LETICIA PROVIDELO DA SILVA	leticia.pdsilva@vitru.com.br
MARCO AURÉLIO RAMALHO CAMPOS	marco.campos@vitru.com.br
MARIA EDUARDA DE OLIVEIRA	maria.edoliveira@vitru.com.br
MARIA FERNANDA MANIERI DE MELLO	maria.manieri@vitru.com.br
MARIA GABRIELA BRENSIS	maria.brensis@vitru.com.br
MARIA RITA OLIMPIO STIVANELI	maria.stivaneli@vitru.com.br
MARISA GABRIELA PEREIRA RODRIGUES	marisa.rodrigues@vitru.com.br
MURILO NAZZO LANSA	murilo.lansa@vitru.com.br
NATALIA ANDRESSA GODOY DE MORAES DO NASCIMENTO	natalia.godoy@vitru.com.br
NICOLY VITÓRIA PEREIRA SOARES	nicoly.vitoria@vitru.com.br
PAULO AUGUSTO ONDEI BONETTI	paulo.bonetti@vitru.com.br
PAULO RODRIGO KREMER	paulo.kremer@vitru.com.br
PRISCILA DE SOUSA DOS ANJOS	priscila.anjos@vitru.com.br
PRISCILA SANTANA FONTES	priscila.fontes@vitru.com.br
RAFAELLE BARBIERI DIAS	rafaelle.barbieri@vitru.com.br
SABRINA DOS SANTOS SILVA	sabrina.santos@vitru.com.br
SARAH MARIA MENDES	sarah.maria@vitru.com.br
SUELLEN ALCANTARA CALDEIRA	suellen.alcantara@vitru.com.br
THAINA CORREIA DA SILVA	thaina.silva@vitru.com.br
THAIS FASCINA SILVA	thais.fascina@vitru.com.br
THAYLA GLATZ BIFF	thayla.biff@vitru.com.br
VALERIA CRISTINA LAZARO DE MELLO	valeria.lazaro@vitru.com.br
VALESKA MONTANARI DA SILVA	valeska.montanari@vitru.com.br
VICTOR HUGO DE ARAUJO SOUZA	victor.hsouza@vitru.com.br
VINICIUS EVANGELISTA LOBO	vinicius.lobo@vitru.com.br
VITOR DE SOUZA JORGE CAPOIA	vitor.souza@vitru.com.br
YANAE PEREIRA DA SILVA	yanae.silva@vitru.com.br
RAFAELLA SOUZA STUANI	rafaella.stuani@vitru.com.br
THAISSA ROSADA MARQUES	thaissa.marques@vitru.com.br
MARCOS DANIEL DA SILVA BARBOSA	marcos.barbosa@vitru.com.br`;

function normalizarChaveColaborador(valor) {
  return String(valor || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toUpperCase();
}

const COLABORADORES_AUTORIZADOS = COLABORADORES_AUTORIZADOS_RAW
  .split('\n')
  .map(linha => linha.trim())
  .filter(Boolean)
  .map(linha => {
    const [nome = '', email = ''] = linha.split('	');
    return {
      nome: nome.trim(),
      email: email.trim(),
      chave: normalizarChaveColaborador(nome)
    };
  });

const MAPA_COLABORADORES_AUTORIZADOS = new Map(
  COLABORADORES_AUTORIZADOS.map(colaborador => [colaborador.chave, colaborador])
);

function buscarColaboradorAutorizado(valor) {
  const chave = normalizarChaveColaborador(valor);
  if (chave === '') return null;
  return MAPA_COLABORADORES_AUTORIZADOS.get(chave) || null;
}

function preencherListaColaboradores() {
  const lista = document.getElementById('listaColaboradoresInstitucionais');
  if (!lista) return;

  lista.innerHTML = COLABORADORES_AUTORIZADOS.map(colaborador => (
    `<option value="${colaborador.nome}" label="${colaborador.email}"></option>`
  )).join('');
}

window.COLABORADORES_AUTORIZADOS = COLABORADORES_AUTORIZADOS;
window.buscarColaboradorAutorizado = buscarColaboradorAutorizado;
window.normalizarChaveColaborador = normalizarChaveColaborador;

function limparSelecaoRpa() {
  rpaItems.forEach(item => item.classList.remove('active'));
}

function mostrarLoading(titulo, texto) {
  loadingTitulo.textContent = titulo;
  loadingTexto.textContent = texto;
  loadingOverlay.classList.add('active');
  loadingAtivo = true;
}

function esconderLoading() {
  loadingOverlay.classList.remove('active');
  loadingAtivo = false;
}

function executarLoading(titulo, texto, callback) {
  mostrarLoading(titulo, texto);
  setTimeout(() => {
    esconderLoading();
    callback();
  }, LOADING_TIME);
}

function formatarDataHoraAtual() {
  return new Date().toLocaleString('pt-BR');
}

function ativarTemaDark() {
  document.body.classList.remove('light-theme');
  btnDark.classList.add('active');
  btnLight.classList.remove('active');
  agendarPersistenciaGlobal();
}

function ativarTemaLight() {
  document.body.classList.add('light-theme');
  btnLight.classList.add('active');
  btnDark.classList.remove('active');
  agendarPersistenciaGlobal();
}

function adicionarHistorico(registro) {
  historicoAtendimentos.unshift(registro);
  preencherListaColaboradores();
  renderizarHistorico();
  agendarPersistenciaGlobal();
}

function renderizarHistorico() {
  if (historicoAtendimentos.length === 0) {
    historicoVazio.style.display = 'flex';
    historicoLista.style.display = 'none';
    historicoLista.innerHTML = '';
    return;
  }

  historicoVazio.style.display = 'none';
  historicoLista.style.display = 'flex';

  historicoLista.innerHTML = historicoAtendimentos.map(item => `
    <div class="historico-item">
      <div class="historico-item-topo">
        <div>
          <h4>${item.documento}</h4>
          <p>Realizado em ${item.dataHora}</p>
        </div>
        <div class="historico-status">${item.status}</div>
      </div>

      <div class="historico-grid">
        <div class="historico-info">
          <strong>Colaborador</strong>
          <span>${item.colaborador}</span>
        </div>

        <div class="historico-info">
          <strong>Atendimento</strong>
          <span>${item.atendimento}</span>
        </div>

        <div class="historico-info">
          <strong>Aluno</strong>
          <span>${item.aluno}</span>
        </div>

        <div class="historico-info">
          <strong>RA</strong>
          <span>${item.ra}</span>
        </div>

        <div class="historico-info">
          <strong>Origem</strong>
          <span>${item.origem}</span>
        </div>

        <div class="historico-info">
          <strong>Arquivo</strong>
          <span>${item.arquivo}</span>
        </div>
      </div>
    </div>
  `).join('');
}

function exportarHistoricoCsv() {
  if (historicoAtendimentos.length === 0) {
    alert('Ainda não há histórico para exportar.');
    return;
  }

  const cabecalho = [
    'Data/Hora',
    'Colaborador',
    'Atendimento',
    'Documento',
    'Aluno',
    'RA',
    'Origem',
    'Arquivo',
    'Status'
  ];

  const linhas = historicoAtendimentos.map(item => [
    item.dataHora,
    item.colaborador,
    item.atendimento,
    item.documento,
    item.aluno,
    item.ra,
    item.origem,
    item.arquivo,
    item.status
  ]);

  const escapeCsv = valor => {
    const texto = String(valor ?? '');
    return `"${texto.replace(/"/g, '""')}"`;
  };

  const conteudoCsv = [
    cabecalho.map(escapeCsv).join(';'),
    ...linhas.map(linha => linha.map(escapeCsv).join(';'))
  ].join('\n');

  const blob = new Blob(['\uFEFF' + conteudoCsv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = 'historico_rpa.csv';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}

btnDark.addEventListener('click', ativarTemaDark);
btnLight.addEventListener('click', ativarTemaLight);
btnExportarCsv.addEventListener('click', exportarHistoricoCsv);

document.addEventListener('contextmenu', function (event) {
  event.preventDefault();
});

document.addEventListener('keydown', function (event) {
  const tecla = String(event.key || '').toLowerCase();
  const ctrlOuMeta = event.ctrlKey || event.metaKey;
  const atalhosBloqueados = [
    event.key === 'F12',
    ctrlOuMeta && event.shiftKey && ['i', 'j', 'c'].includes(tecla),
    ctrlOuMeta && tecla === 'u'
  ];

  if (atalhosBloqueados.some(Boolean)) {
    event.preventDefault();
    event.stopPropagation();
    return;
  }

  if (loadingAtivo) return;

  if (event.key === 'Escape') {
    if (modalPreviewOverlay.classList.contains('active') && typeof fecharModalPreview === 'function') {
      fecharModalPreview();
      return;
    }

    if (modalConfirmacaoOverlay.classList.contains('active') && typeof fecharModalConfirmacao === 'function') {
      fecharModalConfirmacao();
      return;
    }

    if (modalEmissaoOverlay.classList.contains('active') && typeof fecharModalEmissao === 'function') {
      fecharModalEmissao();
    }
  }
});

modalPreviewOverlay.addEventListener('click', function () {
  if (loadingAtivo) return;
  if (typeof fecharModalPreview === 'function') fecharModalPreview();
});

modalConfirmacaoOverlay.addEventListener('click', function () {
  if (loadingAtivo) return;
  if (typeof fecharModalConfirmacao === 'function') fecharModalConfirmacao();
});

modalEmissaoOverlay.addEventListener('click', function () {
  if (loadingAtivo) return;
  if (typeof fecharModalEmissao === 'function') fecharModalEmissao();
});

document.addEventListener('input', function () {
  agendarPersistenciaGlobal();
}, true);

document.addEventListener('change', function () {
  agendarPersistenciaGlobal();
}, true);

document.addEventListener('click', function () {
  setTimeout(agendarPersistenciaGlobal, 0);
}, true);

window.addEventListener('beforeunload', function () {
  persistirEstadoGlobal();
});

preencherListaColaboradores();
renderizarHistorico();

window.addEventListener('load', function () {
  restaurarEstadosPersistidos();
  renderizarHistorico();
});
