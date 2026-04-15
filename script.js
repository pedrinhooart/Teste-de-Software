function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  const validUser = "admin";
  const validPass = "1234";

  if (username === validUser && password === validPass) {
    document.getElementById("message").innerText = "Login realizado com sucesso!";
  } else {
    document.getElementById("message").innerText = "Usuário ou senha inválidos!";
  }
}