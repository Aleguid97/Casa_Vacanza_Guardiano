import Sezione from "../components/Sezione";
import Cronologia from "../components/Cronologia";
import CardLuogo from "../components/CardLuogo";
import BandaCta from "../components/BandaCta";
import * as dati from "../data/territorio";
import { useLingua } from "../i18n/useLingua";

function Territorio() {
  const { t } = useLingua();
  const { storia, inMarina, barocco, dintorni, dallaCasa, aPiedi } = t({ ...dati });

  return (
    <>
      <Sezione
        titolo={t({ it: "Marina di Ragusa e dintorni", en: "Marina di Ragusa and surroundings" })}
        sottotitolo={t({
          it: "Un borgo di mare con una lunga storia e, a pochi chilometri, le città barocche di Ragusa Ibla e Scicli, patrimonio UNESCO.",
          en: "A seaside village with a long history and, a few kilometres away, the UNESCO-listed Baroque towns of Ragusa Ibla and Scicli.",
        })}
      />

      <Sezione
        titolo={t({ it: "Dalla casa", en: "From the house" })}
        sottotitolo={t({ it: "Distanze approssimative, dalla casa fronte spiaggia.", en: "Approximate distances from the beachfront house." })}
        sfondo="bg-superficie"
      >
        <ul className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {dallaCasa.map((voce) => (
            <li key={voce.nome} className="rounded-2xl bg-sabbia p-5 text-center">
              <p className="font-titolo text-2xl font-semibold text-accento-testo">{voce.distanza}</p>
              <p className="mt-1 text-sm font-medium text-inchiostro/80">{voce.nome}</p>
            </li>
          ))}
        </ul>
      </Sezione>

      <Sezione
        titolo={t({ it: "A due passi da casa", en: "Just steps from the house" })}
        sottotitolo={t({ it: "Per mangiare e muoversi senza prendere l'auto.", en: "For eating out and getting around without the car." })}
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {aPiedi.map((luogo) => (
            <CardLuogo key={luogo.nome} {...luogo} />
          ))}
        </div>
      </Sezione>

      <Sezione titolo={t({ it: "Una breve storia del borgo", en: "A short history of the village" })} sfondo="bg-superficie" ornamento>
        <Cronologia eventi={storia} />
      </Sezione>

      <Sezione
        titolo={t({ it: "A Marina di Ragusa", en: "In Marina di Ragusa" })}
        sottotitolo={t({ it: "Da vedere e da vivere senza allontanarsi dal borgo.", en: "Things to see and do without leaving the village." })}
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {inMarina.map((luogo) => (
            <CardLuogo key={luogo.nome} {...luogo} />
          ))}
        </div>
      </Sezione>

      <Sezione
        id="barocco"
        titolo={t({ it: "Il barocco di Ragusa e Scicli", en: "The Baroque of Ragusa and Scicli" })}
        sottotitolo={t({
          it: "Dopo il terremoto del 1693 le città della zona furono ricostruite in stile barocco. Ragusa, Scicli e Modica sono tra le otto città tardo barocche del Val di Noto, patrimonio mondiale UNESCO.",
          en: "After the 1693 earthquake the towns of the area were rebuilt in Baroque style. Ragusa, Scicli and Modica are among the eight Late Baroque Towns of the Val di Noto, a UNESCO World Heritage Site.",
        })}
        sfondo="bg-superficie"
        ornamento
      >
        <div className="grid gap-6 md:grid-cols-3">
          {barocco.map((luogo) => (
            <CardLuogo key={luogo.nome} {...luogo} />
          ))}
        </div>
      </Sezione>

      <Sezione
        titolo={t({ it: "Nei dintorni", en: "Nearby" })}
        sottotitolo={t({
          it: "Distanze indicative: per Punta Secca e il castello sono quelle dalla casa, per gli altri luoghi dal centro di Marina di Ragusa.",
          en: "Approximate distances: for Punta Secca and the castle they are from the house, for the other places from the centre of Marina di Ragusa.",
        })}
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {dintorni.map((luogo) => (
            <CardLuogo key={luogo.nome} {...luogo} />
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-inchiostro/70">
          {t({
            it: "Per orari e biglietti di musei e monumenti conviene controllare i siti ufficiali, perché cambiano nel corso dell'anno.",
            en: "For opening hours and tickets of museums and monuments, it's best to check the official websites, as they change during the year.",
          })}
        </p>
      </Sezione>

      <BandaCta
        titolo={t({ it: "Ti abbiamo convinto?", en: "Have we convinced you?" })}
        testo={t({
          it: "Scrivici le date del tuo soggiorno e ti confermiamo la disponibilità.",
          en: "Send us the dates of your stay and we'll confirm availability.",
        })}
      />
    </>
  );
}

export default Territorio;
