function irPara(idTela) {
    document.querySelectorAll('.tela').forEach(t => t.classList.remove('ativa'));
    document.getElementById(idTela).classList.add('ativa');
    if(idTela === 'tela-sobre') resetarEnd();
}

const dadosEnd = [
    {
        chaves: ['seminario', 'seminário', 'projeto', 'apresentação', 'trabalho', 'evento', 'informática', 'informatica'],
        texto: "O <strong>Seminário de Informática</strong> é um projeto pedagógico central do <strong>Curso Técnico em Informática do Colégio Plano</strong>. <br><br>Neste projeto, os alunos são desafiados a explorar os diversos universos da tecnologia. Para esta edição, o tema escolhido foi a <strong>Inteligência Artificial</strong>, visando aprofundar o conhecimento sobre as ferramentas que estão moldando o futuro digital.",
        fontes: "Fonte: Coordenação Técnica / Equipe docente de informática - Colégio Plano"
    },
    {
        chaves: ['quem é você', 'quem é o end', 'o que você faz', 'end', 'quem criou', 'equipe', 'seu nome', 'propósito', 'ajuda'],
        texto: "Eu sou o <strong>End</strong>, um assistente virtual exclusivo desenvolvido pela <strong>equipe pedagógica de informática do Colégio Plano</strong> para auxiliar diretamente neste seminário. <br><br>Meu propósito é fornecer suporte técnico e informações precisas sobre IA para os alunos. No momento, meu 'banco de dados' é focado inteiramente neste projeto, por isso ainda não posso realizar outras tarefas fora deste contexto. <br><br><i>Curiosidade:</i> Minha meta de evolução é um dia me tornar tão eficiente quanto o <strong>J.A.R.V.I.S.</strong> (<i>Just A Rather Very Intelligent System</i>), a famosa inteligência artificial criada por Tony Stark no universo Marvel!",
        fontes: "Fontes: Documentação Interna / Wikipédia"
    },
    {
        chaves: ['ia', 'ia?', 'o que é', 'historia', 'surgiu', 'alan', 'turing', 'origem', 'dartmouth', '1950', '1956', 'redes neurais'],
        texto: "A <strong>Inteligência Artificial</strong> é o campo da ciência da computação que busca desenvolver sistemas capazes de realizar tarefas que exigiriam inteligência humana. <br><br><strong>Linha do Tempo:</strong><br>1. <strong>1950:</strong> Alan Turing propõe o 'Jogo da Imitação' para testar se máquinas podem pensar.<br>2. <strong>1956:</strong> O termo 'IA' é cunhado na Conferência de Dartmouth.<br>3. <strong>Era Moderna:</strong> O uso de <strong>Big Data</strong> e o poder de processamento massivo permitiram que as Redes Neurais (inspiradas no cérebro) resolvessem problemas complexos de visão e linguagem.",
        fontes: "Fontes: IBM / Britannica / Alan Turing Institute"
    },
    {
        chaves: ['lgpd', 'lei', 'privacidade', 'dados pessoais', 'proteção de dados', 'consentimento', 'anpd', 'vazamento', 'direito digital'],
        texto: "A <strong>Lei Geral de Proteção de Dados (Lei 13.709/2018)</strong> é o marco legal que protege a privacidade dos brasileiros. <br><br>No contexto da IA, a LGPD impõe limites rigorosos: <br>• <strong>Transparência:</strong> O usuário deve saber se seus dados estão sendo usados para treinar modelos de IA.<br>• <strong>Tratamento:</strong> Empresas só podem coletar o mínimo necessário (Minimização).<br>• <strong>Responsabilidade:</strong> Em caso de vazamentos ou decisões automatizadas discriminatórias, as instituições respondem legalmente perante a ANPD (Autoridade Nacional de Proteção de Dados).",
        fontes: "Fontes: Governo Digital Brasil / Cartilha de IA e Ética / Lei 13.709"
    },
    {
        chaves: ['hardware', 'gpu', 'placa de vídeo', 'nvidia', 'processamento', 'onde roda', 'cpu'],
        texto: "O treinamento e execução de IAs exigem uma arquitetura de hardware específica. Enquanto a <strong>CPU</strong> é o 'cérebro' multitarefa, as <strong>GPUs (Unidades de Processamento Gráfico)</strong> são as verdadeiras estrelas aqui. <br><br>Empresas como a <strong>NVIDIA</strong> lideram o mercado pois suas placas possuem milhares de 'Cores' que realizam cálculos matemáticos simples de forma simultânea (processamento paralelo). Isso é essencial para as operações de matrizes que sustentam as redes neurais artificiais modernas.",
        fontes: "Fontes: NVIDIA AI Architecture / TechCrunch Hardware Review"
    },
    {
        chaves: ['deepfake', 'rosto', 'trocar voz', 'perigo', 'fraude', 'segurança digital'],
        texto: "<strong>Deepfake</strong> é uma técnica que utiliza Redes Adversárias Generativas (GANs) para sobrepor rostos ou vozes em vídeos/áudios com realismo assustador. <br><br>Embora tenha aplicações no cinema, representa um grande risco à <strong>Segurança Digital</strong>, podendo ser usado para fraudes bancárias, extorsão e desinformação (Fake News). O combate a essa tecnologia envolve a 'Criptografia de Mídia' e o desenvolvimento de IAs que detectam padrões artificiais imperceptíveis ao olho humano.",
        fontes: "Fontes: MIT Media Lab / Kaspersky Lab Security Report"
    },
    {
        chaves: ['machine learning', 'deep learning', 'aprendizado de máquina', 'diferença'],
        texto: "Embora pareçam iguais, existe uma hierarquia técnica:<br>• <strong>Machine Learning (ML):</strong> É a prática de usar algoritmos para analisar dados, aprender com eles e fazer previsões (ex: filtro de spam).<br>• <strong>Deep Learning (DL):</strong> É uma subcategoria do ML que utiliza redes neurais profundas com muitas camadas. Ele não precisa que um humano diga quais características procurar; o próprio sistema aprende a identificar padrões complexos, como um rosto em uma multidão ou o sentido de uma frase.",
        fontes: "Fontes: Oracle AI / IBM Data Science Guide"
    },
    {
        chaves: ['prompt', 'comando', 'escrever', 'instrução', 'engenharia de prompt'],
        texto: "A <strong>Engenharia de Prompt</strong> é a habilidade de estruturar comandos para obter o melhor resultado de uma IA Generativa. <br><br>Um bom prompt deve seguir a estrutura: <strong>Contexto + Tarefa + Formato + Restrição</strong>. <br>Exemplo: 'Como um especialista em hardware (Contexto), explique o que é uma GPU (Tarefa) em forma de tópicos (Formato) sem usar termos muito técnicos (Restrição)'. Quanto mais preciso o input, menor a chance de alucinação da máquina.",
        fontes: "Fontes: OpenAI Prompt Guide / Alura Tech"
    },
    {
        chaves: ['confiavel', 'verdade', 'mentira', 'alucinação', 'erro'],
        texto: "IAs generativas não têm compromisso com a verdade, mas sim com a <strong>probabilidade estatística</strong> de uma palavra seguir a outra. Isso gera o fenômeno da <strong>Alucinação</strong>, onde a máquina inventa fatos com total confiança. <br><br>Por isso, na informática, o fator humano é vital: o 'Human-in-the-loop' garante que a resposta da IA passe por uma curadoria técnica antes de ser aceita como fato.",
        fontes: "Fontes: Google Safety Center / Microsoft AI Research"
    },
    {
        chaves: ['etica', 'moral', 'vies', 'justiça', 'preconceito'],
        texto: "A ética na IA lida com os <strong>Vieses Algorítmicos</strong>. Se os dados usados para treinar uma IA contêm preconceitos humanos, a IA irá reproduzi-los e até potencializá-los. <br><br>O desafio atual é criar IAs transparentes (Explainable AI) e auditáveis, garantindo que decisões sobre crédito, emprego ou justiça não sejam influenciadas por raça, gênero ou classe social de forma automatizada e invisível.",
        fontes: "Fontes: UNESCO Ethics of AI / Fórum Econômico Mundial"
    }
];

function verificarEnter(event) {
    if (event.key === 'Enter') processarPergunta();
}

function processarPergunta() {
    const input = document.getElementById('input-pergunta');
    const pergunta = input.value.toLowerCase().trim();
    const campoTexto = document.getElementById('campo-texto');
    const campoFontes = document.getElementById('campo-fontes');
    const btnReset = document.getElementById('btn-reset');

    if (pergunta === "") return;

    let respostaEncontrada = null;
    for (let item of dadosEnd) {
        if (item.chaves.some(chave => pergunta.includes(chave))) {
            respostaEncontrada = item;
            break;
        }
    }

    if (respostaEncontrada) {
        campoTexto.innerHTML = respostaEncontrada.texto;
        campoFontes.innerText = respostaEncontrada.fontes;
    } else {
        campoTexto.innerHTML = "Lamento, mas este tópico específico ainda não foi indexado no meu banco de dados técnico. <br><br>Para uma melhor experiência, tente consultar sobre: <strong>LGPD, Hardware (GPUs), Deepfake, Ética</strong> ou <strong>Machine Learning</strong>.";
        campoFontes.innerText = "";
    }

    btnReset.style.display = "block";
    input.value = "";
}

function resetarEnd() {
    document.getElementById('campo-texto').innerHTML = "Olá! Sou o assistente <strong>End</strong>. Para iniciarmos, digite uma <strong>palavra-chave</strong> ou uma <strong>pergunta breve</strong> sobre os temas do nosso seminário.";
    document.getElementById('campo-fontes').innerText = "";
    document.getElementById('btn-reset').style.display = "none";
    document.getElementById('input-pergunta').focus();
}

let emExecucao = false;
function reiniciarSorteio() {
    if (emExecucao) return;
    const display = document.getElementById('display');
    display.innerText = "000";
    display.style.color = "white";
    document.getElementById('status-msg').innerText = "Todos com o número em mãos";
}

function sortear() {
    if (emExecucao) return;
    emExecucao = true;
    const display = document.getElementById('display');
    const status = document.getElementById('status-msg');
    const total = 260;
    status.innerText = "Processando as Redes Neurais...";
    display.style.color = "white";

    const intervalo = setInterval(() => {
        const randomNum = Math.floor(Math.random() * total) + 1;
        display.innerText = randomNum.toString().padStart(3, '0');
    }, 50);

    setTimeout(() => {
        clearInterval(intervalo);
        const ganhador = Math.floor(Math.random() * total) + 1;
        display.innerText = ganhador.toString().padStart(3, '0');
        display.style.color = "#007bff"; 
        status.innerText = "Parabéns ao vencedor!";
        emExecucao = false;
    }, 9000); 
}