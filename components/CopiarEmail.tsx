"use client";

import { useState } from "react";

export default function CopiarEmail({ email, rotulos }: { email: string; rotulos: [string, string] }) {
  const [copiado, setCopiado] = useState(false);
  const copiar = async () => {
    await navigator.clipboard.writeText(email);
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  };
  return (
    <p className="endereco">
      {email}
      <button type="button" onClick={copiar} aria-live="polite">
        {rotulos[copiado ? 1 : 0]}
      </button>
    </p>
  );
}
