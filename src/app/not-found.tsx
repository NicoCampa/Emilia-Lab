import { Button } from "@/components/Button";
export default function NotFound() {
  return (
    <div className="container not-found">
      <p className="section-label">404</p>
      <h1>Pagina non trovata.</h1>
      <p>Riparti dai servizi e dai progetti di Emilia Lab.</p>
      <Button href="/">Torna alla home</Button>
    </div>
  );
}
