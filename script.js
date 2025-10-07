// Taxas de câmbio (exemplo - você pode usar uma API)
const taxasMoeda = {
    USD: 1,
    EUR: 0.85,
    BRL: 5.20,
    JPY: 110.0,
    AUD: 1.35
};

// Fatores de conversão para comprimento
const fatoresComprimento = {
    M: 1,
    KM: 1000,
    CM: 0.01,
    MI: 1609.34
};

function converter(secao) {
    const tipo = secao.getAttribute('data-tipo');  //geratribute vai buscar atributos do HTML como o ID, data ID ou a propria class
    const valorInput = secao.querySelector('.valor-input');//busca elementos usando os seletore CSS
    const deUnidade = secao.querySelector('.de-unidade');
    const paraUnidade = secao.querySelector('.para-unidade');
    const resultadoInput = secao.querySelector('.resultado-input');
    //em resumo  document.querySelector()	Toda a página	Primeiro elemento
    //secao.querySelector()	Apenas na seção	Primeiro elemento dentro dela

    const valor = parseFloat(valorInput.value); //parsefloat vai corrigir os numero que entrar 
    const de = deUnidade.value;
    const para = paraUnidade.value;
    
    if (isNaN(valor)) { // is not a nuber, vai ver se o numero é valido
        resultadoInput.value = "Digite um valor válido";
        return;
    }
    
    let resultado;
    
    switch(tipo) {
        case 'moeda':
            resultado = converterMoeda(valor, de, para);
            break;
        case 'comprimento':
            resultado = converterComprimento(valor, de, para);
            break; // imterrompe a execução de controle 
        // Adicione outros casos aqui
        default:
            resultado = "Conversão não implementada";
    }
    
    resultadoInput.value = resultado;
}

function converterMoeda(valor, de, para) {
    // Converter para USD primeiro, depois para a moeda destino
    const valorEmUSD = valor / taxasMoeda[de];
    const valorConvertido = valorEmUSD * taxasMoeda[para];
    return valorConvertido.toFixed(2);
}

function converterComprimento(valor, de, para) {
    // Converter para metros primeiro, depois para unidade destino
    const valorEmMetros = valor * fatoresComprimento[de];
    const valorConvertido = valorEmMetros / fatoresComprimento[para];
    return valorConvertido.toFixed(6);
}

// Adicione event listeners após o carregamento da página
document.addEventListener('DOMContentLoaded', function() {
    const botoesConverter = document.querySelectorAll('.converter-btn');
    
    botoesConverter.forEach(botao => {
        botao.addEventListener('click', function() {
            const secao = this.closest('.conversor');
            converter(secao);
        });
    });
})