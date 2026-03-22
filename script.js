/* Script de Interatividade - Rosiele Motta
   Objetivo: Controle de tema e validação de formulário
*/

document.addEventListener('DOMContentLoaded', function() {
    
    // Configuração do Alternador de Tema
    const btnTema = document.getElementById('alternador-estilo');
    const corpoPagina = document.body;

    btnTema.addEventListener('click', () => {
        corpoPagina.classList.toggle('tema-escuro');
        // Pequena lógica para mudar o ícone do botão
        btnTema.textContent = corpoPagina.classList.contains('tema-escuro') ? '☀️' : '🌓';
    });

    // Manipulação do Formulário de Contato
    const formulario = document.getElementById('meu-formulario');
    const displayFeedback = document.getElementById('notificacao');

    formulario.addEventListener('submit', function(e) {
        e.preventDefault(); // Bloqueia o envio padrão para processar via JS

        // Captura de valores
        const dados = {
            nome: document.getElementById('nome').value.trim(),
            email: document.getElementById('email').value.trim(),
            texto: document.getElementById('mensagem').value.trim()
        };

        // Validação adicional (além do HTML5)
        if (dados.nome.length < 3) {
            alert("Por favor, insira seu nome completo.");
            return;
        }

        // Simulação de processamento
        const btn = document.getElementById('botao-enviar');
        btn.disabled = true;
        btn.textContent = "Enviando...";

        setTimeout(() => {
            // Sucesso
            displayFeedback.textContent = `Obrigado, ${dados.nome}! Recebemos sua mensagem.`;
            displayFeedback.style.display = 'block';
            
            // Reset do estado original
            formulario.reset();
            btn.disabled = false;
            btn.textContent = "Enviar Dados";

            // Alerta conforme requisito da atividade
            alert("Sucesso! O formulário foi validado e enviado virtualmente.");
        }, 1500);
    });
});