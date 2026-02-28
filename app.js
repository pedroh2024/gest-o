const API = "COLOQUE_AQUI_SEU_LINK_DA_API"; 

async function carregarEstoque() {
  const res = await fetch(`${API}?action=listar`);
  const dados = await res.json();

  const div = document.getElementById("estoque");
  const select = document.getElementById("produtoSelect");

  div.innerHTML = "";
  select.innerHTML = "";

  dados.forEach(p => {
    div.innerHTML += `<p><b>${p.produto}:</b> ${p.estoque}</p>`;
    select.innerHTML += `<option value="${p.produto}">${p.produto}</option>`;
  });
}

async function descontar() {
  const produto = document.getElementById("produtoSelect").value;
  const qtd = document.getElementById("qtdInput").value;

  const res = await fetch(`${API}?action=descontar&produto=${encodeURIComponent(produto)}&qtd=${qtd}`);
  const dados = await res.json();

  if (dados.status === "ok") {
    alert("Estoque atualizado!");
  } else {
    alert(dados.msg);
  }

  carregarEstoque();
}

// carregamento inicial
carregarEstoque();
