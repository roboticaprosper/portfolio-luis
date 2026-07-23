const perguntas = [
    {
        pergunta: "O que significa “storm chase?",
        opcoes: ["Estudar o clima em laboratório", " Perseguir tempestades severas", "Medir a temperatura do ar"],
        correta: 1
    },
    
    {
        pergunta: "que veiculo sean casey criou?",
        opcoes: ["dominator3", "tiv", "dorothy"],
        correta: 1
    },
    
    {
        pergunta: "qual equipe mais famosa morreu por causa de um tornado?",
        opcoes: ["equipe dominador", "equipe twiester", "equipe dorothy"],
        correta: 1
    },
    
    {
        pergunta: "Em qual país o storm chase é mais popular?",
        opcoes: [" Brasil", "Japão", "Estados Unidos"],
        correta: 2
    },
    
    {
        pergunta: "O que é uma supercélula?",
        opcoes: [" Um furcão pequeno", "Um tipo de nuvem comum", "Uma tempestade organizada com rotação"],
        correta: 2
    },
    
    {
        pergunta: "Qual desses equipamentos é essencial para um storm chaser??",
        opcoes: ["Binóculo apenas", "GPS e radar meteorológico", "Guarda-chuva"],
        correta: 1
    },
    
    
    {
        pergunta: " O que é “Tornado Alley",
        opcoes: ["Um tipo de tempestade", "Uma rua famosa", "Uma região com muitos tornados nos EUA"],
        correta: 0
    },
    
    {
        pergunta: "Qual é um dos maiores perigos durante um storm chase?",
        opcoes: ["Falta de vento", "Tornados e granizo grande", "Neve constante"],
        correta: 1
    },
    
    {
        pergunta: "Qual o principal objetivo científico da caça a tempestades?",
        opcoes: ["Melhorar previsões e alertas", "Medir a poluição", "Medir a poluição"],
        correta: 0
    },
    
];

let atual = 0;
let pontos = 0;


let tempo = 0;
let intervalo;


const timerElemento = document.createElement("p");
timerElemento.id = "timer";
timerElemento.style.fontSize = "20px";
timerElemento.style.fontWeight = "bold";
timerElemento.style. marginBottom = "15px";
timerElemento.textContent = "Tempo: 00:00";


document.querySelector(".quiz").prepend(timerElemento);




function formatarTempo(segundos) {
    const min = Math.floor(segundos/60);
    const seg = segundos % 60;
    
    
    return `${String(min).padStart(2, "0")}:${String(seg).padStart(2, "0")}`;
}



function iniciarTimer() {
    intervalo = setInterval(() => {
        tempo++;
        document.getElementById("timer").textContent =
        "Tempo: "+ formatarTempo(tempo);
    }, 1000);
    
    
}

function carregarPergunta(){
    const p = perguntas[atual];
    
    
    document.getElementById("pergunta").textContent = p.pergunta;
    document.getElementById("opcoes").innerHTML = "";
    document.getElementById("proxima").style.display = "none";
    p.opcoes.forEach ((opcao, i) => {
        const botao = document.createElement("button");
        botao.textContent = opcao;
        botao.classList.add("opcao");
        
        
        botao.onclick = () => responder(botao, i);
        
        
        document.getElementById("opcoes").appendChild(botao);
        
        
    });
    
    
    
    
}


function responder(botaoClicado, indice) {
    const botoes = document.querySelectorAll(".opcao");
    const perguntaAtual = perguntas[atual];
    
    
    
    
    
    
    botoes.forEach(botao => {
        botao.disable =true;
    })
    
    
    if (indice === perguntaAtual.correta) {
        botaoClicado.classList.add("certa");
        pontos++;
        document.getElementById("pontos").textContent = "pontos: " + pontos;
        
        
    } else{
        botaoClicado.classList.add("errado");
        
        
        botoes[perguntaAtual.correta].classList.add("certa");
        
        
    }
    document.getElementById("proxima").style.display = "block";
    
}

document.getElementById("proxima").onclick = () => {
    atual++;
    
    
    
    if(atual < perguntas.length) {
        carregarPergunta();
    }else{
        finalizarQuiz();
        
    }
    
};




function finalizarQuiz() {
    
    
    clearInterval(intervalo);
    
    
    document.getElementById("pergunta").textContent = "parabens vc finalizou o quiz agora vai tomar um milk shak de morango hmmmmmmmmmmmmm que cremosa aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaah"
    
    document.getElementById("opcoes").innerHTML = `
    <h2>Vocé fez ${pontos}</h2>
    <p>Tempo total: ${formatarTempo(tempo)}</p>
`;
    
    document.getElementById("proximo").style.display = "none";
    
    
    
    
}













carregarPergunta();
iniciarTimer();
























































































































































































































































































