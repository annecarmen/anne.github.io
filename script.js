const respiracaoTexto = document.getElementById("respiracaoTexto");
const fraseEl = document.getElementById("frase");
const toggleTema = document.getElementById("toggleTema");
const quiz = document.getElementById("quiz");
const resultadoQuiz = document.getElementById("resultadoQuiz");

// TEMA
let tema = localStorage.getItem("tema") || "claro";
if (tema === "escuro") document.body.classList.add("dark");

toggleTema.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  tema = document.body.classList.contains("dark") ? "escuro" : "claro";
  localStorage.setItem("tema", tema);
});

// FRASES
const frases = [
  "Respire fundo. Você está fazendo o seu melhor.",
  "Desacelerar também é produtividade.",
  "Você não precisa dar conta de tudo agora.",
  "Seja gentil com você.",
  "Dias nublados guardam o sol atrás deles.",
  "Por trás de um dia difícil, há uma versão forte de você que sempre seguiu em frente.",
  "Resista àqueles dias que querem esconder tudo de bom que já fizemos até hoje."
];

function novaFrase() {
  const index = Math.floor(Math.random() * frases.length);
  fraseEl.textContent = frases[index];
}
novaFrase();

// RESPIRAÇÃO
const circulo = document.getElementById("circulo");

function iniciarRespiracao() {
  respiracaoTexto.textContent = "Inspire...";
  circulo.style.transform = "scale(1.3)";

  setTimeout(() => {
    respiracaoTexto.textContent = "Segure...";
  }, 4000);

  setTimeout(() => {
    respiracaoTexto.textContent = "Expire...";
    circulo.style.transform = "scale(1)";
  }, 7000);

  setTimeout(() => {
    respiracaoTexto.textContent = "Respiração concluída 🌿";
  }, 11000);
}


const checkin = document.getElementById("checkin");
const respostaCheckin = document.getElementById("respostaCheckin");

checkin.addEventListener("change", () => {
  respostaCheckin.textContent =
    "Obrigado por compartilhar. Reconhecer como você está se sentindo já é um passo importante 🤍";
});


// QUIZ
quiz.addEventListener("submit", e => {
  e.preventDefault();

  const respostas = quiz.querySelectorAll("select");
  let pontuacao = 0;

  respostas.forEach(r => pontuacao += Number(r.value));

  if (pontuacao <= 2) {
    resultadoQuiz.textContent =
      "Você parece estar lidando bem, mas lembre-se de sempre cuidar de você 🤍";
  } else if (pontuacao <= 4) {
    resultadoQuiz.textContent =
      "Talvez seja um bom momento para desacelerar e observar seus sentimentos 🌱";
  } else {
    resultadoQuiz.textContent =
      "Você pode estar se sentindo sobrecarregado(a). Conversar com alguém de confiança ou um profissional pode ajudar 💙";
  }
});

const selectsQuiz = quiz.querySelectorAll("select");
const barra = document.getElementById("barra");

selectsQuiz.forEach(select => {
  select.addEventListener("change", () => {
    let respondidas = 0;
    selectsQuiz.forEach(s => {
      if (s.value !== "") respondidas++;
    });

    const progresso = (respondidas / selectsQuiz.length) * 100;
    barra.style.width = progresso + "%";
  });
});


