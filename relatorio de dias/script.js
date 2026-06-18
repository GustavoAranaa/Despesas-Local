class Despesa {
    constructor(ano, mes, dia, tipo, descricao, valor) {
        this.ano = ano;
        this.mes = mes;
        this.dia = dia;
        this.tipo = tipo;
        this.descricao = descricao;
        this.valor = valor;
    }
}

class Bd {
    constructor() {
        if (localStorage.getItem('id') === null) {
            localStorage.setItem('id', 0);
        }
    }

    getProximoId() {
        return Number(localStorage.getItem('id')) + 1;
    }

    gravar(despesa) {
        let id = this.getProximoId();

        localStorage.setItem(id, JSON.stringify(despesa));
        localStorage.setItem('id', id);
    }

    recuperarTodosRegistros() {
        let despesas = [];
        let id = localStorage.getItem('id');

        for (let i = 1; i <= id; i++) {
            let despesa = JSON.parse(localStorage.getItem(i));

            if (despesa !== null) {
                despesa.id = i;
                despesas.push(despesa);
            }
        }

        return despesas;
    }

    remover(id) {
        localStorage.removeItem(id);
    }
}

let bd = new Bd();

document.getElementById("form-despesa").addEventListener("submit", function (e) {
    e.preventDefault();

    let despesa = new Despesa(
        document.getElementById("ano").value,
        document.getElementById("mes").value,
        document.getElementById("dia").value,
        document.getElementById("tipo").value,
        document.getElementById("descricao").value,
        document.getElementById("valor").value
    );

    bd.gravar(despesa);

    this.reset();

    listarDespesas();
});

function listarDespesas() {
    let tbody = document.getElementById("lista-despesas");
    tbody.innerHTML = "";

    let despesas = bd.recuperarTodosRegistros();

    despesas.forEach(d => {
        let linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${d.dia}/${d.mes}/${d.ano}</td>
            <td>${d.tipo}</td>
            <td>${d.descricao}</td>
            <td>R$ ${d.valor}</td>
            <td>
                <button class="btn-excluir">Excluir</button>
            </td>
        `;

        linha.querySelector(".btn-excluir").addEventListener("click", () => {
            bd.remover(d.id);
            listarDespesas();
        });

        tbody.appendChild(linha);
    });
}

listarDespesas();