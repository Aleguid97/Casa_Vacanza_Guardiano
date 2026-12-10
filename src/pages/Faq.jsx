import Sezione from "../components/Sezione";
import Faq from "../components/Faq";
import { domande } from "../data/faq";
import { useLingua } from "../i18n/useLingua";

function FaqPagina() {
  const { t } = useLingua();

  return (
    <Sezione
      titolo={t({ it: "Domande frequenti", en: "Frequently asked questions" })}
      sottotitolo={t({ it: "Le risposte alle domande che ci fanno più spesso.", en: "Answers to the questions we are asked most often." })}
      ornamento
    >
      <Faq domande={t(domande)} />
    </Sezione>
  );
}

export default FaqPagina;
