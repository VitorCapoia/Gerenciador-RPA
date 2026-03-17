const RESPOSTA_PADRAO_RPA20 = `Olá!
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

const modalRpa20Overlay = document.getElementById('modalRpa20Overlay');
const modalWizardRpa20Overlay = document.getElementById('modalWizardRpa20Overlay');
const modalRespostaLoteRpa20Overlay = document.getElementById('modalRespostaLoteRpa20Overlay');

const rpa20TabelaBody = document.getElementById('rpa20TabelaBody');
const rpa20TotalLinhas = document.getElementById('rpa20TotalLinhas');
const rpa20TotalEmitidos = document.getElementById('rpa20TotalEmitidos');
const rpa20TotalProntos = document.getElementById('rpa20TotalProntos');

const btnEditarLinhaRpa20 = document.getElementById('btnEditarLinhaRpa20');
const btnEmitirDocumentosRpa20 = document.getElementById('btnEmitirDocumentosRpa20');
const btnResponderAtendimentosRpa20 = document.getElementById('btnResponderAtendimentosRpa20');
const btnLimparPlanilhaRpa20 = document.getElementById('btnLimparPlanilhaRpa20');

const inputColaboradorRpa20 = document.getElementById('colaboradorRpa20');
const inputEmailColaboradorRpa20 = document.getElementById('emailColaboradorRpa20');
const avisoColaboradorRpa20 = document.getElementById('avisoColaboradorRpa20');
const btnConfirmarColaboradorRpa20 = document.getElementById('btnConfirmarColaboradorRpa20');
const blocoRestanteFormularioRpa20 = document.getElementById('blocoRestanteFormularioRpa20');
const secaoColaboradorRpa20 = document.getElementById('secaoColaboradorRpa20');
const secaoTipoDocumentoRpa20 = document.getElementById('secaoTipoDocumentoRpa20');
const secaoDadosAtendimentoRpa20 = document.getElementById('secaoDadosAtendimentoRpa20');

const radiosDocumentoRpa20 = document.querySelectorAll('input[name="documentoRpa20"]');
const radiosDeclaracaoTipoRpa20 = document.querySelectorAll('input[name="declaracaoTipoRpa20"]');
const checkboxesComplementosHistoricoRpa20 = document.querySelectorAll('input[name="historicoComplementoRpa20"]');
const secaoComplementosHistoricoRpa20 = document.getElementById('secaoComplementosHistoricoRpa20');
const conteudoComplementosHistoricoRpa20 = document.getElementById('conteudoComplementosHistoricoRpa20');
const toggleComplementosHistoricoRpa20 = document.getElementById('toggleComplementosHistoricoRpa20');
const secaoTiposDeclaracaoRpa20 = document.getElementById('secaoTiposDeclaracaoRpa20');
const conteudoTiposDeclaracaoRpa20 = document.getElementById('conteudoTiposDeclaracaoRpa20');
const toggleTiposDeclaracaoRpa20 = document.getElementById('toggleTiposDeclaracaoRpa20');

const inputOrigemRpa20 = document.getElementById('origemRpa20');
const inputAtendimentoRpa20 = document.getElementById('atendimentoRpa20');
const inputRaRpa20 = document.getElementById('raRpa20');
const btnBuscarAlunoRpa20 = document.getElementById('btnBuscarAlunoRpa20');

const secaoValidacaoAlunoRpa20 = document.getElementById('secaoValidacaoAlunoRpa20');
const inputNomeRpa20 = document.getElementById('nomeRpa20');
const inputRgRpa20 = document.getElementById('rgRpa20');
const inputOrgaoRpa20 = document.getElementById('orgaoRpa20');
const inputEstadoCivilRpa20 = document.getElementById('estadoCivilRpa20');
const inputNascimentoRpa20 = document.getElementById('nascimentoRpa20');
const inputCpfRpa20 = document.getElementById('cpfRpa20');
const inputEstadoRpa20 = document.getElementById('estadoRpa20');
const inputCidadeRpa20 = document.getElementById('cidadeRpa20');

const btnWizardVoltarRpa20 = document.getElementById('btnWizardVoltarRpa20');
const btnWizardProximoRpa20 = document.getElementById('btnWizardProximoRpa20');
const btnWizardConfirmarRpa20 = document.getElementById('btnWizardConfirmarRpa20');

const rpa20ResumoAtendimentos = document.getElementById('rpa20ResumoAtendimentos');
const rpa20ResumoDocumentos = document.getElementById('rpa20ResumoDocumentos');
const respostaLoteTextoRpa20 = document.getElementById('respostaLoteTextoRpa20');
const listaRespostaLoteRpa20 = document.getElementById('listaRespostaLoteRpa20');

const btnConfirmarRespostasLoteRpa20 = document.getElementById('btnConfirmarRespostasLoteRpa20');
const btnConfirmarDocumentosLoteRpa20 = document.getElementById('btnConfirmarDocumentosLoteRpa20');
const btnEditarRespostaLoteRpa20 = document.getElementById('btnEditarRespostaLoteRpa20');
const btnRealizarAtendimentosLoteRpa20 = document.getElementById('btnRealizarAtendimentosLoteRpa20');
const inputArquivoManualRpa20 = document.getElementById('inputArquivoManualRpa20');

let rpa20Dados = [];
let rpa20ModoEdicao = false;
let rpa20IndiceEdicao = null;
let rpa20ContadorId = 1;

let loteRespostasConfirmadas = false;
let loteDocumentosConfirmados = false;
let rpa20ArquivoEdicaoId = null;

let colaboradorConfirmadoRpa20 = false;
let alunoBuscadoRpa20 = false;
let topicosIniciaisTravadosRpa20 = false;
let complementosHistoricoExpandidoRpa20 = false;
let tiposDeclaracaoExpandidoRpa20 = false;

const camposValidacaoAlunoRpa20 = [
  {
    nome: 'Nome completo',
    input: inputNomeRpa20,
    btnConfirmar: document.getElementById('btnConfirmarNomeRpa20'),
    btnEditar: document.getElementById('btnEditarNomeRpa20')
  },
  {
    nome: 'RG',
    input: inputRgRpa20,
    btnConfirmar: document.getElementById('btnConfirmarRgRpa20'),
    btnEditar: document.getElementById('btnEditarRgRpa20')
  },
  {
    nome: 'Órgão emissor',
    input: inputOrgaoRpa20,
    btnConfirmar: document.getElementById('btnConfirmarOrgaoRpa20'),
    btnEditar: document.getElementById('btnEditarOrgaoRpa20')
  },
  {
    nome: 'Estado civil',
    input: inputEstadoCivilRpa20,
    btnConfirmar: document.getElementById('btnConfirmarEstadoCivilRpa20'),
    btnEditar: document.getElementById('btnEditarEstadoCivilRpa20')
  },
  {
    nome: 'Data de nascimento',
    input: inputNascimentoRpa20,
    btnConfirmar: document.getElementById('btnConfirmarNascimentoRpa20'),
    btnEditar: document.getElementById('btnEditarNascimentoRpa20')
  },
  {
    nome: 'CPF',
    input: inputCpfRpa20,
    btnConfirmar: document.getElementById('btnConfirmarCpfRpa20'),
    btnEditar: document.getElementById('btnEditarCpfRpa20')
  },
  {
    nome: 'Naturalidade - Estado',
    input: inputEstadoRpa20,
    btnConfirmar: document.getElementById('btnConfirmarEstadoRpa20'),
    btnEditar: document.getElementById('btnEditarEstadoRpa20')
  },
  {
    nome: 'Naturalidade - Cidade',
    input: inputCidadeRpa20,
    btnConfirmar: document.getElementById('btnConfirmarCidadeRpa20'),
    btnEditar: document.getElementById('btnEditarCidadeRpa20')
  }
];

camposValidacaoAlunoRpa20.forEach(campo => {
  campo.confirmado = false;
  campo.textoConfirmarOriginal = campo.btnConfirmar.textContent.trim();
});

function blobOuArquivoParaDataUrlRpa20(arquivoOuBlob) {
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

function definirAvisoColaboradorRpa20(mensagem = '') {
  avisoColaboradorRpa20.textContent = mensagem;
}

function obterColaboradorAutorizadoRpa20(valor = inputColaboradorRpa20.value) {
  if (typeof buscarColaboradorAutorizado !== 'function') return null;
  return buscarColaboradorAutorizado(valor);
}

function sincronizarColaboradorAutorizadoRpa20(opcoes = {}) {
  const {
    aplicarValorOficial = false,
    mostrarAviso = false
  } = opcoes;

  const valor = inputColaboradorRpa20.value.trim();

  if (valor === '') {
    inputEmailColaboradorRpa20.value = '';
    if (mostrarAviso) definirAvisoColaboradorRpa20('');
    return null;
  }

  const colaborador = obterColaboradorAutorizadoRpa20(valor);

  if (!colaborador) {
    inputEmailColaboradorRpa20.value = '';
    if (mostrarAviso) {
      definirAvisoColaboradorRpa20('Usuário não permitido para emissão. Se for um colaborador novo, adicione-o na lista do código.');
    }
    return null;
  }

  if (aplicarValorOficial) {
    inputColaboradorRpa20.value = colaborador.nome;
  }

  inputEmailColaboradorRpa20.value = colaborador.email;
  inputColaboradorRpa20.classList.remove('invalid');
  definirAvisoColaboradorRpa20('');
  return colaborador;
}

function confirmarColaboradorRpa20() {
  const valor = inputColaboradorRpa20.value.trim();

  if (valor === '') {
    inputColaboradorRpa20.classList.add('invalid');
    inputEmailColaboradorRpa20.value = '';
    definirAvisoColaboradorRpa20('Informe um colaborador autorizado para continuar.');
    return;
  }

  const colaborador = sincronizarColaboradorAutorizadoRpa20({
    aplicarValorOficial: true,
    mostrarAviso: true
  });

  if (!colaborador) {
    inputColaboradorRpa20.classList.add('invalid');
    setColaboradorConfirmadoRpa20(false);
    return;
  }

  setColaboradorConfirmadoRpa20(true);
  atualizarEstadoBuscaAlunoRpa20();
}

function obterTipoDocumentoBaseRpa20() {
  const selecionado = document.querySelector('input[name="documentoRpa20"]:checked');
  return selecionado ? selecionado.value : '';
}

function obterTipoDeclaracaoSelecionadoRpa20() {
  const selecionado = document.querySelector('input[name="declaracaoTipoRpa20"]:checked');
  return selecionado ? selecionado.value : '';
}

function obterComplementosHistoricoSelecionadosRpa20() {
  return Array.from(checkboxesComplementosHistoricoRpa20)
    .filter(checkbox => checkbox.checked)
    .map(checkbox => checkbox.value);
}

function obterDocumentoSelecionadoRpa20() {
  const documentoBase = obterTipoDocumentoBaseRpa20();

  if (documentoBase === 'Declaração') {
    return obterTipoDeclaracaoSelecionadoRpa20() || 'Declaração';
  }

  return documentoBase;
}

function obterDocumentoDescricaoRpa20() {
  const documentoBase = obterTipoDocumentoBaseRpa20();

  if (documentoBase === 'Histórico Escolar') {
    const complementos = obterComplementosHistoricoSelecionadosRpa20();
    if (complementos.length > 0) {
      return `${documentoBase} - ${complementos.join(', ')}`;
    }
  }

  if (documentoBase === 'Declaração') {
    return obterTipoDeclaracaoSelecionadoRpa20() || 'Declaração';
  }

  return documentoBase;
}

function setSubtipoExpandidoRpa20(tipo, expandido) {
  if (tipo === 'historico') {
    complementosHistoricoExpandidoRpa20 = expandido;
    conteudoComplementosHistoricoRpa20.classList.toggle('oculta', !expandido);
    toggleComplementosHistoricoRpa20.setAttribute('aria-expanded', expandido ? 'true' : 'false');
    return;
  }

  if (tipo === 'declaracao') {
    tiposDeclaracaoExpandidoRpa20 = expandido;
    conteudoTiposDeclaracaoRpa20.classList.toggle('oculta', !expandido);
    toggleTiposDeclaracaoRpa20.setAttribute('aria-expanded', expandido ? 'true' : 'false');
  }
}

function alternarSubtipoRpa20(tipo) {
  if (tipo === 'historico') {
    setSubtipoExpandidoRpa20('historico', !complementosHistoricoExpandidoRpa20);
    return;
  }

  if (tipo === 'declaracao') {
    setSubtipoExpandidoRpa20('declaracao', !tiposDeclaracaoExpandidoRpa20);
  }
}

function atualizarVisibilidadeOpcoesDocumentoRpa20() {
  const documentoBase = obterTipoDocumentoBaseRpa20();
  const exibirComplementos = documentoBase === 'Histórico Escolar';
  const exibirDeclaracoes = documentoBase === 'Declaração';

  secaoComplementosHistoricoRpa20.classList.toggle('oculta', !exibirComplementos);
  secaoTiposDeclaracaoRpa20.classList.toggle('oculta', !exibirDeclaracoes);

  if (!exibirComplementos) {
    setSubtipoExpandidoRpa20('historico', false);
  }

  if (!exibirDeclaracoes) {
    setSubtipoExpandidoRpa20('declaracao', false);
    secaoTiposDeclaracaoRpa20.classList.remove('invalida');
  }
}

function limparCamposInvalidosRpa20() {
  modalWizardRpa20Overlay.querySelectorAll('.invalid').forEach(elemento => {
    elemento.classList.remove('invalid');
  });

  secaoTiposDeclaracaoRpa20.classList.remove('invalida');
}

function resetConfirmacoesCamposValidacaoRpa20() {
  camposValidacaoAlunoRpa20.forEach(campo => {
    campo.confirmado = false;
    campo.btnConfirmar.textContent = campo.textoConfirmarOriginal;
    campo.btnConfirmar.classList.remove('confirmado');
    campo.btnEditar.classList.remove('editando');
    campo.input.classList.remove('invalid');
  });
}

function setCampoValidacaoEditavelRpa20(campo, editavel) {
  if (!alunoBuscadoRpa20) {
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

function limparCamposValidacaoAlunoRpa20() {
  inputNomeRpa20.value = '';
  inputRgRpa20.value = '';
  inputOrgaoRpa20.value = '';
  inputEstadoCivilRpa20.value = '';
  inputNascimentoRpa20.value = '';
  inputCpfRpa20.value = '';
  inputEstadoRpa20.value = '';
  inputCidadeRpa20.value = '';
}

function alternarVisibilidadeValidacaoAlunoRpa20(visivel) {
  secaoValidacaoAlunoRpa20.classList.toggle('oculta', !visivel);
}

function setValidacaoAlunoLiberadaRpa20(liberado) {
  alunoBuscadoRpa20 = liberado;
  alternarVisibilidadeValidacaoAlunoRpa20(liberado);
  secaoValidacaoAlunoRpa20.classList.toggle('bloqueado', !liberado);

  resetConfirmacoesCamposValidacaoRpa20();

  camposValidacaoAlunoRpa20.forEach(campo => {
    if (liberado) {
      setCampoValidacaoEditavelRpa20(campo, false);
    } else {
      campo.input.disabled = true;
      campo.btnConfirmar.disabled = true;
      campo.btnEditar.disabled = true;
    }
  });
}

function setTopicosIniciaisTravadosRpa20(travado) {
  topicosIniciaisTravadosRpa20 = travado;

  [secaoColaboradorRpa20, secaoTipoDocumentoRpa20, secaoDadosAtendimentoRpa20].forEach(secao => {
    if (!secao) return;

    secao.classList.toggle('bloqueado-topo', travado);
    secao.querySelectorAll('input, select, button').forEach(controle => {
      controle.disabled = travado;
    });
  });

  if (!travado) {
    inputColaboradorRpa20.disabled = false;
    btnConfirmarColaboradorRpa20.disabled = inputColaboradorRpa20.value.trim() === '';
  }
}

function atualizarEstadoBuscaAlunoRpa20() {
  if (topicosIniciaisTravadosRpa20) {
    btnBuscarAlunoRpa20.disabled = true;
    return;
  }

  const documentoBase = obterTipoDocumentoBaseRpa20();
  const declaracaoOk = documentoBase !== 'Declaração' || obterTipoDeclaracaoSelecionadoRpa20() !== '';

  btnBuscarAlunoRpa20.disabled = !(
    colaboradorConfirmadoRpa20 &&
    documentoBase !== '' &&
    declaracaoOk &&
    inputOrigemRpa20.value.trim() !== '' &&
    inputAtendimentoRpa20.value.trim() !== '' &&
    inputRaRpa20.value.trim() !== ''
  );
}

function setFormularioRpa20Liberado(liberado) {
  const controles = blocoRestanteFormularioRpa20.querySelectorAll('input, select, button');
  blocoRestanteFormularioRpa20.classList.toggle('bloqueado', !liberado);

  controles.forEach(controle => {
    controle.disabled = !liberado;
  });

  if (liberado && !topicosIniciaisTravadosRpa20) {
    setTopicosIniciaisTravadosRpa20(false);
  }

  if (!liberado) {
    setValidacaoAlunoLiberadaRpa20(false);
    btnBuscarAlunoRpa20.disabled = true;
  } else {
    setValidacaoAlunoLiberadaRpa20(false);
    atualizarEstadoBuscaAlunoRpa20();
  }
}

function setColaboradorConfirmadoRpa20(confirmado) {
  colaboradorConfirmadoRpa20 = confirmado;

  if (confirmado) {
    btnConfirmarColaboradorRpa20.textContent = 'OK';
    btnConfirmarColaboradorRpa20.classList.add('confirmado');
    btnConfirmarColaboradorRpa20.disabled = false;
    setFormularioRpa20Liberado(true);
  } else {
    btnConfirmarColaboradorRpa20.textContent = 'OK';
    btnConfirmarColaboradorRpa20.classList.remove('confirmado');
    btnConfirmarColaboradorRpa20.disabled = inputColaboradorRpa20.value.trim() === '';
    setFormularioRpa20Liberado(false);
  }
}

function gerarCpfSimuladoRpa20(raNumerico) {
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

function preencherDadosAlunoSimuladosRpa20() {
  const raNumerico = inputRaRpa20.value.replace(/\D/g, '');
  const finalRa = (raNumerico || '0000').slice(-4).padStart(4, '0');
  const dia = String((Number(finalRa.slice(0, 2)) % 28) + 1).padStart(2, '0');
  const mes = String((Number(finalRa.slice(2, 4)) % 12) + 1).padStart(2, '0');
  const ano = 1990 + (Number(finalRa) % 12);

  inputNomeRpa20.value = `Aluno localizado ${finalRa}`;
  inputRgRpa20.value = `12.${finalRa.slice(0, 3)}.${finalRa.slice(1)}-0`;
  inputOrgaoRpa20.value = 'SSP/PR';
  inputEstadoCivilRpa20.value = 'Solteiro';
  inputNascimentoRpa20.value = `${ano}-${mes}-${dia}`;
  inputCpfRpa20.value = gerarCpfSimuladoRpa20(raNumerico || '12345678901');
  inputEstadoRpa20.value = 'PR';
  inputCidadeRpa20.value = 'Maringá';
}

function validarCampoAlunoIndividualRpa20(campo, destacar = true) {
  const valor = campo.input.value.trim();

  if (valor === '') {
    if (destacar) campo.input.classList.add('invalid');
    return campo.nome;
  }

  if (campo.input === inputCpfRpa20 && !validarCPF(valor)) {
    if (destacar) campo.input.classList.add('invalid');
    return 'CPF válido';
  }

  if (campo.input === inputRgRpa20) {
    const rgNumeros = valor.replace(/\D/g, '');
    if (rgNumeros.length < 5 || rgNumeros.length > 14) {
      if (destacar) campo.input.classList.add('invalid');
      return 'RG válido';
    }
  }

  return '';
}

function validarTopicosAntesBuscaRpa20() {
  limparCamposInvalidosRpa20();

  if (inputColaboradorRpa20.value.trim() === '') {
    inputColaboradorRpa20.classList.add('invalid');
    alert('Preencha e confirme o nome do colaborador.');
    return false;
  }

  if (!colaboradorConfirmadoRpa20) {
    alert('Confirme o nome do colaborador antes de continuar.');
    return false;
  }

  const documentoBase = obterTipoDocumentoBaseRpa20();
  if (documentoBase === '') {
    alert('Selecione o tipo de documento.');
    return false;
  }

  if (documentoBase === 'Declaração' && obterTipoDeclaracaoSelecionadoRpa20() === '') {
    secaoTiposDeclaracaoRpa20.classList.add('invalida');
    setSubtipoExpandidoRpa20('declaracao', true);
    alert('Selecione o tipo de declaração antes de buscar o aluno.');
    return false;
  }

  if (inputOrigemRpa20.value.trim() === '') {
    inputOrigemRpa20.classList.add('invalid');
    alert('Selecione a origem do atendimento.');
    return false;
  }

  if (inputAtendimentoRpa20.value.trim() === '') {
    inputAtendimentoRpa20.classList.add('invalid');
    alert('Informe o Ticket / SAE.');
    return false;
  }

  if (inputRaRpa20.value.trim() === '') {
    inputRaRpa20.classList.add('invalid');
    alert('Informe o RA do aluno.');
    return false;
  }

  return true;
}

function buscarAlunoRpa20() {
  if (loadingAtivo) return;
  if (!validarTopicosAntesBuscaRpa20()) return;

  topStatus.textContent = 'Buscando aluno no RPA 2.0';

  executarLoading(
    'Buscando aluno',
    'Aguarde enquanto o bot localiza os dados do aluno no Gioconda para adicionar esse atendimento à planilha.',
    () => {
      preencherDadosAlunoSimuladosRpa20();
      setValidacaoAlunoLiberadaRpa20(true);
      setTopicosIniciaisTravadosRpa20(true);
      topStatus.textContent = 'Aluno localizado no RPA 2.0';
    }
  );
}

function atualizarConfirmacaoCampoRpa20(campo, confirmado) {
  campo.confirmado = confirmado;
  campo.btnConfirmar.classList.toggle('confirmado', confirmado);
  campo.btnConfirmar.textContent = confirmado ? '✓' : campo.textoConfirmarOriginal;
}

function confirmarCampoValidacaoRpa20(campo) {
  campo.input.classList.remove('invalid');
  const validacao = validarCampoAlunoIndividualRpa20(campo, true);

  if (validacao) {
    alert(`Confira o campo ${validacao}.`);
    return;
  }

  atualizarConfirmacaoCampoRpa20(campo, true);
  setCampoValidacaoEditavelRpa20(campo, false);
}

function editarCampoValidacaoRpa20(campo) {
  if (!alunoBuscadoRpa20) return;
  atualizarConfirmacaoCampoRpa20(campo, false);
  setCampoValidacaoEditavelRpa20(campo, true);
  campo.input.focus();
}

function todosCamposConfirmadosRpa20() {
  return camposValidacaoAlunoRpa20.every(campo => campo.confirmado);
}

function validarFormularioAdicionarRpa20() {
  if (!validarTopicosAntesBuscaRpa20()) return false;

  if (!alunoBuscadoRpa20) {
    alert('Clique em Buscar Aluno para liberar a validação antes de adicionar esse atendimento na planilha.');
    return false;
  }

  for (const campo of camposValidacaoAlunoRpa20) {
    campo.input.classList.remove('invalid');
    const resultado = validarCampoAlunoIndividualRpa20(campo, true);

    if (resultado) {
      alert(`Confira o campo ${resultado} antes de adicionar na planilha.`);
      return false;
    }
  }

  if (!todosCamposConfirmadosRpa20()) {
    alert('Confirme todos os campos da validação do aluno antes de adicionar na planilha.');
    return false;
  }

  return true;
}

function coletarDadosFormularioRpa20() {
  return {
    colaborador: inputColaboradorRpa20.value.trim(),
    documentoBase: obterTipoDocumentoBaseRpa20(),
    documentoDescricao: obterDocumentoDescricaoRpa20(),
    declaracaoTipo: obterTipoDeclaracaoSelecionadoRpa20(),
    historicoComplementos: obterComplementosHistoricoSelecionadosRpa20(),
    origem: inputOrigemRpa20.value.trim(),
    atendimento: inputAtendimentoRpa20.value.trim(),
    ra: inputRaRpa20.value.trim(),
    nomeAluno: inputNomeRpa20.value.trim(),
    estadoCivil: inputEstadoCivilRpa20.value.trim(),
    rg: inputRgRpa20.value.trim(),
    orgaoEmissor: inputOrgaoRpa20.value.trim(),
    dataNascimento: inputNascimentoRpa20.value.trim(),
    cpf: inputCpfRpa20.value.trim(),
    naturalidadeEstado: inputEstadoRpa20.value.trim(),
    naturalidadeCidade: inputCidadeRpa20.value.trim()
  };
}

function aplicarConfirmacoesSalvasRpa20() {
  camposValidacaoAlunoRpa20.forEach(campo => {
    atualizarConfirmacaoCampoRpa20(campo, true);
    setCampoValidacaoEditavelRpa20(campo, false);
  });
}

function preencherFormularioRpa20(item) {
  resetWizardRpa20();

  inputColaboradorRpa20.value = item.colaborador || '';
  sincronizarColaboradorAutorizadoRpa20({ aplicarValorOficial: true });
  setColaboradorConfirmadoRpa20(true);

  if (item.documentoBase) {
    const radioDocumento = Array.from(radiosDocumentoRpa20).find(radio => radio.value === item.documentoBase);
    if (radioDocumento) radioDocumento.checked = true;
  }

  atualizarVisibilidadeOpcoesDocumentoRpa20();

  if (Array.isArray(item.historicoComplementos)) {
    checkboxesComplementosHistoricoRpa20.forEach(checkbox => {
      checkbox.checked = item.historicoComplementos.includes(checkbox.value);
    });
  }

  if (item.declaracaoTipo) {
    const radioDeclaracao = Array.from(radiosDeclaracaoTipoRpa20).find(radio => radio.value === item.declaracaoTipo);
    if (radioDeclaracao) radioDeclaracao.checked = true;
  }

  inputOrigemRpa20.value = item.origem || '';
  inputAtendimentoRpa20.value = item.atendimento || '';
  inputRaRpa20.value = item.ra || '';

  setValidacaoAlunoLiberadaRpa20(true);
  inputNomeRpa20.value = item.nomeAluno || '';
  inputRgRpa20.value = item.rg || '';
  inputOrgaoRpa20.value = item.orgaoEmissor || '';
  inputEstadoCivilRpa20.value = item.estadoCivil || '';
  inputNascimentoRpa20.value = item.dataNascimento || '';
  inputCpfRpa20.value = item.cpf || '';
  inputEstadoRpa20.value = item.naturalidadeEstado || '';
  inputCidadeRpa20.value = item.naturalidadeCidade || '';

  setTopicosIniciaisTravadosRpa20(true);
  aplicarConfirmacoesSalvasRpa20();
  atualizarEstadoBuscaAlunoRpa20();
}

function resetWizardRpa20() {
  rpa20ModoEdicao = false;
  rpa20IndiceEdicao = null;

  inputColaboradorRpa20.value = '';
  inputEmailColaboradorRpa20.value = '';
  definirAvisoColaboradorRpa20('');
  inputOrigemRpa20.value = '';
  inputAtendimentoRpa20.value = '';
  inputRaRpa20.value = '';

  radiosDocumentoRpa20.forEach(radio => {
    radio.checked = false;
  });

  radiosDeclaracaoTipoRpa20.forEach(radio => {
    radio.checked = false;
  });

  checkboxesComplementosHistoricoRpa20.forEach(checkbox => {
    checkbox.checked = false;
  });

  setSubtipoExpandidoRpa20('historico', false);
  setSubtipoExpandidoRpa20('declaracao', false);
  atualizarVisibilidadeOpcoesDocumentoRpa20();

  limparCamposValidacaoAlunoRpa20();
  setTopicosIniciaisTravadosRpa20(false);
  colaboradorConfirmadoRpa20 = false;
  btnConfirmarColaboradorRpa20.classList.remove('confirmado');
  btnConfirmarColaboradorRpa20.textContent = 'OK';
  btnConfirmarColaboradorRpa20.disabled = true;
  setFormularioRpa20Liberado(false);
  atualizarEstadoBuscaAlunoRpa20();
  limparCamposInvalidosRpa20();
  btnWizardConfirmarRpa20.textContent = 'Adicionar à planilha';
}

function abrirModalRpa20() {
  if (loadingAtivo) return;

  limparSelecaoRpa();
  document.getElementById('rpaEmissao2Card').classList.add('active');
  modalRpa20Overlay.classList.add('active');
  document.body.classList.add('modal-open');

  atualizarResumoRpa20();
}

function fecharModalRpa20() {
  if (loadingAtivo) return;

  modalWizardRpa20Overlay.classList.remove('active');
  modalRespostaLoteRpa20Overlay.classList.remove('active');
  modalRpa20Overlay.classList.remove('active');
  document.body.classList.remove('modal-open');
  document.getElementById('rpaEmissao2Card').classList.remove('active');

  resetWizardRpa20();
  resetConfirmacoesLoteRpa20();
}

function abrirWizardRpa20() {
  resetWizardRpa20();
  modalWizardRpa20Overlay.classList.add('active');
  setTimeout(() => inputColaboradorRpa20.focus(), 100);
}

function fecharWizardRpa20() {
  if (loadingAtivo) return;
  modalWizardRpa20Overlay.classList.remove('active');
  resetWizardRpa20();
}

function obterIndicesSelecionadosRpa20() {
  const checkboxes = document.querySelectorAll('.rpa20-selecionar:checked');
  return Array.from(checkboxes).map(checkbox => Number(checkbox.dataset.index));
}

function editarLinhaSelecionadaRpa20() {
  const indicesSelecionados = obterIndicesSelecionadosRpa20();

  if (indicesSelecionados.length === 0) {
    alert('Selecione uma linha para editar.');
    return;
  }

  if (indicesSelecionados.length > 1) {
    alert('Selecione apenas uma linha para editar.');
    return;
  }

  const indice = indicesSelecionados[0];
  const registro = rpa20Dados[indice];

  if (!registro) {
    alert('Não foi possível localizar a linha selecionada.');
    return;
  }

  preencherFormularioRpa20(registro);
  rpa20ModoEdicao = true;
  rpa20IndiceEdicao = indice;
  btnWizardConfirmarRpa20.textContent = 'Salvar edição';
  modalWizardRpa20Overlay.classList.add('active');
}

function adicionarOuSalvarLinhaRpa20() {
  if (!validarFormularioAdicionarRpa20()) return;

  const dadosFormulario = coletarDadosFormularioRpa20();

  if (rpa20ModoEdicao && rpa20IndiceEdicao !== null) {
    const registroAtual = rpa20Dados[rpa20IndiceEdicao];

    if (
      registroAtual.documentoDescricao !== dadosFormulario.documentoDescricao ||
      registroAtual.atendimento !== dadosFormulario.atendimento ||
      registroAtual.ra !== dadosFormulario.ra
    ) {
      revogarDocumentoRegistroRpa20(registroAtual);
      registroAtual.documentoGerado = false;
      registroAtual.arquivoNome = '';
      registroAtual.arquivoUrl = '';
    }

    rpa20Dados[rpa20IndiceEdicao] = {
      ...registroAtual,
      ...dadosFormulario
    };
  } else {
    rpa20Dados.push({
      id: rpa20ContadorId++,
      ...dadosFormulario,
      documentoGerado: false,
      arquivoNome: '',
      arquivoUrl: '',
      atendimentoRealizado: false
    });
  }

  renderizarTabelaRpa20();
  atualizarResumoRpa20();
  modalWizardRpa20Overlay.classList.remove('active');
  resetWizardRpa20();
  if (typeof agendarPersistenciaGlobal === 'function') agendarPersistenciaGlobal();
}

function gerarNomeArquivoRpa20(item) {
  let tipo = 'documento';

  if (item.documentoBase === 'Declaração') {
    tipo = item.declaracaoTipo ? `declaracao_${normalizarParaSlug(item.declaracaoTipo)}` : 'declaracao';
  } else if (item.documentoBase === 'Histórico Escolar') {
    tipo = 'historico_escolar';
  } else if (item.documentoBase === 'Ementas') {
    tipo = 'ementas';
  }

  const numeroAtendimento = item.atendimento && item.atendimento.trim() !== '' ? item.atendimento.trim() : (item.ra || item.id);
  return `${tipo}_${numeroAtendimento}.pdf`;
}

function gerarLinhasDocumentoRpa20(item, nomeArquivo) {
  return [
    `${item.documentoDescricao || 'Documento'} - Documento Simulado`,
    '',
    `Aluno: ${item.nomeAluno || 'Ainda não informado'}`,
    `RA: ${item.ra || 'Ainda não informado'}`,
    `CPF: ${item.cpf || 'Ainda não informado'}`,
    `RG: ${item.rg || 'Ainda não informado'}`,
    `Nascimento: ${item.dataNascimento || 'Ainda não informado'}`,
    `Estado civil: ${item.estadoCivil || 'Ainda não informado'}`,
    `Naturalidade: ${item.naturalidadeCidade || 'Ainda não informada'} - ${item.naturalidadeEstado || 'Ainda não informada'}`,
    '',
    `Origem do atendimento: ${item.origem || 'Ainda não informada'}`,
    `Ticket / SAE: ${item.atendimento || 'Ainda não informado'}`,
    `Colaborador responsavel: ${item.colaborador || 'Ainda não informado'}`,
    `Arquivo: ${nomeArquivo}`,
    `Emitido em: ${formatarDataHoraAtual()}`,
    '',
    'Observacao: este arquivo foi gerado em modo visual no RPA Emissao de Documentos 2.0 para conferencia, visualizacao e download no lote.'
  ];
}

function revogarDocumentoRegistroRpa20(item) {
  if (item && item.arquivoUrl && String(item.arquivoUrl).startsWith('blob:')) {
    URL.revokeObjectURL(item.arquivoUrl);
  }

  if (item) {
    item.arquivoUrl = '';
  }
}

function prepararDocumentoRegistroRpa20(item) {
  revogarDocumentoRegistroRpa20(item);

  const arquivoNome = gerarNomeArquivoRpa20(item);
  const blob = montarBlobPdfSimulado(gerarLinhasDocumentoRpa20(item, arquivoNome));

  item.arquivoNome = arquivoNome;
  item.arquivoUrl = URL.createObjectURL(blob);
  item.documentoGerado = true;

  blobOuArquivoParaDataUrlRpa20(blob)
    .then(dataUrl => {
      item.arquivoDataUrl = dataUrl || item.arquivoDataUrl || '';
      item.arquivoUrl = item.arquivoDataUrl || item.arquivoUrl;
      if (typeof agendarPersistenciaGlobal === 'function') agendarPersistenciaGlobal();
    })
    .catch(() => {});

  return item.arquivoUrl;
}

function renderizarTabelaRpa20() {
  if (rpa20Dados.length === 0) {
    rpa20TabelaBody.innerHTML = `
      <tr id="rpa20TabelaVazia">
        <td colspan="14" class="rpa20-empty">
          Nenhum atendimento adicionado ainda. Clique em <strong>+ Adicionar atendimento</strong>.
        </td>
      </tr>
    `;
    return;
  }

  rpa20TabelaBody.innerHTML = rpa20Dados.map((item, index) => `
    <tr class="${item.documentoGerado ? 'rpa20-row-emitido' : ''}">
      <td><input type="checkbox" class="rpa20-selecionar" data-index="${index}"></td>
      <td>${item.colaborador}</td>
      <td>${item.documentoDescricao || item.documentoBase || '-'}</td>
      <td>${item.origem || '-'}</td>
      <td>${item.atendimento || '-'}</td>
      <td>${item.ra || '-'}</td>
      <td>${item.nomeAluno || '-'}</td>
      <td>${item.estadoCivil || '-'}</td>
      <td>${item.rg || '-'}</td>
      <td>${item.orgaoEmissor || '-'}</td>
      <td>${item.dataNascimento || '-'}</td>
      <td>${item.cpf || '-'}</td>
      <td>${item.naturalidadeEstado || '-'}</td>
      <td>${item.naturalidadeCidade || '-'}</td>
    </tr>
  `).join('');
}

function atualizarResumoRpa20() {
  const total = rpa20Dados.length;
  const emitidos = rpa20Dados.filter(item => item.documentoGerado).length;
  const prontos = rpa20Dados.filter(item => item.documentoGerado && !item.atendimentoRealizado).length;

  rpa20TotalLinhas.textContent = total;
  rpa20TotalEmitidos.textContent = emitidos;
  rpa20TotalProntos.textContent = prontos;
}

function emitirDocumentosRpa20() {
  if (loadingAtivo) return;

  if (rpa20Dados.length === 0) {
    alert('Adicione pelo menos um atendimento na planilha antes de emitir os documentos.');
    return;
  }

  topStatus.textContent = 'Emitindo documentos em lote';

  executarLoading(
    'Emitindo documentos em lote',
    'Aguarde enquanto os documentos dos atendimentos da planilha estão sendo gerados.',
    () => {
      rpa20Dados.forEach(item => {
        prepararDocumentoRegistroRpa20(item);
      });

      renderizarTabelaRpa20();
      atualizarResumoRpa20();
      topStatus.textContent = 'Documentos em lote emitidos';
      if (typeof agendarPersistenciaGlobal === 'function') agendarPersistenciaGlobal();
      alert('Documentos emitidos com sucesso no modo visual.');
    }
  );
}

function obterLinhasProntasParaResponderRpa20() {
  return rpa20Dados.filter(item => item.documentoGerado && !item.atendimentoRealizado);
}

function resetConfirmacoesLoteRpa20() {
  loteRespostasConfirmadas = false;
  loteDocumentosConfirmados = false;

  btnConfirmarRespostasLoteRpa20.classList.remove('confirmado');
  btnConfirmarDocumentosLoteRpa20.classList.remove('confirmado');
  btnEditarRespostaLoteRpa20.classList.remove('editando');
  btnEditarRespostaLoteRpa20.textContent = 'Editar resposta';

  respostaLoteTextoRpa20.value = RESPOSTA_PADRAO_RPA20;
  respostaLoteTextoRpa20.readOnly = true;

  atualizarBotaoFinalLoteRpa20();
}

function atualizarBotaoFinalLoteRpa20() {
  if (loteRespostasConfirmadas && loteDocumentosConfirmados) {
    btnRealizarAtendimentosLoteRpa20.disabled = false;
    btnRealizarAtendimentosLoteRpa20.classList.remove('btn-disabled');
    btnRealizarAtendimentosLoteRpa20.classList.add('btn-primary');
  } else {
    btnRealizarAtendimentosLoteRpa20.disabled = true;
    btnRealizarAtendimentosLoteRpa20.classList.remove('btn-primary');
    btnRealizarAtendimentosLoteRpa20.classList.add('btn-disabled');
  }
}


function editarDocumentoLoteRpa20(id) {
  const item = rpa20Dados.find(registro => registro.id === id);

  if (!item) {
    alert('Não foi possível localizar o atendimento para editar o documento.');
    return;
  }

  rpa20ArquivoEdicaoId = id;
  inputArquivoManualRpa20.value = '';
  inputArquivoManualRpa20.click();
}

function limparPlanilhaRpa20() {
  if (loadingAtivo) return;

  if (rpa20Dados.length === 0) {
    alert('A planilha já está vazia.');
    return;
  }

  const confirmar = window.confirm('Deseja limpar todos os alunos da planilha do RPA 2.0?');
  if (!confirmar) return;

  rpa20Dados.forEach(item => revogarDocumentoRegistroRpa20(item));
  rpa20Dados = [];

  renderizarTabelaRpa20();
  atualizarResumoRpa20();
  resetConfirmacoesLoteRpa20();
  listaRespostaLoteRpa20.innerHTML = '';
  modalRespostaLoteRpa20Overlay.classList.remove('active');
  topStatus.textContent = 'Planilha do RPA 2.0 limpa';
  if (typeof agendarPersistenciaGlobal === 'function') agendarPersistenciaGlobal();
}

function abrirModalRespostaLoteRpa20() {
  const linhasProntas = obterLinhasProntasParaResponderRpa20();

  if (linhasProntas.length === 0) {
    alert('Primeiro emita os documentos da planilha para depois responder os atendimentos.');
    return;
  }

  resetConfirmacoesLoteRpa20();

  rpa20ResumoAtendimentos.textContent = String(linhasProntas.length);
  rpa20ResumoDocumentos.textContent = String(linhasProntas.length);
  respostaLoteTextoRpa20.value = RESPOSTA_PADRAO_RPA20;

  listaRespostaLoteRpa20.innerHTML = linhasProntas.map(item => `
    <div class="lote-item">
      <div class="lote-item-topo">
        <div>
          <h4>${item.nomeAluno}</h4>
          <p>${item.documentoDescricao || 'Documento'} • Atendimento ${item.atendimento} • RA ${item.ra}</p>
        </div>
        <div class="lote-item-badge">Pronto para resposta</div>
      </div>

      <div class="lote-item-grid">
        <div class="lote-item-card">
          <strong>Colaborador</strong>
          <span>${item.colaborador}</span>
        </div>
        <div class="lote-item-card">
          <strong>Origem</strong>
          <span>${item.origem}</span>
        </div>
        <div class="lote-item-card">
          <strong>Documento</strong>
          <span>${item.documentoDescricao || '-'}</span>
        </div>
        <div class="lote-item-card">
          <strong>Arquivo</strong>
          <a href="#" onclick="abrirPreviewDocumentoRpa20(${item.id}); return false;">${item.arquivoNome}</a>
        </div>
      </div>

      <div class="lote-item-acoes">
        <button type="button" class="mini-btn" onclick="abrirPreviewDocumentoRpa20(${item.id})">Visualizar</button>
        <button type="button" class="mini-btn" onclick="editarDocumentoLoteRpa20(${item.id})">Editar documento</button>
      </div>
    </div>
  `).join('');

  modalRespostaLoteRpa20Overlay.classList.add('active');
}

function fecharModalRespostaLoteRpa20() {
  if (loadingAtivo) return;
  modalRespostaLoteRpa20Overlay.classList.remove('active');
}

function abrirPreviewDocumentoRpa20(id) {
  const item = rpa20Dados.find(registro => registro.id === id);
  if (!item) return;

  const info = item.documentoGerado
    ? 'Documento emitido em lote e disponível para visualização e download.'
    : 'Esse atendimento ainda não teve o documento emitido em lote.';

  prepararPreviewDocumento(
    item.arquivoUrl || null,
    item.arquivoNome || gerarNomeArquivoRpa20(item),
    info,
    `
      <h3>Documento - RPA 2.0</h3>
      <p><strong>Documento:</strong> ${item.documentoDescricao || '-'}</p>
      <p><strong>Atendimento:</strong> ${item.atendimento}</p>
      <p><strong>Colaborador:</strong> ${item.colaborador}</p>
      <p><strong>Aluno:</strong> ${item.nomeAluno}</p>
      <p><strong>RA:</strong> ${item.ra}</p>
      <p><strong>Observação:</strong> Emita os documentos do lote para liberar a visualização completa e o download.</p>
    `
  );
}

function realizarAtendimentosLoteRpa20() {
  if (btnRealizarAtendimentosLoteRpa20.disabled || loadingAtivo) return;

  const linhasProntas = obterLinhasProntasParaResponderRpa20();

  if (linhasProntas.length === 0) {
    alert('Não há atendimentos prontos para finalizar.');
    return;
  }

  topStatus.textContent = 'Respondendo atendimentos em lote';

  executarLoading(
    'Respondendo atendimentos em lote',
    'Aguarde enquanto os atendimentos da planilha estão sendo finalizados.',
    () => {
      linhasProntas.forEach(item => {
        adicionarHistorico({
          dataHora: formatarDataHoraAtual(),
          colaborador: item.colaborador,
          atendimento: item.atendimento,
          documento: item.documentoDescricao || 'Documento 2.0',
          aluno: item.nomeAluno,
          ra: item.ra,
          origem: 'RPA Emissão de Documentos 2.0',
          arquivo: item.arquivoNome,
          status: 'Realizado'
        });

        revogarDocumentoRegistroRpa20(item);
      });

      const idsFinalizados = linhasProntas.map(item => item.id);
      rpa20Dados = rpa20Dados.filter(item => !idsFinalizados.includes(item.id));

      renderizarTabelaRpa20();
      atualizarResumoRpa20();
      resetConfirmacoesLoteRpa20();

      modalRespostaLoteRpa20Overlay.classList.remove('active');
      modalWizardRpa20Overlay.classList.remove('active');
      modalRpa20Overlay.classList.remove('active');
      document.body.classList.remove('modal-open');
      document.getElementById('rpaEmissao2Card').classList.remove('active');

      topStatus.textContent = 'Atendimentos em lote realizados';
      if (typeof agendarPersistenciaGlobal === 'function') agendarPersistenciaGlobal();
    }
  );
}


function capturarEstadoRpa20() {
  return {
    dados: rpa20Dados.map(item => ({
      ...item,
      arquivoUrl: '',
      arquivoDataUrl: item.arquivoDataUrl || item.arquivoUrl || ''
    })),
    rpa20ContadorId,
    colaborador: inputColaboradorRpa20.value,
    emailColaborador: inputEmailColaboradorRpa20.value,
    avisoColaborador: avisoColaboradorRpa20.textContent,
    colaboradorConfirmadoRpa20,
    alunoBuscadoRpa20,
    topicosIniciaisTravadosRpa20,
    documentoBase: obterTipoDocumentoBaseRpa20(),
    declaracaoTipo: obterTipoDeclaracaoSelecionadoRpa20(),
    historicoComplementos: obterComplementosHistoricoSelecionadosRpa20(),
    origem: inputOrigemRpa20.value,
    atendimento: inputAtendimentoRpa20.value,
    ra: inputRaRpa20.value,
    camposAluno: {
      nome: inputNomeRpa20.value,
      rg: inputRgRpa20.value,
      orgao: inputOrgaoRpa20.value,
      estadoCivil: inputEstadoCivilRpa20.value,
      nascimento: inputNascimentoRpa20.value,
      cpf: inputCpfRpa20.value,
      estado: inputEstadoRpa20.value,
      cidade: inputCidadeRpa20.value
    },
    confirmacoesCampos: Object.fromEntries(camposValidacaoAlunoRpa20.map(campo => [campo.input.id, Boolean(campo.confirmado)])),
    edicoesCampos: Object.fromEntries(camposValidacaoAlunoRpa20.map(campo => [campo.input.id, !campo.input.disabled])),
    complementosHistoricoExpandido: complementosHistoricoExpandidoRpa20,
    tiposDeclaracaoExpandido: tiposDeclaracaoExpandidoRpa20,
    loteRespostasConfirmadas,
    loteDocumentosConfirmados,
    respostaLote: respostaLoteTextoRpa20.value,
    respostaLoteReadOnly: respostaLoteTextoRpa20.readOnly,
    rpa20ModoEdicao,
    rpa20IndiceEdicao,
    modalRpa20Aberto: modalRpa20Overlay.classList.contains('active'),
    modalWizardAberto: modalWizardRpa20Overlay.classList.contains('active'),
    modalRespostaAberto: modalRespostaLoteRpa20Overlay.classList.contains('active')
  };
}

function aplicarEstadoRpa20(estado) {
  if (!estado || typeof estado !== 'object') return;

  rpa20Dados.forEach(item => revogarDocumentoRegistroRpa20(item));
  rpa20Dados = Array.isArray(estado.dados) ? estado.dados.map(item => ({ ...item })) : [];
  rpa20ContadorId = Number(estado.rpa20ContadorId || (rpa20Dados.length + 1)) || 1;

  rpa20Dados.forEach(item => {
    if (item.arquivoDataUrl) {
      item.arquivoUrl = item.arquivoDataUrl;
    } else if (item.documentoGerado) {
      prepararDocumentoRegistroRpa20(item);
    } else {
      item.arquivoUrl = '';
    }
  });

  resetWizardRpa20();

  inputColaboradorRpa20.value = estado.colaborador || '';
  inputEmailColaboradorRpa20.value = estado.emailColaborador || '';
  definirAvisoColaboradorRpa20(estado.avisoColaborador || '');
  sincronizarColaboradorAutorizadoRpa20({ aplicarValorOficial: false, mostrarAviso: false });
  setColaboradorConfirmadoRpa20(Boolean(estado.colaboradorConfirmadoRpa20));

  radiosDocumentoRpa20.forEach(radio => {
    radio.checked = radio.value === (estado.documentoBase || '');
  });

  radiosDeclaracaoTipoRpa20.forEach(radio => {
    radio.checked = radio.value === (estado.declaracaoTipo || '');
  });

  checkboxesComplementosHistoricoRpa20.forEach(checkbox => {
    checkbox.checked = Array.isArray(estado.historicoComplementos) && estado.historicoComplementos.includes(checkbox.value);
  });

  atualizarVisibilidadeOpcoesDocumentoRpa20();
  setSubtipoExpandidoRpa20('historico', Boolean(estado.complementosHistoricoExpandido));
  setSubtipoExpandidoRpa20('declaracao', Boolean(estado.tiposDeclaracaoExpandido));

  inputOrigemRpa20.value = estado.origem || '';
  inputAtendimentoRpa20.value = estado.atendimento || '';
  inputRaRpa20.value = estado.ra || '';

  if (estado.camposAluno) {
    inputNomeRpa20.value = estado.camposAluno.nome || '';
    inputRgRpa20.value = estado.camposAluno.rg || '';
    inputOrgaoRpa20.value = estado.camposAluno.orgao || '';
    inputEstadoCivilRpa20.value = estado.camposAluno.estadoCivil || '';
    inputNascimentoRpa20.value = estado.camposAluno.nascimento || '';
    inputCpfRpa20.value = estado.camposAluno.cpf || '';
    inputEstadoRpa20.value = estado.camposAluno.estado || '';
    inputCidadeRpa20.value = estado.camposAluno.cidade || '';
  }

  setValidacaoAlunoLiberadaRpa20(Boolean(estado.alunoBuscadoRpa20));
  if (estado.alunoBuscadoRpa20) {
    setTopicosIniciaisTravadosRpa20(Boolean(estado.topicosIniciaisTravadosRpa20));
    camposValidacaoAlunoRpa20.forEach(campo => {
      const confirmado = Boolean(estado.confirmacoesCampos && estado.confirmacoesCampos[campo.input.id]);
      atualizarConfirmacaoCampoRpa20(campo, confirmado);
      const editavel = Boolean(estado.edicoesCampos && estado.edicoesCampos[campo.input.id]);
      setCampoValidacaoEditavelRpa20(campo, editavel);
    });
  }

  loteRespostasConfirmadas = Boolean(estado.loteRespostasConfirmadas);
  loteDocumentosConfirmados = Boolean(estado.loteDocumentosConfirmados);
  respostaLoteTextoRpa20.value = estado.respostaLote || RESPOSTA_PADRAO_RPA20;
  respostaLoteTextoRpa20.readOnly = estado.respostaLoteReadOnly !== false;
  btnEditarRespostaLoteRpa20.classList.toggle('editando', !respostaLoteTextoRpa20.readOnly);
  btnEditarRespostaLoteRpa20.textContent = respostaLoteTextoRpa20.readOnly ? 'Editar resposta' : 'Salvar resposta';
  btnConfirmarRespostasLoteRpa20.classList.toggle('confirmado', loteRespostasConfirmadas);
  btnConfirmarDocumentosLoteRpa20.classList.toggle('confirmado', loteDocumentosConfirmados);

  rpa20ModoEdicao = Boolean(estado.rpa20ModoEdicao);
  rpa20IndiceEdicao = estado.rpa20IndiceEdicao ?? null;
  btnWizardConfirmarRpa20.textContent = rpa20ModoEdicao ? 'Salvar edição' : 'Adicionar à planilha';

  renderizarTabelaRpa20();
  atualizarResumoRpa20();
  atualizarEstadoBuscaAlunoRpa20();
  atualizarBotaoFinalLoteRpa20();
}

window.capturarEstadoRpa20 = capturarEstadoRpa20;
window.aplicarEstadoRpa20 = aplicarEstadoRpa20;

inputColaboradorRpa20.addEventListener('input', function () {
  inputColaboradorRpa20.value = sanitizarSomenteLetras(inputColaboradorRpa20.value, true);
  btnConfirmarColaboradorRpa20.disabled = inputColaboradorRpa20.value.trim() === '';
  sincronizarColaboradorAutorizadoRpa20();
  definirAvisoColaboradorRpa20('');

  if (!topicosIniciaisTravadosRpa20) {
    btnConfirmarColaboradorRpa20.classList.remove('confirmado');
    colaboradorConfirmadoRpa20 = false;
    setFormularioRpa20Liberado(false);
  }

  inputColaboradorRpa20.classList.remove('invalid');
});

inputColaboradorRpa20.addEventListener('keydown', function (event) {
  if (event.key === 'Enter') {
    event.preventDefault();
    if (!btnConfirmarColaboradorRpa20.disabled) {
      confirmarColaboradorRpa20();
    }
  }
});

btnConfirmarColaboradorRpa20.addEventListener('click', confirmarColaboradorRpa20);

radiosDocumentoRpa20.forEach(radio => {
  radio.addEventListener('change', function () {
    atualizarVisibilidadeOpcoesDocumentoRpa20();
    secaoTiposDeclaracaoRpa20.classList.remove('invalida');
    atualizarEstadoBuscaAlunoRpa20();
  });
});

radiosDeclaracaoTipoRpa20.forEach(radio => {
  radio.addEventListener('change', function () {
    secaoTiposDeclaracaoRpa20.classList.remove('invalida');
    atualizarEstadoBuscaAlunoRpa20();
  });
});

checkboxesComplementosHistoricoRpa20.forEach(checkbox => {
  checkbox.addEventListener('change', atualizarEstadoBuscaAlunoRpa20);
});

toggleComplementosHistoricoRpa20.addEventListener('click', function () {
  alternarSubtipoRpa20('historico');
});

toggleTiposDeclaracaoRpa20.addEventListener('click', function () {
  alternarSubtipoRpa20('declaracao');
});

inputOrigemRpa20.addEventListener('change', function () {
  inputOrigemRpa20.classList.remove('invalid');
  atualizarEstadoBuscaAlunoRpa20();
});

inputAtendimentoRpa20.addEventListener('input', function () {
  inputAtendimentoRpa20.value = sanitizarNumerosESimbolos(inputAtendimentoRpa20.value);
  inputAtendimentoRpa20.classList.remove('invalid');
  atualizarEstadoBuscaAlunoRpa20();
});

inputRaRpa20.addEventListener('input', function () {
  inputRaRpa20.value = sanitizarNumerosESimbolos(inputRaRpa20.value);
  inputRaRpa20.classList.remove('invalid');
  atualizarEstadoBuscaAlunoRpa20();
});

btnBuscarAlunoRpa20.addEventListener('click', buscarAlunoRpa20);

camposValidacaoAlunoRpa20.forEach(campo => {
  campo.btnConfirmar.addEventListener('click', function () {
    confirmarCampoValidacaoRpa20(campo);
  });

  campo.btnEditar.addEventListener('click', function () {
    editarCampoValidacaoRpa20(campo);
  });

  campo.input.addEventListener('input', function () {
    if (campo.input === inputNomeRpa20 || campo.input === inputEstadoRpa20 || campo.input === inputCidadeRpa20) {
      campo.input.value = sanitizarSomenteLetras(campo.input.value, campo.input !== inputEstadoRpa20);
    }

    if (campo.input === inputRgRpa20) {
      campo.input.value = sanitizarRg(campo.input.value);
    }

    if (campo.input === inputOrgaoRpa20) {
      campo.input.value = sanitizarOrgao(campo.input.value);
    }

    if (campo.input === inputCpfRpa20) {
      campo.input.value = aplicarMascaraCpf(campo.input.value);
    }

    campo.input.classList.remove('invalid');
    atualizarConfirmacaoCampoRpa20(campo, false);
  });

  campo.input.addEventListener('change', function () {
    campo.input.classList.remove('invalid');
    atualizarConfirmacaoCampoRpa20(campo, false);
  });
});

btnWizardVoltarRpa20.addEventListener('click', fecharWizardRpa20);
btnWizardProximoRpa20.addEventListener('click', resetWizardRpa20);
btnWizardConfirmarRpa20.addEventListener('click', adicionarOuSalvarLinhaRpa20);

btnEditarLinhaRpa20.addEventListener('click', editarLinhaSelecionadaRpa20);
btnEmitirDocumentosRpa20.addEventListener('click', emitirDocumentosRpa20);
btnResponderAtendimentosRpa20.addEventListener('click', abrirModalRespostaLoteRpa20);

btnLimparPlanilhaRpa20.addEventListener('click', limparPlanilhaRpa20);

inputArquivoManualRpa20.addEventListener('change', function () {
  if (inputArquivoManualRpa20.files.length === 0 || rpa20ArquivoEdicaoId === null) return;

  const item = rpa20Dados.find(registro => registro.id === rpa20ArquivoEdicaoId);
  if (!item) {
    rpa20ArquivoEdicaoId = null;
    inputArquivoManualRpa20.value = '';
    return;
  }

  const arquivoSelecionado = inputArquivoManualRpa20.files[0];
  revogarDocumentoRegistroRpa20(item);
  item.arquivoNome = arquivoSelecionado.name;
  item.arquivoUrl = URL.createObjectURL(arquivoSelecionado);
  item.documentoGerado = true;

  blobOuArquivoParaDataUrlRpa20(arquivoSelecionado)
    .then(dataUrl => {
      item.arquivoDataUrl = dataUrl || item.arquivoDataUrl || '';
      item.arquivoUrl = item.arquivoDataUrl || item.arquivoUrl;
      if (typeof agendarPersistenciaGlobal === 'function') agendarPersistenciaGlobal();
    })
    .catch(() => {});

  loteDocumentosConfirmados = false;
  btnConfirmarDocumentosLoteRpa20.classList.remove('confirmado');
  atualizarBotaoFinalLoteRpa20();
  atualizarResumoRpa20();

  if (modalRespostaLoteRpa20Overlay.classList.contains('active')) {
    abrirModalRespostaLoteRpa20();
  }

  alert(`Documento do aluno ${item.nomeAluno} atualizado com sucesso.`);

  rpa20ArquivoEdicaoId = null;
  inputArquivoManualRpa20.value = '';
  if (typeof agendarPersistenciaGlobal === 'function') agendarPersistenciaGlobal();
});


btnConfirmarRespostasLoteRpa20.addEventListener('click', function () {
  loteRespostasConfirmadas = !loteRespostasConfirmadas;
  btnConfirmarRespostasLoteRpa20.classList.toggle('confirmado', loteRespostasConfirmadas);
  atualizarBotaoFinalLoteRpa20();
  if (typeof agendarPersistenciaGlobal === 'function') agendarPersistenciaGlobal();
});

btnConfirmarDocumentosLoteRpa20.addEventListener('click', function () {
  loteDocumentosConfirmados = !loteDocumentosConfirmados;
  btnConfirmarDocumentosLoteRpa20.classList.toggle('confirmado', loteDocumentosConfirmados);
  atualizarBotaoFinalLoteRpa20();
  if (typeof agendarPersistenciaGlobal === 'function') agendarPersistenciaGlobal();
});

btnEditarRespostaLoteRpa20.addEventListener('click', function () {
  const editando = !respostaLoteTextoRpa20.readOnly;

  if (!editando) {
    respostaLoteTextoRpa20.readOnly = false;
    respostaLoteTextoRpa20.focus();
    btnEditarRespostaLoteRpa20.classList.add('editando');
    btnEditarRespostaLoteRpa20.textContent = 'Salvar resposta';

    loteRespostasConfirmadas = false;
    btnConfirmarRespostasLoteRpa20.classList.remove('confirmado');
    atualizarBotaoFinalLoteRpa20();
  } else {
    respostaLoteTextoRpa20.readOnly = true;
    btnEditarRespostaLoteRpa20.classList.remove('editando');
    btnEditarRespostaLoteRpa20.textContent = 'Editar resposta';
  }

  if (typeof agendarPersistenciaGlobal === 'function') agendarPersistenciaGlobal();
});

btnRealizarAtendimentosLoteRpa20.addEventListener('click', realizarAtendimentosLoteRpa20);

modalRpa20Overlay.addEventListener('click', function () {
  fecharModalRpa20();
});

modalWizardRpa20Overlay.addEventListener('click', function () {
  fecharWizardRpa20();
});

modalRespostaLoteRpa20Overlay.addEventListener('click', function () {
  fecharModalRespostaLoteRpa20();
});

document.addEventListener('keydown', function (event) {
  if (loadingAtivo) return;

  if (event.key === 'Escape') {
    if (modalRespostaLoteRpa20Overlay.classList.contains('active')) {
      fecharModalRespostaLoteRpa20();
      return;
    }

    if (modalWizardRpa20Overlay.classList.contains('active')) {
      fecharWizardRpa20();
      return;
    }

    if (modalRpa20Overlay.classList.contains('active')) {
      fecharModalRpa20();
    }
  }
});

renderizarTabelaRpa20();
atualizarResumoRpa20();
resetConfirmacoesLoteRpa20();
