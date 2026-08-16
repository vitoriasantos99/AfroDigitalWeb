const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const senha = document.getElementById("senha").value.trim();

        if (email === "") {
            alert("Informe o seu e-mail.");
            return;
        }

        if (senha === "") {
            alert("Informe a sua senha.");
            return;
        }

        if (!email.includes("@")) {
            alert("Informe um e-mail válido.");
            return;
        }

        try {

            const resposta = await fetch("http://localhost:8081/usuarios");

            if (!resposta.ok) {
                throw new Error("Erro ao consultar os usuários.");
            }

            const usuarios = await resposta.json();

            const usuarioEncontrado = usuarios.find(function(usuario) {
                return usuario.email === email && usuario.senha === senha;
            });

            if (usuarioEncontrado) {
                alert("Login realizado com sucesso!");
                window.location.href = "menu.html";
            } else {
                alert("E-mail ou senha incorretos.");
            }

        } catch (erro) {

            console.error(erro);
            alert("Não foi possível conectar ao servidor.");

        }

    });

}
// =========================
// CADASTRO DE CLIENTE
// =========================

const cadastroForm = document.getElementById("cadastroForm");

if (cadastroForm) {

    cadastroForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        const telefone = document.getElementById("telefone").value.trim();
        const email = document.getElementById("email").value.trim();

        if (nome === "") {
            alert("Informe o nome do cliente.");
            return;
        }

        if (telefone === "") {
            alert("Informe o telefone do cliente.");
            return;
        }

        if (email === "") {
            alert("Informe o e-mail do cliente.");
            return;
        }

        if (!email.includes("@")) {
            alert("Informe um e-mail válido.");
            return;
        }

        const cliente = {
            nome: nome,
            telefone: telefone,
            email: email
        };

        try {

            const resposta = await fetch("http://localhost:8081/clientes", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(cliente)

            });

            if (!resposta.ok) {
                throw new Error("Erro ao cadastrar cliente.");
            }

            alert("Cliente cadastrado com sucesso!");

            cadastroForm.reset();

        } catch (erro) {

            console.error(erro);

            alert("Não foi possível cadastrar o cliente.");

        }

    });

}
// ==============================
// RECUPERAÇÃO DE SENHA
// ==============================

const recuperacaoForm = document.getElementById("recuperacaoForm");

if (recuperacaoForm) {

    recuperacaoForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("emailRecuperacao").value.trim();

        if (email === "") {
            alert("Informe o seu e-mail.");
            return;
        }

        if (!email.includes("@")) {
            alert("Informe um e-mail válido.");
            return;
        }

        alert("Solicitação de recuperação enviada com sucesso!");

        recuperacaoForm.reset();
    });
}

// ==============================
// CARREGAR CLIENTES NO AGENDAMENTO
// ==============================

const clienteSelect = document.getElementById("cliente");

if (clienteSelect) {

    fetch("http://localhost:8081/clientes")

        .then(function(resposta) {

            if (!resposta.ok) {
                throw new Error("Erro ao buscar clientes.");
            }

            return resposta.json();

        })

        .then(function(clientes) {

            clientes.forEach(function(cliente) {

                const opcao = document.createElement("option");

                opcao.value = cliente.nome;
                opcao.textContent = cliente.nome;

                clienteSelect.appendChild(opcao);

            });

        })

        .catch(function(erro) {

            console.error(erro);
            alert("Não foi possível carregar os clientes.");

        });

}

// ==============================
// AGENDAMENTO
// ==============================

const agendamentoForm = document.getElementById("agendamentoForm");

if (agendamentoForm) {

    agendamentoForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const cliente = document.getElementById("cliente").value.trim();
        const servico = document.getElementById("servico").value.trim();
        const data = document.getElementById("data").value;
        const hora = document.getElementById("hora").value;

        if (cliente === "") {
            alert("Informe o cliente.");
            return;
        }

        if (servico === "") {
            alert("Informe o serviço.");
            return;
        }

        if (data === "") {
            alert("Informe a data.");
            return;
        }

        if (hora === "") {
            alert("Informe o horário.");
            return;
        }

        const agendamento = {
            cliente: cliente,
            servico: servico,
            data: data,
            hora: hora
        };

        try {

            const resposta = await fetch("http://localhost:8081/agendamentos", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(agendamento)

            });

            if (!resposta.ok) {
                throw new Error("Erro ao cadastrar agendamento.");
            }

            alert("Agendamento realizado com sucesso!");

            agendamentoForm.reset();

        } catch (erro) {

            console.error(erro);

            alert("Não foi possível cadastrar o agendamento.");

        }

    });

}

// ==============================
// VISUALIZAÇÃO DA AGENDA
// ==============================

const listaAgendamentos = document.getElementById("listaAgendamentos");

if (listaAgendamentos) {

    fetch("http://localhost:8081/agendamentos")

        .then(function(resposta) {

            if (!resposta.ok) {
                throw new Error("Erro ao buscar agendamentos.");
            }

            return resposta.json();

        })

        .then(function(agendamentos) {

            agendamentos.forEach(function(agendamento) {

                // LINHA DO AGENDAMENTO
                const linha = document.createElement("div");
                linha.className = "agenda-linha";

                // CLIENTE
                const cliente = document.createElement("div");
                cliente.className = "agenda-item";
                cliente.textContent = agendamento.cliente;

                // PROCEDIMENTO
                const servico = document.createElement("div");
                servico.className = "agenda-item";
                servico.textContent = agendamento.servico;

                // DATA
                const data = document.createElement("div");
                data.className = "agenda-item";

                const dataFormatada =
                    agendamento.data.split("-").reverse().join("/");

                data.textContent = dataFormatada;

                // HORÁRIO
                const horario = document.createElement("div");
                horario.className = "agenda-item";

                horario.textContent =
                    agendamento.hora.substring(0, 5);

                // ADICIONA OS DADOS NA LINHA
                linha.appendChild(cliente);
                linha.appendChild(servico);
                linha.appendChild(data);
                linha.appendChild(horario);

                // ADICIONA A LINHA NA AGENDA
                listaAgendamentos.appendChild(linha);

            });

        })

        .catch(function(erro) {

            console.error(erro);
            alert("Não foi possível carregar a agenda.");

        });
}