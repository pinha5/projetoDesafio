document.addEventListener('DOMContentLoaded', () => {
    const btnAddPro = document.getElementById('btn-add-pro');
    const listaPros = document.getElementById('lista-pros');

    const btnAddContra = document.getElementById('btn-add-contra');
    const listaContras = document.getElementById('lista-contras');

    btnAddPro.addEventListener('click', () => {
        const novoPro = prompt('Digite um novo ponto positivo da escola pública:');
        if (novoPro && novoPro.trim() !== '') {
            const li = document.createElement('li');
            li.textContent = novoPro.trim();
            listaPros.appendChild(li);
        } else {
            alert('Por favor, insira um texto válido.');
        }
    });

    btnAddContra.addEventListener('click', () => {
        const novoContra = prompt('Digite um novo ponto negativo da escola pública:');
        if (novoContra && novoContra.trim() !== '') {
            const li = document.createElement('li');
            li.textContent = novoContra.trim();
            listaContras.appendChild(li);
        } else {
            alert('Por favor, insira um texto válido.');
        }
    });
});
