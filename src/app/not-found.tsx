import { Button } from "@/components/Button";
export default function NotFound() {
  return (
    <div className="container not-found">
      <p className="section-label">404</p>
      <h1>
        Questa pagina
        <br />è ancora da scoprire.
      </h1>
      <p>Il tuo prossimo esperimento ti aspetta nei percorsi gratuiti.</p>
      <Button href="/learn">Esplora i percorsi</Button>
    </div>
  );
}
