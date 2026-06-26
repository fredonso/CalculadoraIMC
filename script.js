function calcular() {
    const Peso = Number(document.getElementById("peso").value);
    const Altura = Number(document.getElementById("altura").value);
    const IMC = Peso/(Altura*Altura);
    const Classificacao = [
        {max: 18.5, texto: 'Abaixo do peso'},
        {max: 24.9, texto: 'Peso normal'},
        {max: 29.9, texto: 'Sobrepeso'},
        {max: 39.9, texto: 'Obesidade'},
        {max: Infinity, texto: 'Obesidade grave'}
    ];

    const resultado = document.querySelector('#imc');

    if (!Peso || !Altura || isNaN(Peso) || isNaN(Altura)) {
        alert("Todos os campos devem ser preenchidos corretamente!");
        return
    }
    
    document.getElementById("imc").innerHTML = `Alguém com ${String(Peso.toFixed(2))}kg e ${String(Altura.toFixed(2))}m possui um IMC de ${IMC.toFixed(2)}, classificado como: ${Classificacao.find(c => IMC <= c.max).texto ?? 'Erro inesperado.'}`;
    
    if (resultado.textContent.trim() !== '') {
        resultado.classList.add('com-texto');
    }
    
    document.getElementById("peso").value = "";
    document.getElementById("altura").value = "";
}