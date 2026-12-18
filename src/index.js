
const produtos = [
    {
        id: 1,
        nome: "Gelo em cubos - 3kg",
        preco: 4.50
    },
    {
        id: 2,
        nome: "Gelo em escama - 10kg",
        preco: 10
    },
    {
        id: 3,
        nome: "Gelo saborizado",
        preco: 3
    }
];

// Configuração do readline

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Funções do sistema

function listarProdutos() {

    console.log("");
    console.log("🧊 NOSSOS PRODUTOS");
    console.log("");

    for (const produto of produtos) {
        console.log(`${produto.id} - ${produto.nome} - R$ ${produto.preco.toFixed(2)}`);
    }

}

function confirmarPedido(pedido) {

    console.log("");
    console.log("📝 DADOS DO CLIENTE");

    rl.question("Digite seu nome: ", (nome) => {

        rl.question("Digite seu telefone/WhatsApp: ", (telefone) => {

            rl.question("Informe o endereço completo: ", (endereco) => {

                const pedidoCompleto = {
                    ...pedido,
                    cliente: {
                        nome,
                        telefone,
                        endereco
                    }
                };

                console.log("");
                console.log("✅ PEDIDO REGISTRADO!");
                console.log(`Cliente: ${pedidoCompleto.cliente.nome}`);
                console.log(`Telefone: ${pedidoCompleto.cliente.telefone}`);
                console.log(`Produto: ${pedidoCompleto.produto.nome}`);
                console.log(`Quantidade: ${pedidoCompleto.quantidade}`);
                console.log(`Total: R$ ${pedidoCompleto.total.toFixed(2)}`);
                console.log("Aguarde seu pedido!");

                retorno();

            });

        });

    });

}

function informarQuantidade(produto) {

    rl.question("Digite a quantidade: ", (quantidadeInformada) => {

        const quantidade = Number(quantidadeInformada);

        if (
            Number.isNaN(quantidade) ||
            !Number.isInteger(quantidade) ||
            quantidade <= 0
        ) {

            console.log("Por favor, informe uma quantidade válida.");
            informarQuantidade(produto);

        } else {

            const total = produto.preco * quantidade;

            const pedido = {
                produto,
                quantidade,
                total
            };

            // Resumo do pedido

            console.log("");
            console.log("🧾 RESUMO DO PEDIDO");
            console.log(`Produto: ${pedido.produto.nome}`);
            console.log(`Quantidade: ${pedido.quantidade} pacotes`);
            console.log(`Total: R$ ${pedido.total.toFixed(2)}`);

            console.log("");
            console.log("Deseja confirmar seu pedido?");
            console.log("1 - Sim, confirmar");
            console.log("2 - Não, cancelar");

            rl.question("Digite uma opção: ", (confirmacao) => {

                if (confirmacao === "1") {

                    confirmarPedido(pedido);

                } else if (confirmacao === "2") {

                    console.log("");
                    console.log("Pedido cancelado.");
                    retorno();

                } else {

                    console.log("Opção inválida.");
                    retorno();

                }

            });

        }

    });

}

function fazerPedido() {

    console.log("");
    console.log("🧊 FAZER PEDIDO");
    console.log("");

    for (const produto of produtos) {
        console.log(`${produto.id} - ${produto.nome} - R$ ${produto.preco.toFixed(2)}`);
    }

    console.log("");

    rl.question("Digite o número do produto: ", (produtoEscolhido) => {

        const idProduto = Number(produtoEscolhido);

        const produto = produtos.find((produto) => {
            return produto.id === idProduto;
        });

        if (produto) {

            console.log("");
            console.log("Produto selecionado:");
            console.log(produto.nome);
            console.log(`Preço: R$ ${produto.preco.toFixed(2)}`);

            informarQuantidade(produto);

        } else {

            console.log("Produto não encontrado.");
            console.log("Vamos tentar novamente.");
            fazerPedido();

        }

    });

}

function retorno() {

    console.log("");
    console.log("1 - Voltar para o menu");
    console.log("2 - Sair");

    rl.question("Digite uma opção: ", (retornar) => {

        if (retornar === "1") {

            exibirMenu();

        } else if (retornar === "2") {

            console.log("Até logo!");
            rl.close();

        } else {

            console.log("Opção inválida.");
            retorno();

        }

    });

}

function exibirMenu() {

    console.log("");
    console.log("==================================");
    console.log("            BEM VINDO!");
    console.log("==================================");
    console.log("");
    console.log("Olá! 👋 Como posso ajudar?");
    console.log("");
    console.log("1 - Ver produtos");
    console.log("2 - Fazer pedido");
    console.log("3 - Falar conosco");
    console.log("4 - Sair");
    console.log("");

    rl.question("Digite uma opção: ", (resposta) => {

        if (resposta === "1") {

            listarProdutos();
            retorno();

        } else if (resposta === "2") {

            fazerPedido();

        } else if (resposta === "3") {

            console.log("Aguarde. Um de nossos atendentes entrará em contato em breve.");
            rl.close();

        } else if (resposta === "4") {

            console.log("Até logo!");
            rl.close();

        } else {

            console.log("Opção inválida.");
            retorno();

        }

    });

}

// Iniciar o sistema

exibirMenu();
