import HeroFilm from "@/components/HeroFilm";
import HowItWorks from "@/components/HowItWorks";
import { Ingredients, type Placement } from "@/components/Ingredient";
import Parallax from "@/components/Parallax";
import SizzleMeter from "@/components/SizzleMeter";
import { heroFilm } from "@/lib/hero";
import { description, siteUrl, supportEmail } from "@/lib/site";
import "./home.css";

const heroBits: Placement[] = [
  { name: "basil", depth: 1, x: "52%", y: "13%", size: "5.5vw", turn: -24, mobile: { x: "6%", y: "55%", size: "11vw" } },
  { name: "egg", depth: 1, x: "93%", y: "20%", size: "5vw", turn: 16, mobile: { x: "84%", y: "52%", size: "11vw" } },
  { name: "mushroom", depth: 1, x: "47%", y: "76%", size: "6vw", turn: 18, mobile: "hidden" },
  { name: "tomato", depth: 2, x: "51%", y: "41%", size: "10vw", turn: -12, mobile: { x: "3%", y: "70%", size: "21vw" } },
  { name: "lemon", depth: 2, x: "87%", y: "50%", size: "9vw", turn: 14, mobile: { x: "77%", y: "66%", size: "19vw" } },
  { name: "avocado", depth: 3, x: "90%", y: "74%", size: "15vw", turn: 22, mobile: { x: "78%", y: "83%", size: "26vw" } },
  { name: "chili", depth: 3, x: "46%", y: "86%", size: "13vw", turn: -8, mobile: { x: "-5%", y: "87%", size: "27vw" } },
];

const meterBits: Placement[] = [
  { name: "fried", depth: 1, x: "6%", y: "62%", size: "8vw", turn: -10, mobile: "hidden" },
  { name: "tomato", depth: 2, x: "90%", y: "14%", size: "8vw", turn: 18, mobile: { x: "82%", y: "3%", size: "17vw" } },
  { name: "basil", depth: 3, x: "93%", y: "76%", size: "10vw", turn: 30, mobile: { x: "-6%", y: "30%", size: "18vw" } },
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: "MicroChef",
  operatingSystem: "iOS",
  applicationCategory: "LifestyleApplication",
  description,
  url: siteUrl,
  publisher: { "@type": "Organization", name: "Featherweight Labs LLC", email: supportEmail },
};

export default function Home() {
  return (
    <>
      <Parallax />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <header className="top">
        <a className="top__brand" href="/">
          <img src="/images/logo.webp" alt="" width={44} height={44} />
          MicroChef
        </a>
        <nav aria-label="Main">
          <a href="#how">How it works</a>
          <a href="/support">Support</a>
        </nav>
      </header>

      <main>
        <section className={`scene hero${heroFilm ? " hero--film" : ""}`}>
          {heroFilm ? (
            <HeroFilm film={heroFilm} />
          ) : (
            <div className="hero__art">
              <Ingredients items={heroBits} />
              <div className="layer layer--2 hero__chef">
                <img
                  src="/images/sizzle/hello.webp"
                  srcSet="/images/sizzle/hello-440.webp 440w, /images/sizzle/hello.webp 640w"
                  sizes="(max-width: 760px) 56vw, 30vw"
                  alt="Sizzle, a mouse in a chef’s hat, holding a whisk"
                  width={640}
                  height={845}
                  fetchPriority="high"
                />
              </div>
            </div>
          )}
          <div className="hero__copy">
            <h1>Cook what you’ve got.</h1>
            <p>
              MicroChef is an iPhone app. Photograph your ingredients, get three
              recipes with estimated calories and macros, and log what you eat.
            </p>
            <a className="button" href="#how">
              See how it works
            </a>
          </div>
        </section>

        <section className="about" id="about">
          <h2>No perfect kitchen required.</h2>
          <div className="about__body">
            <p className="about__lead">
              Just a little curiosity, a few ingredients, and your little chef.
            </p>
            <p>
              MicroChef, from Featherweight Labs, is for the nightly question of
              what to make with what is already at home. It suggests recipes that
              fit your goal, your time and your kitchen, and keeps a diary of
              what you actually ate.
            </p>
            <p>
              Sizzle, the mouse in the tall hat, comes along. The more you log
              during the day, the more Sizzle’s mood changes.
            </p>
          </div>
        </section>

        <section className="scene does" id="features">
          <h2>What it does</h2>
          <ul className="does__list">
            <li>
              <div className="layer layer--1 phone">
                <img src="/images/screens/recipe.webp" alt="A recipe for a mushroom and egg skillet with its photo, calories and macros" width={600} height={1314} loading="lazy" />
              </div>
              <h3>Recipes from your ingredients</h3>
              <p>
                Three ideas built around what you photographed, your dietary
                restrictions, your appliances and the time you have.
              </p>
            </li>
            <li>
              <div className="layer layer--2 phone">
                <img src="/images/screens/type.webp" alt="Searching for a chicken burrito bowl to add to the food diary" width={600} height={1314} loading="lazy" />
              </div>
              <h3>A food diary</h3>
              <p>
                Log a recipe, or describe, scan or type in anything else you ate.
                Calories and macros add up against your daily goal.
              </p>
            </li>
            <li>
              <div className="layer layer--1 phone">
                <img src="/images/screens/microdex.webp" alt="The MicroDex, a collection of ingredients with some unlocked" width={600} height={1314} loading="lazy" />
              </div>
              <h3>Things to unlock</h3>
              <p>
                Quests earn XP and daily logging builds a streak. New kitchen
                themes open up, and the MicroDex collects the ingredients you
                use.
              </p>
            </li>
          </ul>
          <p className="does__also">
            If you want company, you can add friends and join weekly leagues, or
            connect with a coach and share your food log with them.
          </p>
        </section>

        <section className="scene feed">
          <Ingredients items={meterBits} />
          <div className="feed__inner">
            <div className="feed__intro">
              <h2>Feed Sizzle</h2>
              <p>
                Drag the slider to log a day of food and watch Sizzle react, as in
                the app.
              </p>
            </div>
            <SizzleMeter />
          </div>
        </section>

        <section className="how" id="how">
          <div className="how__head">
            <h2>How it works</h2>
            <p>From a photo to a logged meal. These clips are from the app.</p>
          </div>
          <HowItWorks />
          <p className="how__note">
            Clips are trimmed, so waits are shorter than in real use. Recipes and
            nutrition numbers are AI-generated estimates and can be wrong. Check
            ingredients for allergies. MicroChef does not give medical advice.
          </p>
        </section>
      </main>

      <footer className="foot">
        <div className="foot__contact">
          <h2>Questions?</h2>
          <a href={`mailto:${supportEmail}`}>{supportEmail}</a>
        </div>
        <div className="foot__base">
          <span>© {new Date().getFullYear()} Featherweight Labs LLC</span>
          <nav aria-label="Legal">
            <a href="/support">Support</a>
            <a href="/privacy">Privacy</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
