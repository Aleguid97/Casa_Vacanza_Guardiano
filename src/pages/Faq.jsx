import Sezione from "../components/Sezione";
import Faq from "../components/Faq";
import { domande } from "../data/faq";

function FaqPagina() {
  return (
    <Sezione titolo="Domande frequenti" sottotitolo="Le risposte alle domande che ci fanno più spesso." ornamento>
      <Faq domande={domande} />
    </Sezione>
  );
}

export default FaqPagina;
