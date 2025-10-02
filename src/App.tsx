import { useState } from "react";

// Gera N nomes aleatórios a partir de listas de primeiros nomes e sobrenomes
function generatePeople(count: number) {
  const firstNames = [
    "Ana", "Bruno", "Carlos", "Daniela", "Eduardo", "Fernanda",
    "Gabriel", "Helena", "Igor", "Juliana", "Karen", "Lucas",
    "Mariana", "Nicolas", "Olivia", "Paulo", "Rafaela", "Samuel",
    "Tatiane", "Vinicius", "Yasmin", "Zeca"
  ];

  const lastNames = [
    "Silva", "Souza", "Oliveira", "Santos", "Ferreira", "Costa",
    "Rodrigues", "Almeida", "Nascimento", "Lima", "Araujo", "Gomes",
    "Barbosa", "Ribeiro", "Carvalho", "Correia", "Martins", "Pereira",
    "Rocha", "Mendes"
  ];

  const people: string[] = [];
  for (let i = 0; i < count; i++) {
    const first = firstNames[Math.floor(Math.random() * firstNames.length)];
    const last = lastNames[Math.floor(Math.random() * lastNames.length)];
    people.push(`${i + 1} - ${first} ${last}`);
  }
  return people;
}

export default function App() {
  const [search, setSearch] = useState("");

  // Gera 300 pessoas
  const items = generatePeople(300);

  const filteredItems = items.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-gradient-to-r from-gray-100 to-gray-200 text-gray-900 p-6 overflow-y-auto">
      <h1 className="text-3xl font-bold mb-6">🔎 Filtro de Lista (300 pessoas)</h1>

      {/* Input controlado */}
      <input
        type="text"
        placeholder="Digite o nome para buscar..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-96 p-3 rounded-lg border border-gray-400 focus:ring-2 focus:ring-blue-500 outline-none text-black"
      />

      {/* Lista filtrada */}
      <ul className="mt-6 w-96 space-y-2 max-h-[500px] overflow-y-auto">
        {filteredItems.length > 0 ? (
          filteredItems.map((item, index) => (
            <li
              key={index}
              className="p-2 bg-white rounded-lg shadow hover:bg-blue-100 transition cursor-pointer"
            >
              {item}
            </li>
          ))
        ) : (
          <li className="p-3 text-gray-500">Nenhum nome encontrado.</li>
        )}
      </ul>
    </div>
  );
}
