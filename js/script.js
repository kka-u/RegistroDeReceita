window.onload = main;

function main(){
    
    let tipo = document.getElementById('tipo');
    tipo.addEventListener('change', criar_option);
    let formulario = getElementById('gestao');
    formulario.addEventListener('submit', validar_formulario)
}

function criar_option(){
    let tipo = document.getElementById('tipo').value;
    let select = document.getElementById('categoria');
    const opcoes_receita = ['Mesada', 'Salário', 'Trabalho extra', 'Presente', 'Outros'];
    const opcoes_despesa = ['Alimentação', 'Transporte', 'Moradia', 'Saúde', 'Educação', 'Lazer', 'Outros'];

    select.innerHTML = '<option value="" > Selecione uma categoria...</option>'
    if (tipo === 'receita') {
        select.innerHTML = '';
        for (let i = 0; i < opcoes_receita.length; i++) {
            let option = document.createElement('option');
            option.value = opcoes_receita[i];
            option.text = opcoes_receita[i];
            select.appendChild(option);
        }
    }
    else if (tipo === 'despesa') {
        select.innerHTML = '';
        for (let i = 0; i < opcoes_despesa.length; i++) {
            let option = document.createElement('option');
            option.value = opcoes_despesa[i];
            option.text = opcoes_despesa[i];
            select.appendChild(option);
        }
    }
}
