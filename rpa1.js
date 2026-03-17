const RESPOSTA_PADRAO = `Olá!
Esperamos que você esteja bem!

Ficamos felizes em informar que o seu documento já foi emitido, você pode encontrá-lo em anexo a este atendimento. Para garantir a validade da assinatura, siga estas instruções simples:

1. Baixe o arquivo do documento anexado.
2. Acesse o link https://validar.iti.gov.br/
3. Aceite os termos de uso.
4. Clique em "Escolher Arquivo".
5. Anexe o documento baixado.
6. Clique em "Validar".

Se tiver qualquer dúvida, estamos aqui para ajudar!

Desejamos a você um ótimo dia!
Atenciosamente,
CSC Secretaria Acadêmica
Unicesumar`;

const statusColaborador = document.getElementById('statusColaborador');
const statusDocumento = document.getElementById('statusDocumento');
const statusAtendimento = document.getElementById('statusAtendimento');
const statusAluno = document.getElementById('statusAluno');
const statusAtual = document.getElementById('statusAtual');
const badgeStatus = document.getElementById('badgeStatus');

const inputColaborador = document.getElementById('colaborador');
const inputEmailColaborador = document.getElementById('emailColaborador');
const avisoColaborador = document.getElementById('avisoColaborador');
const btnConfirmarColaborador = document.getElementById('btnConfirmarColaborador');

const inputOrigem = document.getElementById('origem');
const inputAtendimento = document.getElementById('atendimento');
const inputRa = document.getElementById('ra');
const btnBuscarAluno = document.getElementById('btnBuscarAluno');

const secaoValidacaoAluno = document.getElementById('secaoValidacaoAluno');
const inputNome = document.getElementById('nome');
const inputRg = document.getElementById('rg');
const inputOrgao = document.getElementById('orgao');
const inputEstadoCivil = document.getElementById('estadoCivil');
const inputNascimento = document.getElementById('nascimento');
const inputCpf = document.getElementById('cpf');
const inputEstado = document.getElementById('estado');
const inputCidade = document.getElementById('cidade');

const radiosDocumento = document.querySelectorAll('input[name="documento"]');
const radiosDeclaracaoTipo = document.querySelectorAll('input[name="declaracaoTipo"]');
const checkboxesComplementosHistorico = document.querySelectorAll('input[name="historicoComplemento"]');
const secaoComplementosHistorico = document.getElementById('secaoComplementosHistorico');
const conteudoComplementosHistorico = document.getElementById('conteudoComplementosHistorico');
const toggleComplementosHistorico = document.getElementById('toggleComplementosHistorico');
const secaoTiposDeclaracao = document.getElementById('secaoTiposDeclaracao');
const conteudoTiposDeclaracao = document.getElementById('conteudoTiposDeclaracao');
const toggleTiposDeclaracao = document.getElementById('toggleTiposDeclaracao');
const blocoRestanteFormulario = document.getElementById('blocoRestanteFormulario');
const secaoColaborador = document.getElementById('secaoColaborador');
const secaoTipoDocumento = document.getElementById('secaoTipoDocumento');
const secaoDadosAtendimento = document.getElementById('secaoDadosAtendimento');

const btnEmitir = document.getElementById('btnEmitir');
const btnResponder = document.getElementById('btnResponder');
const btnLimpar = document.getElementById('btnLimpar');

const confirmacaoAtendimentoTopo = document.getElementById('confirmacaoAtendimentoTopo');
const confirmacaoDocumentoTopo = document.getElementById('confirmacaoDocumentoTopo');
const confirmacaoResposta = document.getElementById('confirmacaoResposta');
const confirmacaoArquivoNome = document.getElementById('confirmacaoArquivoNome');
const confirmacaoArquivoInfo = document.getElementById('confirmacaoArquivoInfo');

const btnConfirmarResposta = document.getElementById('btnConfirmarResposta');
const btnConfirmarDocumento = document.getElementById('btnConfirmarDocumento');
const btnEditarResposta = document.getElementById('btnEditarResposta');
const btnEditarArquivo = document.getElementById('btnEditarArquivo');
const btnRealizarAtendimento = document.getElementById('btnRealizarAtendimento');

const statusConfirmacaoResposta = document.getElementById('statusConfirmacaoResposta');
const statusConfirmacaoDocumento = document.getElementById('statusConfirmacaoDocumento');
const statusConfirmacaoFinal = document.getElementById('statusConfirmacaoFinal');

const inputArquivoManual = document.getElementById('inputArquivoManual');
const previewDocumentoConteudo = document.getElementById('previewDocumentoConteudo');
const previewDocumentoNome = document.getElementById('previewDocumentoNome');
const previewDocumentoInfo = document.getElementById('previewDocumentoInfo');
const previewDocumentoFrame = document.getElementById('previewDocumentoFrame');
const previewFrameWrap = document.getElementById('previewFrameWrap');
const btnBaixarPreviewDocumento = document.getElementById('btnBaixarPreviewDocumento');

let respostaConfirmada = false;
let documentoConfirmado = false;
let arquivoManualSelecionado = null;
let arquivoManualUrl = null;
let arquivoManualPersistidoNome = '';
let colaboradorConfirmado = false;
let alunoBuscado = false;
let documentoGeradoBlob = null;
let documentoGeradoUrl = null;
let nomeDocumentoGerado = 'arquivo_ainda_nao_gerado.pdf';
let previewDocumentoUrlAtual = null;
let previewDocumentoNomeAtual = 'arquivo_ainda_nao_gerado.pdf';
let topicosIniciaisTravados = false;
let complementosHistoricoExpandido = false;
let tiposDeclaracaoExpandido = false;

const camposValidacaoAluno = [
  {
    nome: 'Nome completo',
    input: inputNome,
    btnConfirmar: document.getElementById('btnConfirmarNome'),
    btnEditar: document.getElementById('btnEditarNome')
  },
  {
    nome: 'RG',
    input: inputRg,
    btnConfirmar: document.getElementById('btnConfirmarRg'),
    btnEditar: document.getElementById('btnEditarRg')
  },
  {
    nome: 'Órgão emissor',
    input: inputOrgao,
    btnConfirmar: document.getElementById('btnConfirmarOrgao'),
    btnEditar: document.getElementById('btnEditarOrgao')
  },
  {
    nome: 'Estado civil',
    input: inputEstadoCivil,
    btnConfirmar: document.getElementById('btnConfirmarEstadoCivil'),
    btnEditar: document.getElementById('btnEditarEstadoCivil')
  },
  {
    nome: 'Data de nascimento',
    input: inputNascimento,
    btnConfirmar: document.getElementById('btnConfirmarNascimento'),
    btnEditar: document.getElementById('btnEditarNascimento')
  },
  {
    nome: 'CPF',
    input: inputCpf,
    btnConfirmar: document.getElementById('btnConfirmarCpf'),
    btnEditar: document.getElementById('btnEditarCpf')
  },
  {
    nome: 'Naturalidade - Estado',
    input: inputEstado,
    btnConfirmar: document.getElementById('btnConfirmarEstado'),
    btnEditar: document.getElementById('btnEditarEstado')
  },
  {
    nome: 'Naturalidade - Cidade',
    input: inputCidade,
    btnConfirmar: document.getElementById('btnConfirmarCidade'),
    btnEditar: document.getElementById('btnEditarCidade')
  }
];

camposValidacaoAluno.forEach(campo => {
  campo.confirmado = false;
  campo.textoConfirmarOriginal = campo.btnConfirmar.textContent.trim();
});

function definirAvisoColaborador(mensagem = '') {
  avisoColaborador.textContent = mensagem;
}

function obterColaboradorAutorizadoFormulario(valor = inputColaborador.value) {
  if (typeof buscarColaboradorAutorizado !== 'function') return null;
  return buscarColaboradorAutorizado(valor);
}

function sincronizarColaboradorAutorizadoFormulario(opcoes = {}) {
  const {
    aplicarValorOficial = false,
    mostrarAviso = false
  } = opcoes;

  const valor = inputColaborador.value.trim();

  if (valor === '') {
    inputEmailColaborador.value = '';
    if (mostrarAviso) definirAvisoColaborador('');
    return null;
  }

  const colaborador = obterColaboradorAutorizadoFormulario(valor);

  if (!colaborador) {
    inputEmailColaborador.value = '';
    if (mostrarAviso) {
      definirAvisoColaborador('Usuário não permitido para emissão. Se for um colaborador novo, adicione-o na lista do código.');
    }
    return null;
  }

  if (aplicarValorOficial) {
    inputColaborador.value = colaborador.nome;
  }

  inputEmailColaborador.value = colaborador.email;
  inputColaborador.classList.remove('invalid');
  definirAvisoColaborador('');
  return colaborador;
}

function obterTipoDocumentoBase() {
  const selecionado = document.querySelector('input[name="documento"]:checked');
  return selecionado ? selecionado.value : '';
}

function obterTipoDeclaracaoSelecionado() {
  const selecionado = document.querySelector('input[name="declaracaoTipo"]:checked');
  return selecionado ? selecionado.value : '';
}

function obterDocumentoSelecionado() {
  const documentoBase = obterTipoDocumentoBase();

  if (documentoBase === '') {
    return '';
  }

  if (documentoBase === 'Declaração') {
    const tipoDeclaracao = obterTipoDeclaracaoSelecionado();
    return tipoDeclaracao || 'Declaração';
  }

  return documentoBase;
}

function obterComplementosHistoricoSelecionados() {
  return Array.from(checkboxesComplementosHistorico)
    .filter(checkbox => checkbox.checked)
    .map(checkbox => checkbox.value);
}

function setSubtipoExpandido(tipo, expandido) {
  if (tipo === 'historico') {
    complementosHistoricoExpandido = expandido;
    conteudoComplementosHistorico.classList.toggle('oculta', !expandido);
    toggleComplementosHistorico.setAttribute('aria-expanded', expandido ? 'true' : 'false');
    return;
  }

  if (tipo === 'declaracao') {
    tiposDeclaracaoExpandido = expandido;
    conteudoTiposDeclaracao.classList.toggle('oculta', !expandido);
    toggleTiposDeclaracao.setAttribute('aria-expanded', expandido ? 'true' : 'false');
  }
}

function alternarSubtipo(tipo) {
  if (tipo === 'historico') {
    setSubtipoExpandido('historico', !complementosHistoricoExpandido);
    return;
  }

  if (tipo === 'declaracao') {
    setSubtipoExpandido('declaracao', !tiposDeclaracaoExpandido);
  }
}

function atualizarVisibilidadeOpcoesDocumento() {
  const documentoBase = obterTipoDocumentoBase();
  const exibirComplementosHistorico = documentoBase === 'Histórico Escolar';
  const exibirTiposDeclaracao = documentoBase === 'Declaração';

  secaoComplementosHistorico.classList.toggle('oculta', !exibirComplementosHistorico);
  secaoTiposDeclaracao.classList.toggle('oculta', !exibirTiposDeclaracao);

  if (!exibirComplementosHistorico) {
    setSubtipoExpandido('historico', false);
  }

  if (!exibirTiposDeclaracao) {
    setSubtipoExpandido('declaracao', false);
    secaoTiposDeclaracao.classList.remove('invalida');
  }
}

function setTopicosIniciaisTravados(travado) {
  topicosIniciaisTravados = travado;

  [secaoColaborador, secaoTipoDocumento, secaoDadosAtendimento].forEach(secao => {
    if (!secao) return;

    secao.classList.toggle('bloqueado-topo', travado);
    secao.querySelectorAll('input, select, button').forEach(controle => {
      controle.disabled = travado;
    });
  });

  if (!travado) {
    inputColaborador.disabled = false;
  }
}


function blobOuArquivoParaDataUrl(arquivoOuBlob) {
  return new Promise((resolve, reject) => {
    if (!arquivoOuBlob) {
      resolve('');
      return;
    }

    const leitor = new FileReader();
    leitor.onload = () => resolve(String(leitor.result || ''));
    leitor.onerror = () => reject(leitor.error || new Error('Falha ao converter arquivo em data URL.'));
    leitor.readAsDataURL(arquivoOuBlob);
  });
}

function escaparTextoPdf(texto) {
  return String(texto ?? '')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/\r?\n/g, ' ');
}

function obterBytesLatin1(texto) {
  const bytes = new Uint8Array(texto.length);

  for (let i = 0; i < texto.length; i++) {
    bytes[i] = texto.charCodeAt(i) & 0xff;
  }

  return bytes;
}

function montarBlobPdfSimulado(linhas) {
  const cabecalho = '%PDF-1.4\n%âãÏÓ\n';
  const comandos = ['BT', '/F1 12 Tf', '50 790 Td'];

  linhas.forEach((linha, indice) => {
    if (indice > 0) comandos.push('0 -18 Td');
    comandos.push(`(${escaparTextoPdf(linha)}) Tj`);
  });

  comandos.push('ET');
  const conteudoStream = comandos.join('\n');

  const objetos = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Count 1 /Kids [3 0 R] >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>\nendobj\n',
    `4 0 obj\n<< /Length ${obterBytesLatin1(conteudoStream).length} >>\nstream\n${conteudoStream}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n'
  ];

  const partes = [obterBytesLatin1(cabecalho)];
  const offsets = [0];
  let offsetAtual = obterBytesLatin1(cabecalho).length;

  objetos.forEach(objeto => {
    offsets.push(offsetAtual);
    const bytes = obterBytesLatin1(objeto);
    partes.push(bytes);
    offsetAtual += bytes.length;
  });

  const xrefInicio = offsetAtual;
  let xref = `xref\n0 ${objetos.length + 1}\n`;
  xref += '0000000000 65535 f \n';

  for (let i = 1; i < offsets.length; i++) {
    xref += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }

  xref += `trailer\n<< /Size ${objetos.length + 1} /Root 1 0 R >>\nstartxref\n${xrefInicio}\n%%EOF`;
  partes.push(obterBytesLatin1(xref));

  return new Blob(partes, { type: 'application/pdf' });
}

function gerarLinhasDocumentoSimulado(nomeArquivo) {
  const documento = obterDocumentoSelecionado() || 'Documento';
  const atendimento = inputAtendimento.value.trim() || 'Ainda não informado';
  const colaborador = inputColaborador.value.trim() || 'Ainda não informado';
  const aluno = inputNome.value.trim() || 'Ainda não informado';
  const ra = inputRa.value.trim() || 'Ainda não informado';
  const origem = inputOrigem.value.trim() || 'Ainda não informada';
  const dataEmissao = formatarDataHoraAtual();

  return [
    `${documento} - Documento Simulado`,
    '',
    `Aluno: ${aluno}`,
    `RA: ${ra}`,
    `CPF: ${inputCpf.value.trim() || 'Ainda não informado'}`,
    `RG: ${inputRg.value.trim() || 'Ainda não informado'}`,
    `Nascimento: ${inputNascimento.value.trim() || 'Ainda não informado'}`,
    `Estado civil: ${inputEstadoCivil.value.trim() || 'Ainda não informado'}`,
    `Naturalidade: ${inputCidade.value.trim() || 'Ainda não informada'} - ${inputEstado.value.trim() || 'Ainda não informado'}`,
    '',
    `Origem do atendimento: ${origem}`,
    `Ticket / SAE: ${atendimento}`,
    `Colaborador responsavel: ${colaborador}`,
    `Arquivo: ${nomeArquivo}`,
    `Emitido em: ${dataEmissao}`,
    '',
    'Observacao: este arquivo foi gerado em modo visual para apoiar a conferencia, a visualizacao e o download antes da automacao real.'
  ];
}

function prepararDocumentoGerado(nomeArquivo) {
  if (documentoGeradoUrl && String(documentoGeradoUrl).startsWith('blob:')) {
    URL.revokeObjectURL(documentoGeradoUrl);
    documentoGeradoUrl = null;
  }

  nomeDocumentoGerado = nomeArquivo;
  documentoGeradoBlob = montarBlobPdfSimulado(gerarLinhasDocumentoSimulado(nomeArquivo));
  documentoGeradoUrl = URL.createObjectURL(documentoGeradoBlob);

  blobOuArquivoParaDataUrl(documentoGeradoBlob)
    .then(dataUrl => {
      documentoGeradoUrl = dataUrl || documentoGeradoUrl;
      if (typeof agendarPersistenciaGlobal === 'function') agendarPersistenciaGlobal();
    })
    .catch(() => {});

  return documentoGeradoUrl;
}

function limparDocumentoGerado() {
  documentoGeradoBlob = null;
  nomeDocumentoGerado = 'arquivo_ainda_nao_gerado.pdf';
  previewDocumentoUrlAtual = null;
  previewDocumentoNomeAtual = 'arquivo_ainda_nao_gerado.pdf';

  if (documentoGeradoUrl && String(documentoGeradoUrl).startsWith('blob:')) {
    URL.revokeObjectURL(documentoGeradoUrl);
    documentoGeradoUrl = null;
  }

  if (previewDocumentoFrame) {
    previewDocumentoFrame.src = 'about:blank';
  }
}

function prepararPreviewDocumento(url, nome, info, fallbackHtml = '') {
  previewDocumentoUrlAtual = url;
  previewDocumentoNomeAtual = nome || 'arquivo_ainda_nao_gerado.pdf';
  previewDocumentoNome.textContent = previewDocumentoNomeAtual;
  previewDocumentoInfo.textContent = info;

  const possuiArquivoVisualizavel = Boolean(url);

  previewFrameWrap.classList.toggle('oculta', !possuiArquivoVisualizavel);
  previewDocumentoConteudo.classList.toggle('oculta', possuiArquivoVisualizavel);
  btnBaixarPreviewDocumento.disabled = !possuiArquivoVisualizavel;

  if (possuiArquivoVisualizavel) {
    previewDocumentoFrame.src = url;
    previewDocumentoConteudo.innerHTML = '';
  } else {
    previewDocumentoFrame.src = 'about:blank';
    previewDocumentoConteudo.innerHTML = fallbackHtml;
  }

  modalPreviewOverlay.classList.add('active');
}

function baixarDocumentoPreview() {
  if (!previewDocumentoUrlAtual) return;

  const link = document.createElement('a');
  link.href = previewDocumentoUrlAtual;
  link.download = previewDocumentoNomeAtual;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function limparCamposInvalidos() {
  document.querySelectorAll('.invalid').forEach(elemento => {
    elemento.classList.remove('invalid');
  });

  secaoTiposDeclaracao.classList.remove('invalida');
}

function aplicarBadge(texto, fundo, cor) {
  badgeStatus.textContent = texto;
  badgeStatus.style.background = fundo;
  badgeStatus.style.color = cor;
}

function setCampoValidacaoEditavel(campo, editavel) {
  if (!alunoBuscado) {
    campo.input.disabled = true;
    campo.btnConfirmar.disabled = true;
    campo.btnEditar.disabled = true;
    campo.btnEditar.classList.remove('editando');
    return;
  }

  campo.input.disabled = !editavel;
  campo.btnConfirmar.disabled = false;
  campo.btnEditar.disabled = false;
  campo.btnEditar.classList.toggle('editando', editavel);
}

function limparCamposValidacaoAluno() {
  inputNome.value = '';
  inputRg.value = '';
  inputOrgao.value = '';
  inputEstadoCivil.value = '';
  inputNascimento.value = '';
  inputCpf.value = '';
  inputEstado.value = '';
  inputCidade.value = '';
}

function resetConfirmacoesCamposValidacao() {
  camposValidacaoAluno.forEach(campo => {
    campo.confirmado = false;
    campo.btnConfirmar.textContent = campo.textoConfirmarOriginal;
    campo.btnConfirmar.classList.remove('confirmado');
    campo.btnEditar.classList.remove('editando');
    campo.input.classList.remove('invalid');
  });
}

function alternarVisibilidadeValidacaoAluno(visivel) {
  secaoValidacaoAluno.classList.toggle('oculta', !visivel);
}

function gerarCpfSimulado(raNumerico) {
  const baseNoveDigitos = (raNumerico.replace(/\D/g, '') + '123456789').slice(0, 9);
  const numeros = baseNoveDigitos.split('').map(Number);

  let soma = 0;
  for (let i = 0; i < 9; i++) {
    soma += numeros[i] * (10 - i);
  }

  let resto = (soma * 10) % 11;
  if (resto === 10) resto = 0;
  const primeiroDigito = resto;

  soma = 0;
  for (let i = 0; i < 9; i++) {
    soma += numeros[i] * (11 - i);
  }
  soma += primeiroDigito * 2;

  resto = (soma * 10) % 11;
  if (resto === 10) resto = 0;
  const segundoDigito = resto;

  return aplicarMascaraCpf(`${baseNoveDigitos}${primeiroDigito}${segundoDigito}`);
}

function preencherDadosAlunoSimulados() {
  const raNumerico = inputRa.value.replace(/\D/g, '');
  const finalRa = (raNumerico || '0000').slice(-4).padStart(4, '0');
  const dia = String((Number(finalRa.slice(0, 2)) % 28) + 1).padStart(2, '0');
  const mes = String((Number(finalRa.slice(2, 4)) % 12) + 1).padStart(2, '0');
  const ano = 1990 + (Number(finalRa) % 12);

  inputNome.value = `Aluno localizado ${finalRa}`;
  inputRg.value = `12.${finalRa.slice(0, 3)}.${finalRa.slice(1)}-0`;
  inputOrgao.value = 'SSP/PR';
  inputEstadoCivil.value = 'Solteiro';
  inputNascimento.value = `${ano}-${mes}-${dia}`;
  inputCpf.value = gerarCpfSimulado(raNumerico || '12345678901');
  inputEstado.value = 'PR';
  inputCidade.value = 'Maringá';
}

function setValidacaoAlunoLiberada(liberado) {
  alunoBuscado = liberado;
  alternarVisibilidadeValidacaoAluno(liberado);
  secaoValidacaoAluno.classList.toggle('bloqueado', !liberado);

  resetConfirmacoesCamposValidacao();

  camposValidacaoAluno.forEach(campo => {
    if (liberado) {
      setCampoValidacaoEditavel(campo, false);
    } else {
      campo.input.disabled = true;
      campo.btnConfirmar.disabled = true;
      campo.btnEditar.disabled = true;
    }
  });

  if (!liberado) {
    statusAluno.textContent = 'Ainda não preenchido';
  } else {
    statusAluno.textContent = inputNome.value.trim() !== '' ? inputNome.value.trim() : 'Validação pendente';
  }
}

function setFormularioLiberado(liberado) {
  const controles = blocoRestanteFormulario.querySelectorAll('input, select, button');
  blocoRestanteFormulario.classList.toggle('bloqueado', !liberado);

  controles.forEach(controle => {
    controle.disabled = !liberado;
  });

  if (liberado && !topicosIniciaisTravados) {
    setTopicosIniciaisTravados(false);
  }

  btnResponder.disabled = true;
  btnResponder.classList.remove('btn-success');
  btnResponder.classList.add('btn-disabled');

  if (!liberado) {
    setValidacaoAlunoLiberada(false);
    btnBuscarAluno.disabled = true;
    statusAtual.textContent = 'Aguardando confirmação do colaborador';
    aplicarBadge('Bloqueado', 'rgba(245, 158, 11, 0.15)', '#f59e0b');
  } else {
    setValidacaoAlunoLiberada(false);
    atualizarEstadoBuscaAluno();
    statusAtual.textContent = 'Preencha os dados do atendimento e clique em Buscar Aluno para liberar a validação';
    aplicarBadge('Em preenchimento', 'rgba(59, 130, 246, 0.18)', '#3b82f6');
  }
}

function setColaboradorConfirmado(confirmado) {
  colaboradorConfirmado = confirmado;

  if (confirmado) {
    btnConfirmarColaborador.textContent = 'OK';
    btnConfirmarColaborador.classList.add('confirmado');
    btnConfirmarColaborador.disabled = false;
    setFormularioLiberado(true);
  } else {
    btnConfirmarColaborador.textContent = 'OK';
    btnConfirmarColaborador.classList.remove('confirmado');
    btnConfirmarColaborador.disabled = inputColaborador.value.trim() === '';
    setFormularioLiberado(false);
  }
}

function normalizarParaSlug(valor) {
  return String(valor || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .toLowerCase();
}

function gerarNomeArquivoSimulado(documento, atendimento) {
  const documentoBase = obterTipoDocumentoBase();
  let tipo = 'documento';

  if (documentoBase === 'Declaração') {
    const tipoDeclaracao = obterTipoDeclaracaoSelecionado();
    tipo = tipoDeclaracao ? `declaracao_${normalizarParaSlug(tipoDeclaracao)}` : 'declaracao';
  } else if (documentoBase === 'Ementas') {
    tipo = 'ementas';
  }

  const numeroAtendimento = atendimento && atendimento.trim() !== '' ? atendimento.trim() : 'pendente';
  return `${tipo}_${numeroAtendimento}.pdf`;
}

function sanitizarSomenteLetras(valor, permitirSeparadores = true) {
  const regex = permitirSeparadores ? /[^A-Za-zÀ-ÿ\s'-]/g : /[^A-Za-zÀ-ÿ\s]/g;
  return valor.replace(regex, '');
}

function sanitizarNumerosESimbolos(valor) {
  return valor.replace(/[^0-9,./\-\s]/g, '');
}

function sanitizarRg(valor) {
  return valor.replace(/[^0-9.\-\s]/g, '');
}

function sanitizarOrgao(valor) {
  return valor.replace(/[^A-Za-zÀ-ÿ\s./\-]/g, '');
}

function aplicarMascaraCpf(valor) {
  const numeros = valor.replace(/\D/g, '').slice(0, 11);
  let resultado = numeros;

  if (numeros.length > 3) resultado = numeros.slice(0, 3) + '.' + numeros.slice(3);
  if (numeros.length > 6) resultado = resultado.slice(0, 7) + '.' + resultado.slice(7);
  if (numeros.length > 9) resultado = resultado.slice(0, 11) + '-' + resultado.slice(11);

  return resultado;
}

function validarCPF(cpf) {
  const numeros = cpf.replace(/\D/g, '');

  if (numeros.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(numeros)) return false;

  let soma = 0;
  for (let i = 0; i < 9; i++) {
    soma += Number(numeros.charAt(i)) * (10 - i);
  }

  let resto = (soma * 10) % 11;
  if (resto === 10) resto = 0;
  if (resto !== Number(numeros.charAt(9))) return false;

  soma = 0;
  for (let i = 0; i < 10; i++) {
    soma += Number(numeros.charAt(i)) * (11 - i);
  }

  resto = (soma * 10) % 11;
  if (resto === 10) resto = 0;

  return resto === Number(numeros.charAt(10));
}

function validarCampoAlunoIndividual(campo, destacar = true) {
  const valor = campo.input.value.trim();

  if (valor === '') {
    if (destacar) campo.input.classList.add('invalid');
    return campo.nome;
  }

  if (campo.input === inputCpf && !validarCPF(valor)) {
    if (destacar) campo.input.classList.add('invalid');
    return 'CPF válido';
  }

  if (campo.input === inputRg) {
    const rgNumeros = valor.replace(/\D/g, '');
    if (rgNumeros.length < 5 || rgNumeros.length > 14) {
      if (destacar) campo.input.classList.add('invalid');
      return 'RG válido';
    }
  }

  return '';
}

function atualizarEstadoBotaoFinal() {
  if (respostaConfirmada && documentoConfirmado) {
    btnRealizarAtendimento.disabled = false;
    btnRealizarAtendimento.classList.remove('btn-disabled');
    btnRealizarAtendimento.classList.add('btn-primary');
    statusConfirmacaoFinal.textContent = 'Tudo confirmado. O botão final está pronto para futura execução do bot de atendimento.';
  } else {
    btnRealizarAtendimento.disabled = true;
    btnRealizarAtendimento.classList.remove('btn-primary');
    btnRealizarAtendimento.classList.add('btn-disabled');
    statusConfirmacaoFinal.textContent = 'Assim que a resposta e o documento forem confirmados, o botão final ficará disponível para futura execução do bot.';
  }
}

function resetConfirmacaoAtendimento() {
  respostaConfirmada = false;
  documentoConfirmado = false;

  confirmacaoResposta.value = RESPOSTA_PADRAO;
  confirmacaoResposta.readOnly = true;

  btnConfirmarResposta.classList.remove('confirmado');
  btnConfirmarDocumento.classList.remove('confirmado');
  btnEditarResposta.classList.remove('editando');
  btnEditarResposta.textContent = 'Editar resposta';

  statusConfirmacaoResposta.textContent = 'Aguardando confirmação da resposta';
  statusConfirmacaoDocumento.textContent = 'Aguardando confirmação do documento';

  confirmacaoArquivoNome.textContent = 'arquivo_ainda_nao_gerado.pdf';
  confirmacaoArquivoInfo.textContent = 'Arquivo preparado em modo visual para futura integração com o bot de emissão.';
  inputArquivoManual.value = '';

  if (arquivoManualUrl && String(arquivoManualUrl).startsWith('blob:')) {
    URL.revokeObjectURL(arquivoManualUrl);
    arquivoManualUrl = null;
  } else {
    arquivoManualUrl = null;
  }

  arquivoManualPersistidoNome = '';
  arquivoManualSelecionado = null;
  atualizarEstadoBotaoFinal();
}

function resetFormulario() {
  inputColaborador.value = '';
  inputEmailColaborador.value = '';
  definirAvisoColaborador('');
  inputOrigem.value = '';
  inputAtendimento.value = '';
  inputRa.value = '';
  limparCamposValidacaoAluno();


  radiosDocumento.forEach(radio => {
    radio.checked = false;
  });
  radiosDeclaracaoTipo.forEach(radio => {
    radio.checked = false;
  });
  checkboxesComplementosHistorico.forEach(checkbox => {
    checkbox.checked = false;
  });
  secaoTiposDeclaracao.classList.remove('invalida');
  setSubtipoExpandido('historico', false);
  setSubtipoExpandido('declaracao', false);
  atualizarVisibilidadeOpcoesDocumento();
  setTopicosIniciaisTravados(false);

  limparCamposInvalidos();
  resetConfirmacaoAtendimento();
  limparDocumentoGerado();
  setValidacaoAlunoLiberada(false);

  statusColaborador.textContent = 'Ainda não preenchido';
  statusDocumento.textContent = 'Ainda não selecionado';
  statusAtendimento.textContent = 'Ainda não preenchido';
  statusAluno.textContent = 'Ainda não preenchido';
  statusAtual.textContent = 'Aguardando confirmação do colaborador';

  aplicarBadge('Bloqueado', 'rgba(245, 158, 11, 0.15)', '#f59e0b');

  btnEmitir.textContent = 'Emitir Documento';
  btnResponder.disabled = true;
  btnResponder.classList.remove('btn-success');
  btnResponder.classList.add('btn-disabled');

  topStatus.textContent = 'Aguardando';

  btnConfirmarColaborador.textContent = 'OK';
  btnConfirmarColaborador.classList.remove('confirmado');
  btnConfirmarColaborador.disabled = true;

  colaboradorConfirmado = false;
  setFormularioLiberado(false);
}

function abrirModalEmissao() {
  if (loadingAtivo) return;

  clearTimeout(resetTimeout);

  limparSelecaoRpa();
  document.getElementById('rpaEmissaoCard').classList.add('active');

  modalEmissaoOverlay.classList.add('active');
  document.body.classList.add('modal-open');
}

function fecharModalPreview() {
  if (loadingAtivo) return;
  modalPreviewOverlay.classList.remove('active');
}

function fecharModalConfirmacao() {
  if (loadingAtivo) return;

  modalConfirmacaoOverlay.classList.remove('active');
  modalPreviewOverlay.classList.remove('active');

  if (typeof agendarPersistenciaGlobal === 'function') agendarPersistenciaGlobal();
}

function fecharModalEmissao() {
  if (loadingAtivo) return;

  modalPreviewOverlay.classList.remove('active');
  modalConfirmacaoOverlay.classList.remove('active');
  modalEmissaoOverlay.classList.remove('active');
  document.body.classList.remove('modal-open');
  document.getElementById('rpaEmissaoCard').classList.remove('active');

  if (typeof agendarPersistenciaGlobal === 'function') agendarPersistenciaGlobal();
}

function validarCamposObrigatorios() {
  limparCamposInvalidos();

  const camposObrigatorios = [
    { elemento: inputColaborador, nome: 'Nome do colaborador' },
    { elemento: inputOrigem, nome: 'Origem do atendimento' },
    { elemento: inputAtendimento, nome: 'Ticket / SAE' },
    { elemento: inputRa, nome: 'RA Aluno' }
  ];

  const faltando = [];
  const pendenciasConfirmacao = [];

  camposObrigatorios.forEach(campo => {
    if (campo.elemento.value.trim() === '') {
      campo.elemento.classList.add('invalid');
      faltando.push(campo.nome);
    }
  });

  if (!colaboradorConfirmado) {
    inputColaborador.classList.add('invalid');
    faltando.unshift('Confirmação do colaborador');
  }

  if (obterTipoDocumentoBase() === '') {
    faltando.push('Tipo de documento');
  }

  if (obterTipoDocumentoBase() === 'Declaração' && obterTipoDeclaracaoSelecionado() === '') {
    secaoTiposDeclaracao.classList.add('invalida');
    setSubtipoExpandido('declaracao', true);
    faltando.push('Tipo de declaração');
  } else {
    secaoTiposDeclaracao.classList.remove('invalida');
  }

  if (!alunoBuscado) {
    inputRa.classList.add('invalid');
    faltando.push('Buscar Aluno');
  } else {
    camposValidacaoAluno.forEach(campo => {
      const erro = validarCampoAlunoIndividual(campo, true);
      if (erro !== '') {
        faltando.push(erro);
        return;
      }

      if (!campo.confirmado) {
        campo.input.classList.add('invalid');
        pendenciasConfirmacao.push(campo.nome);
      }
    });
  }

  if (pendenciasConfirmacao.length > 0) {
    faltando.push(`Confirmar dados do aluno: ${pendenciasConfirmacao.join(', ')}`);
  }

  if (faltando.length > 0) {
    statusAtual.textContent = `Preencha, valide e confirme todos os campos obrigatórios. Pendências: ${faltando.join(', ')}`;
    aplicarBadge('Campos obrigatórios', 'rgba(239, 68, 68, 0.18)', '#ef4444');
    topStatus.textContent = 'Aguardando dados';
    return { valido: false, faltando };
  }

  return { valido: true, faltando: [] };
}

function abrirModalConfirmacao() {
  if (btnResponder.disabled || loadingAtivo) return;

  const atendimento = inputAtendimento.value.trim() || 'Ainda não informado';
  const documento = obterDocumentoSelecionado();
  const nomeArquivo = arquivoManualSelecionado
    ? arquivoManualSelecionado.name
    : gerarNomeArquivoSimulado(documento, atendimento);

  resetConfirmacaoAtendimento();

  confirmacaoAtendimentoTopo.textContent = atendimento;
  confirmacaoDocumentoTopo.textContent = documento;
  confirmacaoArquivoNome.textContent = nomeArquivo;

  if (arquivoManualSelecionado) {
    confirmacaoArquivoInfo.textContent = 'Arquivo selecionado manualmente para preparar a futura etapa de automação.';
  } else {
    confirmacaoArquivoInfo.textContent = 'Arquivo preparado em modo visual para futura integração com o bot de emissão. Na próxima etapa, esse nome será substituído pelo arquivo real gerado pelo bot.';
  }

  modalConfirmacaoOverlay.classList.add('active');
}

function abrirPreviewDocumento(event) {
  if (event && typeof event.preventDefault === 'function') {
    event.preventDefault();
  }

  if (arquivoManualSelecionado || arquivoManualUrl) {
    const nomeArquivoManual = arquivoManualSelecionado
      ? arquivoManualSelecionado.name
      : (arquivoManualPersistidoNome || confirmacaoArquivoNome.textContent || 'documento.pdf');

    if (arquivoManualSelecionado && !arquivoManualUrl) {
      arquivoManualUrl = URL.createObjectURL(arquivoManualSelecionado);
    }

    prepararPreviewDocumento(
      arquivoManualUrl,
      nomeArquivoManual,
      'Arquivo selecionado manualmente para conferência, visualização e download.'
    );
    return;
  }

  if (documentoGeradoUrl) {
    prepararPreviewDocumento(
      documentoGeradoUrl,
      nomeDocumentoGerado,
      'Documento emitido disponível para visualização e download antes de responder o atendimento.'
    );
    return;
  }

  const documento = obterDocumentoSelecionado() || 'Documento';
  const atendimento = inputAtendimento.value.trim() || 'Ainda não informado';
  const colaborador = inputColaborador.value.trim() || 'Ainda não informado';
  const aluno = inputNome.value.trim() || 'Ainda não informado';
  const ra = inputRa.value.trim() || 'Ainda não informado';

  prepararPreviewDocumento(
    '',
    'arquivo_ainda_nao_gerado.pdf',
    'O documento ainda não foi emitido. Assim que a emissão acontecer, ele ficará disponível aqui para visualização e download.',
    `
      <h3>${documento} - Visualização Simulada</h3>
      <p><strong>Atendimento:</strong> ${atendimento}</p>
      <p><strong>Colaborador responsável:</strong> ${colaborador}</p>
      <p><strong>Aluno:</strong> ${aluno}</p>
      <p><strong>RA:</strong> ${ra}</p>
      <p><strong>Arquivo:</strong> arquivo_ainda_nao_gerado.pdf</p>
      <p><strong>Observação:</strong> Esta é uma visualização preparada para a futura integração com o bot real de emissão. Quando a automação estiver pronta, aqui será aberto o documento verdadeiro gerado pelo processo.</p>
    `
  );
}

function finalizarAtendimento() {
  const registro = {
    dataHora: formatarDataHoraAtual(),
    colaborador: inputColaborador.value.trim(),
    atendimento: inputAtendimento.value.trim(),
    documento: obterDocumentoSelecionado(),
    aluno: inputNome.value.trim(),
    ra: inputRa.value.trim(),
    origem: inputOrigem.value,
    arquivo: confirmacaoArquivoNome.textContent,
    status: 'Realizado'
  };

  adicionarHistorico(registro);

  statusAtual.textContent = 'Atendimento realizado com sucesso (simulação visual)';
  aplicarBadge('Realizado', 'rgba(16, 185, 129, 0.18)', '#10b981');

  topStatus.textContent = 'Atendimento realizado';

  modalPreviewOverlay.classList.remove('active');
  modalConfirmacaoOverlay.classList.remove('active');
  modalEmissaoOverlay.classList.remove('active');
  document.body.classList.remove('modal-open');
  document.getElementById('rpaEmissaoCard').classList.remove('active');

  clearTimeout(resetTimeout);
  resetTimeout = setTimeout(() => {
    resetFormulario();
    if (typeof agendarPersistenciaGlobal === 'function') agendarPersistenciaGlobal();
  }, MODAL_ANIMATION_TIME);
}

function atualizarDocumentoSelecionado() {
  atualizarVisibilidadeOpcoesDocumento();
  const documentoBase = obterTipoDocumentoBase();
  const documentoSelecionado = obterDocumentoSelecionado();
  const complementosHistorico = obterComplementosHistoricoSelecionados();

  if (documentoBase === '') {
    statusDocumento.textContent = 'Ainda não selecionado';
    btnEmitir.textContent = 'Emitir Documento';
    return;
  }

  if (documentoBase === 'Histórico Escolar' && complementosHistorico.length > 0) {
    statusDocumento.textContent = `Histórico Escolar • ${complementosHistorico.join(', ')}`;
  } else {
    statusDocumento.textContent = documentoSelecionado;
  }

  btnEmitir.textContent = `Emitir ${documentoSelecionado}`;
}

function atualizarAtendimento() {
  const origem = inputOrigem.value.trim();
  const atendimento = inputAtendimento.value.trim();
  const ra = inputRa.value.trim();
  const partes = [];

  if (origem !== '') partes.push(origem);
  if (atendimento !== '') partes.push(`Atendimento ${atendimento}`);
  if (ra !== '') partes.push(`RA ${ra}`);

  statusAtendimento.textContent = partes.length > 0 ? partes.join(' • ') : 'Ainda não preenchido';
}

function atualizarAluno() {
  const valor = inputNome.value.trim();

  if (!alunoBuscado) {
    statusAluno.textContent = valor !== '' ? valor : 'Ainda não preenchido';
    return;
  }

  statusAluno.textContent = valor !== '' ? valor : 'Validação pendente';
}

function atualizarEstadoBuscaAluno() {
  const podeBuscar =
    !topicosIniciaisTravados &&
    colaboradorConfirmado &&
    inputOrigem.value.trim() !== '' &&
    inputAtendimento.value.trim() !== '' &&
    inputRa.value.trim() !== '';

  btnBuscarAluno.disabled = !podeBuscar;
}

function atualizarColaboradorStatus() {
  const valor = inputColaborador.value.trim();
  const colaboradorAutorizado = sincronizarColaboradorAutorizadoFormulario();

  statusColaborador.textContent = colaboradorAutorizado
    ? colaboradorAutorizado.nome
    : (valor !== '' ? valor : 'Ainda não preenchido');

  btnConfirmarColaborador.disabled = valor === '';

  if (colaboradorConfirmado) {
    colaboradorConfirmado = false;
    btnConfirmarColaborador.classList.remove('confirmado');
    setFormularioLiberado(false);
  }
}

function confirmarColaborador() {
  const valor = inputColaborador.value.trim();

  if (valor === '') {
    inputColaborador.classList.add('invalid');
    inputEmailColaborador.value = '';
    definirAvisoColaborador('Informe um colaborador autorizado para continuar.');
    statusAtual.textContent = 'Informe e confirme o nome do colaborador para liberar os próximos tópicos';
    aplicarBadge('Bloqueado', 'rgba(239, 68, 68, 0.18)', '#ef4444');
    return;
  }

  const colaboradorAutorizado = sincronizarColaboradorAutorizadoFormulario({
    aplicarValorOficial: true,
    mostrarAviso: true
  });

  if (!colaboradorAutorizado) {
    inputColaborador.classList.add('invalid');
    setColaboradorConfirmado(false);
    statusAtual.textContent = 'Usuário não permitido para emissão. Se necessário, atualize a lista de colaboradores autorizados.';
    aplicarBadge('Acesso negado', 'rgba(239, 68, 68, 0.18)', '#ef4444');
    return;
  }

  statusColaborador.textContent = colaboradorAutorizado.nome;
  inputColaborador.classList.remove('invalid');
  definirAvisoColaborador('');
  setColaboradorConfirmado(true);
  statusAtual.textContent = 'Colaborador confirmado. Agora preencha os dados do atendimento e clique em Buscar Aluno';
  aplicarBadge('Em preenchimento', 'rgba(59, 130, 246, 0.18)', '#3b82f6');
}

function tratarEntradaNumericaComSimbolos(input) {
  input.value = sanitizarNumerosESimbolos(input.value);
  input.classList.remove('invalid');
}

function tratarEntradaSomenteLetras(input, permitirSeparadores = true) {
  input.value = sanitizarSomenteLetras(input.value, permitirSeparadores);
  input.classList.remove('invalid');
}

function redefinirBuscaAluno() {
  if (topicosIniciaisTravados) return;

  if (!alunoBuscado) {
    atualizarEstadoBuscaAluno();
    return;
  }

  limparCamposValidacaoAluno();
  setValidacaoAlunoLiberada(false);
  atualizarAluno();
  atualizarEstadoBuscaAluno();

  statusAtual.textContent = 'RA alterado. Clique em Buscar Aluno novamente para carregar os dados do aluno';
  aplicarBadge('Busca pendente', 'rgba(245, 158, 11, 0.15)', '#f59e0b');
  topStatus.textContent = 'Busca pendente';
}

function buscarAluno() {
  if (loadingAtivo) return;

  limparCamposInvalidos();

  const faltando = [];

  if (!colaboradorConfirmado) {
    inputColaborador.classList.add('invalid');
    faltando.push('Confirmação do colaborador');
  }

  if (inputOrigem.value.trim() === '') {
    inputOrigem.classList.add('invalid');
    faltando.push('Origem do atendimento');
  }

  if (inputAtendimento.value.trim() === '') {
    inputAtendimento.classList.add('invalid');
    faltando.push('Ticket / SAE');
  }

  if (inputRa.value.trim() === '') {
    inputRa.classList.add('invalid');
    faltando.push('RA Aluno');
  }

  if (faltando.length > 0) {
    statusAtual.textContent = `Preencha os dados obrigatórios antes da busca. Faltando: ${faltando.join(', ')}`;
    aplicarBadge('Campos obrigatórios', 'rgba(239, 68, 68, 0.18)', '#ef4444');
    topStatus.textContent = 'Aguardando dados';
    return;
  }

  statusAtual.textContent = 'Buscando aluno... aguarde a conclusão do processo';
  aplicarBadge('Buscando aluno', 'rgba(59, 130, 246, 0.18)', '#3b82f6');
  topStatus.textContent = 'Buscando aluno';

  executarLoading(
    'Buscando aluno',
    'Aguarde enquanto o aluno é localizado e os dados são preparados para validação.',
    () => {
      preencherDadosAlunoSimulados();
      setValidacaoAlunoLiberada(true);
      setTopicosIniciaisTravados(true);
      atualizarAluno();

      statusAtual.textContent = 'Busca concluída. A etapa 4 foi liberada e os tópicos 1, 2 e 3 foram bloqueados até você fechar e abrir o formulário novamente';
      aplicarBadge('Validação do aluno', 'rgba(59, 130, 246, 0.18)', '#3b82f6');
      topStatus.textContent = 'Aluno localizado';

      secaoValidacaoAluno.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (typeof agendarPersistenciaGlobal === 'function') agendarPersistenciaGlobal();
    }
  );
}

function confirmarCampoValidacao(campo) {
  if (!alunoBuscado) return;

  campo.input.classList.remove('invalid');
  const erro = validarCampoAlunoIndividual(campo, true);

  if (erro !== '') {
    statusAtual.textContent = `Confira o campo ${campo.nome.toLowerCase()} antes de confirmar`;
    aplicarBadge('Validação do aluno', 'rgba(239, 68, 68, 0.18)', '#ef4444');
    return;
  }

  campo.confirmado = true;
  campo.btnConfirmar.textContent = '✓';
  campo.btnConfirmar.classList.add('confirmado');
  setCampoValidacaoEditavel(campo, false);

  const todosConfirmados = camposValidacaoAluno.every(item => item.confirmado);
  statusAtual.textContent = todosConfirmados
    ? 'Dados do aluno confirmados. Agora você já pode seguir com as próximas ações'
    : `${campo.nome} confirmado. Continue a validação dos demais dados do aluno`;
  aplicarBadge('Validação do aluno', 'rgba(59, 130, 246, 0.18)', '#3b82f6');
}

function editarCampoValidacao(campo) {
  if (!alunoBuscado) return;

  campo.confirmado = false;
  campo.btnConfirmar.textContent = campo.textoConfirmarOriginal;
  campo.btnConfirmar.classList.remove('confirmado');
  campo.input.classList.remove('invalid');
  setCampoValidacaoEditavel(campo, true);

  statusAtual.textContent = `${campo.nome} liberado para edição`;
  aplicarBadge('Validação do aluno', 'rgba(59, 130, 246, 0.18)', '#3b82f6');

  if (typeof campo.input.focus === 'function') {
    campo.input.focus();
  }
}


function capturarEstadoRpa1() {
  return {
    colaborador: inputColaborador.value,
    emailColaborador: inputEmailColaborador.value,
    avisoColaborador: avisoColaborador.textContent,
    colaboradorConfirmado,
    alunoBuscado,
    topicosIniciaisTravados,
    documentoBase: obterTipoDocumentoBase(),
    declaracaoTipo: obterTipoDeclaracaoSelecionado(),
    historicoComplementos: obterComplementosHistoricoSelecionados(),
    origem: inputOrigem.value,
    atendimento: inputAtendimento.value,
    ra: inputRa.value,
    camposAluno: {
      nome: inputNome.value,
      rg: inputRg.value,
      orgao: inputOrgao.value,
      estadoCivil: inputEstadoCivil.value,
      nascimento: inputNascimento.value,
      cpf: inputCpf.value,
      estado: inputEstado.value,
      cidade: inputCidade.value
    },
    confirmacoesCampos: Object.fromEntries(camposValidacaoAluno.map(campo => [campo.input.id, Boolean(campo.confirmado)])),
    edicoesCampos: Object.fromEntries(camposValidacaoAluno.map(campo => [campo.input.id, !campo.input.disabled])),
    status: {
      colaborador: statusColaborador.textContent,
      documento: statusDocumento.textContent,
      atendimento: statusAtendimento.textContent,
      aluno: statusAluno.textContent,
      atual: statusAtual.textContent,
      badgeTexto: badgeStatus.textContent,
      badgeBackground: badgeStatus.style.background,
      badgeColor: badgeStatus.style.color,
      topStatus: topStatus.textContent
    },
    resposta: confirmacaoResposta.value,
    respostaReadOnly: confirmacaoResposta.readOnly,
    respostaConfirmada,
    documentoConfirmado,
    nomeDocumentoGerado,
    documentoGerado: Boolean(documentoGeradoUrl),
    documentoGeradoUrl: documentoGeradoUrl || '',
    arquivoManualNome: arquivoManualSelecionado ? arquivoManualSelecionado.name : (arquivoManualPersistidoNome || ''),
    arquivoManualUrl: arquivoManualUrl || '',
    confirmacaoArquivoNome: confirmacaoArquivoNome.textContent,
    confirmacaoArquivoInfo: confirmacaoArquivoInfo.textContent,
    confirmacaoRespostaStatus: statusConfirmacaoResposta.textContent,
    confirmacaoDocumentoStatus: statusConfirmacaoDocumento.textContent,
    confirmacaoFinalStatus: statusConfirmacaoFinal.textContent,
    complementosHistoricoExpandido,
    tiposDeclaracaoExpandido,
    btnResponderDisabled: btnResponder.disabled,
    modalAberto: modalEmissaoOverlay.classList.contains('active'),
    modalConfirmacaoAberto: modalConfirmacaoOverlay.classList.contains('active')
  };
}

function aplicarEstadoRpa1(estado) {
  if (!estado || typeof estado !== 'object') return;

  resetFormulario();

  inputColaborador.value = estado.colaborador || '';
  inputEmailColaborador.value = estado.emailColaborador || '';
  definirAvisoColaborador(estado.avisoColaborador || '');
  sincronizarColaboradorAutorizadoFormulario({ aplicarValorOficial: false });
  setColaboradorConfirmado(Boolean(estado.colaboradorConfirmado));

  radiosDocumento.forEach(radio => {
    radio.checked = radio.value === (estado.documentoBase || '');
  });

  radiosDeclaracaoTipo.forEach(radio => {
    radio.checked = radio.value === (estado.declaracaoTipo || '');
  });

  checkboxesComplementosHistorico.forEach(checkbox => {
    checkbox.checked = Array.isArray(estado.historicoComplementos) && estado.historicoComplementos.includes(checkbox.value);
  });

  atualizarVisibilidadeOpcoesDocumento();
  setSubtipoExpandido('historico', Boolean(estado.complementosHistoricoExpandido));
  setSubtipoExpandido('declaracao', Boolean(estado.tiposDeclaracaoExpandido));

  inputOrigem.value = estado.origem || '';
  inputAtendimento.value = estado.atendimento || '';
  inputRa.value = estado.ra || '';

  if (estado.camposAluno) {
    inputNome.value = estado.camposAluno.nome || '';
    inputRg.value = estado.camposAluno.rg || '';
    inputOrgao.value = estado.camposAluno.orgao || '';
    inputEstadoCivil.value = estado.camposAluno.estadoCivil || '';
    inputNascimento.value = estado.camposAluno.nascimento || '';
    inputCpf.value = estado.camposAluno.cpf || '';
    inputEstado.value = estado.camposAluno.estado || '';
    inputCidade.value = estado.camposAluno.cidade || '';
  }

  setValidacaoAlunoLiberada(Boolean(estado.alunoBuscado));
  if (estado.alunoBuscado) {
    setTopicosIniciaisTravados(Boolean(estado.topicosIniciaisTravados));
    camposValidacaoAluno.forEach(campo => {
      const confirmado = Boolean(estado.confirmacoesCampos && estado.confirmacoesCampos[campo.input.id]);
      campo.confirmado = confirmado;
      campo.btnConfirmar.textContent = confirmado ? '✓' : campo.textoConfirmarOriginal;
      campo.btnConfirmar.classList.toggle('confirmado', confirmado);
      const editavel = Boolean(estado.edicoesCampos && estado.edicoesCampos[campo.input.id]);
      setCampoValidacaoEditavel(campo, editavel);
    });
  }

  atualizarDocumentoSelecionado();
  atualizarAtendimento();
  atualizarAluno();

  if (estado.status) {
    statusColaborador.textContent = estado.status.colaborador || statusColaborador.textContent;
    statusDocumento.textContent = estado.status.documento || statusDocumento.textContent;
    statusAtendimento.textContent = estado.status.atendimento || statusAtendimento.textContent;
    statusAluno.textContent = estado.status.aluno || statusAluno.textContent;
    statusAtual.textContent = estado.status.atual || statusAtual.textContent;
    badgeStatus.textContent = estado.status.badgeTexto || badgeStatus.textContent;
    badgeStatus.style.background = estado.status.badgeBackground || badgeStatus.style.background;
    badgeStatus.style.color = estado.status.badgeColor || badgeStatus.style.color;
    topStatus.textContent = estado.status.topStatus || topStatus.textContent;
  }

  respostaConfirmada = Boolean(estado.respostaConfirmada);
  documentoConfirmado = Boolean(estado.documentoConfirmado);
  confirmacaoResposta.value = estado.resposta || RESPOSTA_PADRAO;
  confirmacaoResposta.readOnly = estado.respostaReadOnly !== false;
  btnEditarResposta.classList.toggle('editando', !confirmacaoResposta.readOnly);
  btnEditarResposta.textContent = confirmacaoResposta.readOnly ? 'Editar resposta' : 'Salvar resposta';
  btnConfirmarResposta.classList.toggle('confirmado', respostaConfirmada);
  btnConfirmarDocumento.classList.toggle('confirmado', documentoConfirmado);
  statusConfirmacaoResposta.textContent = estado.confirmacaoRespostaStatus || 'Aguardando confirmação da resposta';
  statusConfirmacaoDocumento.textContent = estado.confirmacaoDocumentoStatus || 'Aguardando confirmação do documento';
  statusConfirmacaoFinal.textContent = estado.confirmacaoFinalStatus || statusConfirmacaoFinal.textContent;

  if (estado.documentoGerado) {
    nomeDocumentoGerado = estado.nomeDocumentoGerado || nomeDocumentoGerado;
    if (estado.documentoGeradoUrl) {
      documentoGeradoUrl = estado.documentoGeradoUrl;
      documentoGeradoBlob = null;
    } else {
      prepararDocumentoGerado(nomeDocumentoGerado);
    }
    btnResponder.disabled = Boolean(estado.btnResponderDisabled);
    btnResponder.classList.toggle('btn-disabled', btnResponder.disabled);
    btnResponder.classList.toggle('btn-success', !btnResponder.disabled);
  }

  if (estado.arquivoManualUrl) {
    arquivoManualSelecionado = null;
    arquivoManualUrl = estado.arquivoManualUrl;
    arquivoManualPersistidoNome = estado.arquivoManualNome || estado.confirmacaoArquivoNome || '';
  }

  confirmacaoArquivoNome.textContent = estado.confirmacaoArquivoNome || (arquivoManualPersistidoNome || nomeDocumentoGerado);
  confirmacaoArquivoInfo.textContent = estado.confirmacaoArquivoInfo || confirmacaoArquivoInfo.textContent;

  atualizarEstadoBuscaAluno();
  atualizarEstadoBotaoFinal();
}

window.capturarEstadoRpa1 = capturarEstadoRpa1;
window.aplicarEstadoRpa1 = aplicarEstadoRpa1;

inputColaborador.addEventListener('input', function () {
  inputColaborador.value = sanitizarSomenteLetras(inputColaborador.value, true);
  inputColaborador.classList.remove('invalid');
  definirAvisoColaborador('');
  atualizarColaboradorStatus();
});

inputColaborador.addEventListener('keydown', function (event) {
  if (event.key === 'Enter') {
    event.preventDefault();
    confirmarColaborador();
  }
});

btnConfirmarColaborador.addEventListener('click', confirmarColaborador);

inputOrigem.addEventListener('change', function () {
  inputOrigem.classList.remove('invalid');
  atualizarAtendimento();
  atualizarEstadoBuscaAluno();
});

inputAtendimento.addEventListener('input', function () {
  tratarEntradaNumericaComSimbolos(inputAtendimento);
  atualizarAtendimento();
  atualizarEstadoBuscaAluno();
});

inputRa.addEventListener('input', function () {
  tratarEntradaNumericaComSimbolos(inputRa);
  atualizarAtendimento();
  redefinirBuscaAluno();
});

btnBuscarAluno.addEventListener('click', buscarAluno);

inputNome.addEventListener('input', function () {
  tratarEntradaSomenteLetras(inputNome, true);
  atualizarAluno();
});

inputRg.addEventListener('input', function () {
  inputRg.value = sanitizarRg(inputRg.value);
  inputRg.classList.remove('invalid');
});

inputOrgao.addEventListener('input', function () {
  inputOrgao.value = sanitizarOrgao(inputOrgao.value);
  inputOrgao.classList.remove('invalid');
});

inputEstadoCivil.addEventListener('change', function () {
  inputEstadoCivil.classList.remove('invalid');
});

inputNascimento.addEventListener('change', function () {
  inputNascimento.classList.remove('invalid');
});

inputCpf.addEventListener('input', function () {
  inputCpf.value = aplicarMascaraCpf(inputCpf.value);
  inputCpf.classList.remove('invalid');
});

inputEstado.addEventListener('input', function () {
  tratarEntradaSomenteLetras(inputEstado, false);
});

inputCidade.addEventListener('input', function () {
  tratarEntradaSomenteLetras(inputCidade, true);
});

camposValidacaoAluno.forEach(campo => {
  campo.btnConfirmar.addEventListener('click', function () {
    confirmarCampoValidacao(campo);
  });

  campo.btnEditar.addEventListener('click', function () {
    editarCampoValidacao(campo);
  });
});


toggleComplementosHistorico.addEventListener('click', function () {
  alternarSubtipo('historico');
});

toggleTiposDeclaracao.addEventListener('click', function () {
  alternarSubtipo('declaracao');
});

radiosDocumento.forEach(radio => {
  radio.addEventListener('change', function () {
    atualizarDocumentoSelecionado();
  });
});

radiosDeclaracaoTipo.forEach(radio => {
  radio.addEventListener('change', function () {
    secaoTiposDeclaracao.classList.remove('invalida');
    atualizarDocumentoSelecionado();
  });
});

checkboxesComplementosHistorico.forEach(checkbox => {
  checkbox.addEventListener('change', function () {
    atualizarDocumentoSelecionado();
  });
});

confirmacaoArquivoNome.addEventListener('click', abrirPreviewDocumento);
btnBaixarPreviewDocumento.addEventListener('click', baixarDocumentoPreview);

btnEmitir.addEventListener('click', function () {
  if (loadingAtivo) return;

  const validacao = validarCamposObrigatorios();
  const documentoSelecionado = obterDocumentoSelecionado();
  const atendimento = inputAtendimento.value.trim();

  if (!validacao.valido) {
    const primeiroCampoInvalido = document.querySelector('.invalid');
    if (primeiroCampoInvalido) {
      primeiroCampoInvalido.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (typeof primeiroCampoInvalido.focus === 'function') {
        primeiroCampoInvalido.focus();
      }
    }
    return;
  }

  statusAtual.textContent = 'Emitindo documento... aguarde a conclusão do processo';
  aplicarBadge('Emitindo', 'rgba(59, 130, 246, 0.18)', '#3b82f6');
  topStatus.textContent = 'Emitindo documento';

  executarLoading(
    'Emitindo documento',
    'Aguarde enquanto o documento está sendo preparado para emissão.',
    () => {
      const nomeArquivoGerado = gerarNomeArquivoSimulado(documentoSelecionado, atendimento);

      if (arquivoManualUrl) {
        URL.revokeObjectURL(arquivoManualUrl);
        arquivoManualUrl = null;
      }

      arquivoManualSelecionado = null;
      inputArquivoManual.value = '';

      prepararDocumentoGerado(nomeArquivoGerado);
      confirmacaoArquivoNome.textContent = nomeArquivoGerado;
      confirmacaoArquivoInfo.textContent = 'Documento emitido e disponível para visualização e download. Se quiser, você ainda pode substituir o arquivo manualmente depois.';

      statusAtual.textContent = 'Documento emitido com sucesso (simulação visual). A visualização e o download já estão disponíveis';
      aplicarBadge('Emitido', 'rgba(16, 185, 129, 0.18)', '#10b981');

      btnResponder.disabled = false;
      btnResponder.classList.remove('btn-disabled');
      btnResponder.classList.add('btn-success');

      topStatus.textContent = 'Documento emitido';
      limparCamposInvalidos();

      abrirPreviewDocumento();
      if (typeof agendarPersistenciaGlobal === 'function') agendarPersistenciaGlobal();
    }
  );
});

btnResponder.addEventListener('click', function () {
  abrirModalConfirmacao();
});

btnConfirmarResposta.addEventListener('click', function () {
  respostaConfirmada = !respostaConfirmada;

  if (respostaConfirmada) {
    btnConfirmarResposta.classList.add('confirmado');
    statusConfirmacaoResposta.textContent = 'Resposta confirmada para envio';
  } else {
    btnConfirmarResposta.classList.remove('confirmado');
    statusConfirmacaoResposta.textContent = 'Aguardando confirmação da resposta';
  }

  atualizarEstadoBotaoFinal();
  if (typeof agendarPersistenciaGlobal === 'function') agendarPersistenciaGlobal();
});

btnConfirmarDocumento.addEventListener('click', function () {
  documentoConfirmado = !documentoConfirmado;

  if (documentoConfirmado) {
    btnConfirmarDocumento.classList.add('confirmado');
    statusConfirmacaoDocumento.textContent = 'Documento confirmado para anexo';
  } else {
    btnConfirmarDocumento.classList.remove('confirmado');
    statusConfirmacaoDocumento.textContent = 'Aguardando confirmação do documento';
  }

  atualizarEstadoBotaoFinal();
  if (typeof agendarPersistenciaGlobal === 'function') agendarPersistenciaGlobal();
});

btnEditarResposta.addEventListener('click', function () {
  const estaEditando = !confirmacaoResposta.readOnly;

  if (!estaEditando) {
    confirmacaoResposta.readOnly = false;
    confirmacaoResposta.focus();
    btnEditarResposta.classList.add('editando');
    btnEditarResposta.textContent = 'Salvar resposta';

    respostaConfirmada = false;
    btnConfirmarResposta.classList.remove('confirmado');
    statusConfirmacaoResposta.textContent = 'Resposta em edição';
    atualizarEstadoBotaoFinal();
  } else {
    confirmacaoResposta.readOnly = true;
    btnEditarResposta.classList.remove('editando');
    btnEditarResposta.textContent = 'Editar resposta';

    statusConfirmacaoResposta.textContent = 'Resposta editada. Confirme novamente antes de enviar.';
  }

  if (typeof agendarPersistenciaGlobal === 'function') agendarPersistenciaGlobal();
});

btnEditarArquivo.addEventListener('click', function () {
  inputArquivoManual.click();
});

inputArquivoManual.addEventListener('change', function () {
  if (inputArquivoManual.files.length > 0) {
    arquivoManualSelecionado = inputArquivoManual.files[0];
    arquivoManualPersistidoNome = arquivoManualSelecionado.name;

    if (arquivoManualUrl && String(arquivoManualUrl).startsWith('blob:')) {
      URL.revokeObjectURL(arquivoManualUrl);
    }

    arquivoManualUrl = URL.createObjectURL(arquivoManualSelecionado);
    blobOuArquivoParaDataUrl(arquivoManualSelecionado)
      .then(dataUrl => {
        arquivoManualUrl = dataUrl || arquivoManualUrl;
        if (typeof agendarPersistenciaGlobal === 'function') agendarPersistenciaGlobal();
      })
      .catch(() => {});

    confirmacaoArquivoNome.textContent = arquivoManualSelecionado.name;
    confirmacaoArquivoInfo.textContent = 'Arquivo selecionado manualmente para preparar a futura etapa de automação. Clique no nome do arquivo para abrir.';
    documentoConfirmado = false;
    btnConfirmarDocumento.classList.remove('confirmado');
    statusConfirmacaoDocumento.textContent = 'Arquivo alterado. Confirme novamente o documento.';
    atualizarEstadoBotaoFinal();
    if (typeof agendarPersistenciaGlobal === 'function') agendarPersistenciaGlobal();
  }
});

btnRealizarAtendimento.addEventListener('click', function () {
  if (btnRealizarAtendimento.disabled || loadingAtivo) return;

  statusConfirmacaoFinal.textContent = 'Fluxo validado. Aguarde a execução final do atendimento.';

  executarLoading(
    'Realizando atendimento',
    'Aguarde enquanto o atendimento está sendo processado e finalizado.',
    () => {
      finalizarAtendimento();
    }
  );
});

btnLimpar.addEventListener('click', function () {
  resetFormulario();
  if (typeof agendarPersistenciaGlobal === 'function') agendarPersistenciaGlobal();
});

atualizarDocumentoSelecionado();
atualizarColaboradorStatus();
atualizarAtendimento();
atualizarAluno();
resetConfirmacaoAtendimento();


atualizarVisibilidadeOpcoesDocumento();
