import { useState, useEffect } from 'react';

const HEADERS = {
  'X-Parse-Application-Id': import.meta.env.VITE_APP_ID,
  'X-Parse-REST-API-Key': import.meta.env.VITE_REST_KEY,
  'Content-Type': 'application/json'
};
const URL = 'https://parseapi.back4app.com/parse/classes/Tarefa';

function App() {
  const [tarefas, setTarefas] = useState([]);
  const [titulo, setTitulo] = useState('');

  
  useEffect(() => {
    fetch(URL, { headers: HEADERS })
      .then(r => r.json())
      .then(dados => setTarefas(dados.results || []));
  }, []);

  
  function adicionar() {
    const texto = titulo.trim();
    if (!texto) return;

    fetch(URL, {
      method: 'POST',
      headers: HEADERS,
      body: JSON.stringify({ titulo: texto })
    })
      .then(r => r.json())
      .then(dados => {
        setTarefas([...tarefas, { objectId: dados.objectId, titulo: texto }]);
        setTitulo('');
      });
  }

  
  function excluir(objectId) {
    fetch(`${URL}/${objectId}`, { method: 'DELETE', headers: HEADERS })
      .then(() => {
        setTarefas(tarefas.filter(t => t.objectId !== objectId));
      });
  }

  return (
    <div style={{ maxWidth: 500, margin: '40px auto', padding: 16 }}>
      <h1>Minha lista de tarefas</h1>

      <input
        value={titulo}
        onChange={e => setTitulo(e.target.value)}
        onKeyDown={e => e.key === 'Enter' && adicionar()}
        placeholder="Nova tarefa"
      />
      <button onClick={adicionar}>Adicionar</button>

      <ul>
        {tarefas.map(tarefa => (
          <li key={tarefa.objectId}>
            {tarefa.titulo}{' '}
            <button onClick={() => excluir(tarefa.objectId)}>Excluir</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
