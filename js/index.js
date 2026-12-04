window.onload = () => {
  const wrapperListaUsuarios = document.querySelector("#wrapper-usuarios");

  const CLASSE_LISTA_ITEM_USUARIOS = "item-usuario";
  const CLASSE_LISTA_ITEM_USUARIOS_NOME = "item-usuario";
  const CLASSE_BOTAO_VER = "btn-ver";
  const CLASSE_BOTAO_EXCLUIR = "btn-excluir";
  const CLASSE_BOTAO_INTERESSES = "btn-interesses";

  // Manipulação da DOM
  // Document Object Model

  const criarItemUsuario = (usuario) => {
    const ID_USUARIO = usuario?.id;
    const itemLinha = document.createElement("div");
    itemLinha.classList.add(CLASSE_LISTA_ITEM_USUARIOS_NOME);
    itemLinha.id = `usuario-${ID_USUARIO}`;

    const nomeUsuario = document.createElement("li");
    nomeUsuario.classList.add("nome-usuario");
    nomeUsuario.textContent = usuario?.nome;

    const botaoVer = document.createElement("button");
    botaoVer.classList.add(CLASSE_BOTAO_VER);
    botaoVer.textContent = "Ver usuário";

    const botaoInteressesVer = document.createElement("button");
    botaoInteressesVer.classList.add(CLASSE_BOTAO_INTERESSES);
    botaoInteressesVer.textContent = "Ver Interesses";

    botaoInteressesVer.addEventListener("click", () => {
      carregarInteressesPorId(ID_USUARIO);

    })

    botaoVer.addEventListener("click", () => {
      carregarUsuarioPorId(ID_USUARIO);
    });
    const botaoExcluir = document.createElement("button");
    botaoExcluir.classList.add(CLASSE_BOTAO_EXCLUIR);
    botaoExcluir.textContent = "Excluir usuário";

    botaoExcluir.addEventListener("click", () => {
      excluirUsuario(ID_USUARIO);
    });

    itemLinha.appendChild(nomeUsuario);
    itemLinha.appendChild(botaoVer);
    itemLinha.appendChild(botaoExcluir);
    itemLinha.appendChild(botaoInteressesVer);

    wrapperListaUsuarios.appendChild(itemLinha);
  };

  const URL_BASE_API = "http://localhost:3000";

  const carregarUsuarios = async () => {
    try {
      const resposta = await fetch(URL_BASE_API + "/usuarios");

      const dados = await resposta.json();

      for (const usuario of dados) {
        criarItemUsuario(usuario);
      }
    } catch (error) {
      console.log(`Ocorreu um erro ao buscar os usuários: ${error}`);
    }
  };

  const carregarUsuarioPorId = async (idUsuario) => {
    try {
      const resposta = await fetch(`${URL_BASE_API}/usuarios/${idUsuario}`);

      const dados = await resposta.json();

      const { id, nome, idade, cidade, hobbies } = dados;

      const dadosUsuario = {
        id,
        nome,
        idade,
        cidade,
      };

 

      alert(JSON.stringify(dadosUsuario));
    } catch (error) {
      console.log(`Ocorreu um erro ao buscar o usuário: ${error}`);
    }
  };

   const carregarInteressesPorId = async (idInteresses) => {
    try {
      const resposta1 = await fetch(
  `${URL_BASE_API}/usuarios/listaInteresses/${idInteresses}`
);

      const dados1 = await resposta1.json();

console.log(dados1);

      const { id, interesses } = dados1;

      const dadosInteresses = {
        id,
        interesses,
      };

         alert(JSON.stringify(dadosInteresses));
    } catch (error) {
      console.log(`Ocorreu um erro ao buscar o usuário: ${error}`);
    }
  };

  carregarUsuarios();

  const excluirUsuario = async (idUsuario) => {
    try {
      const resposta = await fetch(`${URL_BASE_API}/usuarios/${idUsuario}`, {
        method: "DELETE",
      });

      if (resposta.status === 204) {
        const itemLinhaUsuario = document.querySelector(
          `#usuario-${idUsuario}`,
        );
        wrapperListaUsuarios.removeChild(itemLinhaUsuario);
      }

      if (resposta.status === 404) {
        alert("Usuário não foi excluído, pois não foi encontrado!");
      }
    } catch (error) {
      console.log(`Ocorreu um erro ao excuir o usuário: ${error}`);
    }
  };
  const formularioCadastro = document.querySelector("#form-usuario");
  const cadastrarUsuario = async () => {
    try {
      const nome = document.querySelector("#nome").value;
      const idade = document.querySelector("#idade").value;
      const cidade = document.querySelector("#cidade").value;

      const botaoCadastrar = document.querySelector("#btn-cadastrar");

      const objetoUsuario = {
        nome,
        idade,
        cidade,
      };

      const resposta = await fetch(`${URL_BASE_API}/usuarios`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(objetoUsuario),
      });

      const dados = await resposta.json();

      const indiceUltimoUsuario = dados.length - 1;

      if (resposta.status == 201) {
        criarItemUsuario(dados[indiceUltimoUsuario]);
      }
    } catch (error) {
      console.log(`Ocorreu um erro ao cadastrar o usuário: ${error}`);
    }
  };

  formularioCadastro.addEventListener("submit", (e) => {
    e.preventDefault();
    cadastrarUsuario();
  });

  
const formularioCadastroInteresses = document.querySelector("#form-interesses");

const cadastrarInteresses = async () => {
  try {
    const interesse = document.querySelector("#interesse").value;
    const usuarioId = Number(
      document.querySelector("#usuarioId").value
    );

    const objetoInteresse = {
  usuarioId: Number(usuarioId),
  interesses: interesse,
};

    const resposta = await fetch(`${URL_BASE_API}/usuarios/listaInteresses`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(objetoInteresse),
    });

    if (!resposta.ok) {
      throw new Error("Erro ao cadastrar interesse.");
    }

    alert("Interesse cadastrado com sucesso!");

    formularioCadastroInteresses.reset();

  } catch (error) {
    console.log(`Ocorreu um erro ao cadastrar o interesse: ${error}`);
  }
};

formularioCadastroInteresses.addEventListener("submit", (e) => {
  e.preventDefault();
  cadastrarInteresses();
});
};