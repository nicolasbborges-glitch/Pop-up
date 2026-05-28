let popup = document.getElementById("popup");
let popupConteudo = document.getElementById("popupConteudo");

function fecharPopup() {
  popup.style.display = "none";
}

function abrirPopup(html) {
  popupConteudo.innerHTML = html;
  popup.style.display = "block";
}

function abrirLogin() {

  let html = `
    <h2>Login</h2>

    <input type="text" placeholder="Usuário">

    <input type="password" placeholder="Senha">

    <button onclick="alert('Login realizado!')">
      Entrar
    </button>
  `;

  abrirPopup(html);
}


function abrirConfirmacao() {

  let html = `
    <h2>Confirmação</h2>

    <p>Deseja realmente excluir este item?</p>

    <button onclick="respostaSim()">Sim</button>

    <button onclick="fecharPopup()">Não</button>
  `;

  abrirPopup(html);
}

function respostaSim() {
  alert("Item excluído!");
  fecharPopup();
}


function abrirImagem(src) {

  let html = `
    <h2>Imagem Ampliada</h2>

    <img src="${src}" class="imagem-popup">
  `;

  abrirPopup(html);
}


function abrirCuriosidade() {

  let curiosidades = [

    "O polvo tem 3 corações.",

    "O mel nunca estraga.",

    "A Terra não é totalmente redonda.",

    "Existem mais estrelas que grãos de areia."
  ];

  let aleatoria =
    curiosidades[Math.floor(Math.random() * curiosidades.length)];

  let html = `
    <h2>Curiosidade</h2>

    <p>${aleatoria}</p>
  `;

  abrirPopup(html);
}


function abrirAviso() {

  let html = `
    <h2>Digite a senha</h2>

    <input type="password" id="senha">

    <button onclick="verificarSenha()">
      Verificar
    </button>

    <p id="mensagem"></p>
  `;

  abrirPopup(html);
}

function verificarSenha() {

  let senha = document.getElementById("senha").value;

  let mensagem = document.getElementById("mensagem");

  let senhaCorreta = "1234";

  if (senha === senhaCorreta) {

    mensagem.innerHTML =
      "<span class='sucesso'>Parabéns! Senha correta.</span>";

  } else {

    mensagem.innerHTML =
      "<span class='erro'>Senha incorreta!</span>";
  }
}