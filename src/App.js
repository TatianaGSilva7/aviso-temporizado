import React, { useState, useEffect } from "react";

function AvisoTemporizado() {
  const [visivel, setVisivel] = useState(true);

  useEffect(() => {
    // Cria o temporizador para esconder a mensagem após 3 segundos
    const timer = setTimeout(() => {
      setVisivel(false);
    }, 3000);

    // Função de limpeza: evita vazamento de memória
    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      {visivel && <h2>Bem-vindo!</h2>}
    </div>
  );
}

export default AvisoTemporizado;