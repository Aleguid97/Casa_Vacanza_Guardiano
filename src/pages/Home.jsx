import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import LogoCorallo from "../components/LogoCorallo";
import BadgePosizione from "../components/BadgePosizione";
import Sezione from "../components/Sezione";
import Punti from "../components/Punti";
import Ambienti from "../components/Ambienti";
import Galleria from "../components/Galleria";
import Recensioni from "../components/Recensioni";
import BandaCta from "../components/BandaCta";
import Mappa from "../components/Mappa";
import { SITO } from "../data/sito";
import { ambienti } from "../data/casa";
import { foto } from "../data/galleria";
import { recensioni } from "../data/recensioni";
import { useLingua } from "../i18n/useLingua";

// Distanze dichiarate nella scheda della struttura (stime del portale)
const vicini = [
  { nome: { it: "Spiaggia di Caucana e Casuzze", en: "Caucana and Casuzze beach" }, distanza: { it: "1,2 km", en: "1.2 km" } },
  { nome: { it: "Spiaggia di Marina di Ragusa", en: "Marina di Ragusa beach" }, distanza: "900 m" },
  { nome: { it: "Castello di Donnafugata", en: "Donnafugata Castle" }, distanza: "14 km" },
];

const punti = [
  {
    titolo: { it: "Fronte spiaggia", en: "Beachfront" },
    testo: {
      it: "La casa si affaccia direttamente sul mare: dalla grande terrazza e dal giardino si ascoltano le onde dalla colazione alla cena.",
      en: "The house looks straight out onto the sea: from the large terrace and the garden you can hear the waves from breakfast to dinner.",
    },
  },
  {
    titolo: { it: "Cucina completa", en: "Fully equipped kitchen" },
    testo: {
      it: "Forno, piano cottura, macchina del caffè, lavatrice e tutto il necessario per vivere la casa in autonomia.",
      en: "Oven, hob, coffee machine, washing machine and everything you need to feel at home.",
    },
  },
  {
    titolo: { it: "Comoda per le famiglie", en: "Family friendly" },
    testo: {
      it: "Fino a 4 ospiti, due camere e due bagni, seggiolone, culla su richiesta e parcheggio gratuito.",
      en: "Up to 4 guests, two bedrooms and two bathrooms, a high chair, a cot on request and free parking.",
    },
  },
];

function Home() {
  const { t, p } = useLingua();

  return (
    <>
      <Hero
        etichetta="Marina di Ragusa"
        titolo={SITO.nome}
        sottotitolo={t({
          it: "Una casa vacanze fronte spiaggia, con una grande terrazza affacciata sul mare e il rumore delle onde a ogni ora del giorno.",
          en: "A beachfront holiday home with a large terrace overlooking the sea and the sound of the waves at every hour of the day.",
        })}
        immagine="/img/terrazza-sedie.webp"
      >
        <BadgePosizione />
      </Hero>

      <div className="relative z-10 -mt-12 flex justify-center">
        <LogoCorallo dimensione={160} titolo={t({ it: `Logo di ${SITO.nome}`, en: `${SITO.nome} logo` })} className="shadow-xl ring-8 ring-fondo" />
      </div>

      <Sezione
        titolo={t({ it: "Perché sceglierci", en: "Why choose us" })}
        sottotitolo={t({ it: "Tre motivi per cui gli ospiti tornano.", en: "Three reasons why guests come back." })}
      >
        <Punti punti={t(punti)} />
      </Sezione>

      <Sezione id="la-veranda" sfondo="bg-superficie">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <img
            src="/img/veranda-mare.webp"
            alt={t({ it: "La veranda con il tavolino, i fiori e il mare davanti", en: "The veranda with its table, flowers and the sea in front" })}
            loading="lazy"
            className="aspect-4/5 w-full rounded-2xl object-cover"
          />
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accento-testo">{t({ it: "La casa", en: "The house" })}</p>
            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">{t({ it: "Una veranda sul mare", en: "A veranda on the sea" })}</h2>
            <p className="mt-4 text-inchiostro/80">
              {t({
                it: "La veranda è il cuore della casa: ampia e attrezzata, si affaccia direttamente sul mare ed è il posto giusto per la colazione, una lettura o una cena a lume di candela con il rumore delle onde.",
                en: "The veranda is the heart of the house: spacious and well equipped, it looks straight out onto the sea and is the perfect spot for breakfast, a good book or a candlelit dinner to the sound of the waves.",
              })}
            </p>
            <p className="mt-3 text-inchiostro/80">
              {t({
                it: "La casa è gestita direttamente dai proprietari, che accolgono gli ospiti di persona. Su richiesta organizzano anche la navetta da e per l'aeroporto, con un servizio a pagamento.",
                en: "The house is run directly by the owners, who welcome guests in person. On request they can also arrange an airport shuttle, at extra cost.",
              })}
            </p>
          </div>
        </div>
      </Sezione>

      <Sezione
        titolo={t({ it: "La casa", en: "The house" })}
        sottotitolo={t({
          it: "Terrazza fronte mare, due camere, cucina attrezzata e due bagni.",
          en: "Beachfront terrace, two bedrooms, fully equipped kitchen and two bathrooms.",
        })}
      >
        <Ambienti ambienti={t(ambienti)} />
        <p className="mt-8 text-center">
          <Link to={p("/la-casa")} className="font-semibold text-mare-testo underline underline-offset-4 hover:text-titoli">
            {t({ it: "Scopri tutta la casa", en: "Discover the whole house" })}
          </Link>
        </p>
      </Sezione>

      <Sezione titolo={t({ it: "Uno sguardo alla casa", en: "A look at the house" })} sfondo="bg-superficie">
        <Galleria foto={t(foto)} />
      </Sezione>

      <Sezione
        titolo={t({ it: "Cosa dicono gli ospiti", en: "What our guests say" })}
        sottotitolo={t({ it: "Le valutazioni di chi ha già soggiornato qui.", en: "Ratings from guests who have already stayed here." })}
        ornamento
      >
        <Recensioni dati={t(recensioni)} />
      </Sezione>

      <Sezione
        titolo={t({ it: "Marina di Ragusa e dintorni", en: "Marina di Ragusa and surroundings" })}
        sottotitolo={t({
          it: "Un borgo marinaro con una storia lunga secoli e, a pochi chilometri, il barocco di Ragusa Ibla e Scicli, patrimonio UNESCO.",
          en: "A seaside village with centuries of history and, a few kilometres away, the UNESCO-listed Baroque towns of Ragusa Ibla and Scicli.",
        })}
        sfondo="bg-superficie"
      >
        <ul className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-3">
          {t(vicini).map((luogo) => (
            <li key={luogo.nome} className="rounded-2xl bg-sabbia p-5 text-center">
              <p className="font-titolo text-2xl font-semibold text-accento-testo">{luogo.distanza}</p>
              <p className="mt-1 text-sm font-medium text-inchiostro/80">{luogo.nome}</p>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-center text-xs text-inchiostro/70">{t({ it: "Distanze indicative dalla casa.", en: "Approximate distances from the house." })}</p>
        <p className="mt-6 text-center">
          <Link
            to={p("/territorio")}
            className="inline-block rounded-full bg-mare px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-mare-scuro"
          >
            {t({ it: "Scopri la storia e i luoghi da visitare", en: "Discover the history and places to visit" })}
          </Link>
        </p>
      </Sezione>

      <BandaCta
        titolo={t({ it: "Pronto a prenotare il tuo soggiorno?", en: "Ready to book your stay?" })}
        testo={t({
          it: "Scrivici le date e il numero di ospiti: ti rispondiamo con la disponibilità.",
          en: "Tell us your dates and the number of guests, and we'll get back to you with availability.",
        })}
      />

      <Sezione titolo={t({ it: "Dove siamo", en: "Where we are" })} ornamento>
        <Mappa />
      </Sezione>
    </>
  );
}

export default Home;
