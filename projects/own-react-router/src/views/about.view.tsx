import { Link } from "../lib/components/link";
import type { RouteParams } from "../lib/components/router";

type Lang = "en" | "es"

const i18n = {
  es: {
    title: 'Pagina Acerca de',
    button: 'Ir a la home',
    description: 'Esta es la pagina acerca de de nuestro RR clone'
  },
  en: {
    title: 'About page',
    button: 'Go to home page',
    description: 'This is the about page of our RR clone'
  }
}

const useI18n = (lang: Lang) => {
  return i18n[lang] || i18n.en
}

export default function AboutPage({ routeParams }: RouteParams & { lang: Lang }) {
  const routeValues =
    typeof routeParams === "object" && routeParams && !Array.isArray(routeParams)
      ? (routeParams as Record<string, string | string[] | undefined>)
      : {};
  const langValue = routeValues.lang;
  const lang = Array.isArray(langValue) ? langValue[0] : (langValue ?? "es");
  const i18n = useI18n((lang as Lang) || "es")
  return (
    <div>
      <h1>{i18n.title}</h1>
      <img src="https://i.pinimg.com/736x/f2/ed/a3/f2eda34510c26b92a26a6880c5d60355.jpg" width="300" height="auto" alt="about image" />
      <p>{i18n.description}</p>
      <Link to="/">{i18n.button}</Link>
    </div>
  );
}