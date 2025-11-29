const BASE_URL = "http://localhost:8080/produtos";

// --- CADASTRAR ---
async function cadastrar() {
    const data = {
        produto: document.getElementById("produto").value,
        fabricante: document.getElementById("fabricante").value,
        estoque: parseInt(document.getElementById("estoque").value),
        valor: parseFloat(document.getElementById("valor").value)
    };

    if (!data.produto || !data.fabricante || isNaN(data.estoque) || isNaN(data.valor)) {
        document.getElementById("output").innerText = "Por favor, preencha todos os campos corretamente.";
        return;
    }

    try {
        const response = await fetch(`${BASE_URL}/add`, { // POST /add
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            const erro = await response.text();
            document.getElementById("output").innerText = "Erro ao cadastrar: " + erro;
            return;
        }

        const result = await response.json();
        document.getElementById("output").innerText = `Medicamento cadastrado com sucesso! ID: ${result.id}`;
    } catch (error) {
        document.getElementById("output").innerText = "Erro ao cadastrar: " + error;
    }
}

// --- ATUALIZAR ---
async function atualizar() {
    const id = parseInt(document.getElementById("id").value);
    const data = {
        id: id,
        produto: document.getElementById("produto").value,
        fabricante: document.getElementById("fabricante").value,
        estoque: parseInt(document.getElementById("estoque").value),
        valor: parseFloat(document.getElementById("valor").value)
    };

    if (isNaN(id) || !data.produto || !data.fabricante || isNaN(data.estoque) || isNaN(data.valor)) {
        document.getElementById("output").innerText = "Por favor, preencha todos os campos corretamente.";
        return;
    }

    try {
        const response = await fetch(`${BASE_URL}/update`, { // PUT /update
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            const erro = await response.text();
            document.getElementById("output").innerText = "Erro ao atualizar: " + erro;
            return;
        }

        const result = await response.json();
        document.getElementById("output").innerText = `Medicamento atualizado com sucesso! ID: ${result.id}`;
    } catch (error) {
        document.getElementById("output").innerText = "Erro ao atualizar: " + error;
    }
}

// --- DELETAR ---
async function deletar() {
    const id = parseInt(document.getElementById("id").value);

    if (isNaN(id)) {
        document.getElementById("output").innerText = "Por favor, informe um ID válido.";
        return;
    }

    const confirmacao = confirm(`Tem certeza que deseja deletar o medicamento com ID ${id}?`);
    if (!confirmacao) {
        document.getElementById("output").innerText = "Operação cancelada.";
        return;
    }

    try {
        const response = await fetch(`${BASE_URL}/delete/${id}`, { method: "DELETE" }); // DELETE /delete/{id}

        if (response.status === 204) {
            document.getElementById("output").innerText = `Medicamento ID ${id} deletado com sucesso!`;
        } else {
            const erro = await response.text();
            document.getElementById("output").innerText = `Erro ao deletar: ${erro || "Medicamento não encontrado."}`;
        }
    } catch (error) {
        document.getElementById("output").innerText = "Erro ao deletar: " + error;
    }
}

// --- LISTAR TODOS ---
async function listarTodos() {
    try {
        const response = await fetch(BASE_URL);
        if (!response.ok) {
            document.getElementById("output").innerText = "Erro ao carregar medicamentos.";
            return;
        }

        const dados = await response.json();
        if (dados.length === 0) {
            document.getElementById("output").innerText = "Nenhum medicamento cadastrado.";
            return;
        }

        let resultado = "";
        dados.forEach(prod => {
            resultado += `ID: ${prod.id}\nProduto: ${prod.produto}\nFabricante: ${prod.fabricante}\nEstoque: ${prod.estoque}\nValor: R$ ${prod.valor}\n--------------------------\n`;
        });

        document.getElementById("output").innerText = resultado;
    } catch (error) {
        document.getElementById("output").innerText = "Erro ao carregar medicamentos: " + error;
    }
}

// --- BUSCAR POR ID ---
async function buscarPorId() {
    const id = parseInt(document.getElementById("id").value);

    if (isNaN(id)) {
        document.getElementById("output").innerText = "Por favor, informe um ID válido.";
        return;
    }

    try {
        const response = await fetch(`${BASE_URL}/${id}`);
        if (response.status === 404) {
            document.getElementById("output").innerText = `Medicamento com ID ${id} não encontrado.`;
            return;
        }
        if (!response.ok) {
            document.getElementById("output").innerText = "Erro ao buscar medicamento.";
            return;
        }

        const prod = await response.json();
        const resultado = `ID: ${prod.id}\nProduto: ${prod.produto}\nFabricante: ${prod.fabricante}\nEstoque: ${prod.estoque}\nValor: R$ ${prod.valor}`;
        document.getElementById("output").innerText = resultado;

    } catch (error) {
        document.getElementById("output").innerText = "Erro ao buscar medicamento: " + error;
    }
}
