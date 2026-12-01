window.onload = main;

function main(){
    
    let tipo = document.getElementById('tipo');
    tipo.addEventListener('change', criar_option);
    let formulario = document.getElementById('gestao');
    formulario.addEventListener('submit', validar_formulario)
}

function criar_option(){
    let tipo = document.getElementById('tipo').value;
    let select = document.getElementById('categoria');
    let divCategoria = document.querySelector('.divCategoria');
    
    const opcoes_receita = ['Mesada', 'Salário', 'Trabalho extra', 'Presente', 'Outros'];
    const opcoes_despesa = ['Alimentação', 'Transporte', 'Moradia', 'Saúde', 'Educação', 'Lazer', 'Outros'];

    

    if(tipo === ''){
        divCategoria.style.display = 'none';
        return;
    }

    divCategoria.style.display = 'block';

    select.innerHTML = '<option value="" > Selecione uma categoria...</option>'

    let opcoes = [];

    if (tipo === 'receita'){
        opcoes = opcoes_receita;
    }
    else if (tipo === 'despesa'){
        opcoes = opcoes_despesa;
    }

    for(let i = 1; i < opcoes.length; i++){
        let option = document.createElement('option');
        option.value = opcoes[i];
        option.text = opcoes[i];
        select.appendChild(option);
    }
}

function validar_formulario(evento){

    evento.preventDefault();

    let desc = document.getElementById('descricao').value.trim();
    let valor = document.getElementById('valor').value;
    let data = document.getElementById('data').value;

    if (desc === ''){
        window.alert('descrição vazia')
        evento.preventDefault();
        return;
    }
    if (valor <= 0){
        window.alert('valor abaixo de zero')
        evento.preventDefault();
        return;
    }
    if (data === ''){
        window.alert('data vazia')
        evento.preventDefault();
        return;
    }

}