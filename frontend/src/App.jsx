import { useEffect, useState } from "react";

function App() {
  const [facts, setFacts] = useState([]);

  useEffect(() => {
    fetch("http://16.170.40.6:8000/api/facts/")
      .then(res => res.json())
      .then(data => setFacts(data));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Fun Facts</h2>
      <ul>
        {facts.map(fact => (
          <li key={fact.id}>{fact.fact}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
