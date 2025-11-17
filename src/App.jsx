import { useState } from "react";

function App() {
  const [altura, setAltura] = useState("");
  const [peso, setPeso] = useState("");
  const [resultado, setResultado] = useState(null);

  const calcularIMC = (e) => {
    e.preventDefault();

    if (!altura || !peso) return;

    const alturaMetros = altura / 100;
    const imc = (peso / (alturaMetros * alturaMetros)).toFixed(2);

    let classificacao = "";

    if (imc < 18.5) classificacao = "Abaixo do peso";
    else if (imc < 24.9) classificacao = "Peso normal";
    else if (imc < 29.9) classificacao = "Sobrepeso";
    else if (imc < 34.9) classificacao = "Obesidade grau I";
    else if (imc < 39.9) classificacao = "Obesidade grau II";
    else classificacao = "Obesidade grau III";

    setResultado({ imc, classificacao });
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Calculadora de IMC</h1>

      <form onSubmit={calcularIMC}>
        <div>
          <label>Altura (cm): </label>
          <input
            type="number"
            value={altura}
            onChange={(e) => setAltura(e.target.value)}
          />
        </div>

        <div style={{ marginTop: 10 }}>
          <label>Peso (kg): </label>
          <input
            type="number"
            value={peso}
            onChange={(e) => setPeso(e.target.value)}
          />
        </div>

        <button type="submit" style={{ marginTop: 15 }}>
          Calcular
        </button>
      </form>

      {resultado && (
        <div style={{ marginTop: 20 }}>
          <h2>Resultado:</h2>
          <p><strong>IMC:</strong> {resultado.imc}</p>
          <p><strong>Classificação:</strong> {resultado.classificacao}</p>
        </div>
      )}
    </div>
  );
}

export default App;
