import type { Metadata } from "next";
import "../privacy/privacy.css";

export const metadata: Metadata = {
  title: "Support — Microchef",
  description:
    "Help with Microchef: the app, subscriptions, coaches, and partnership inquiries. Contact Support@microchef.app.",
};

export default function SupportPage() {
  return (
    <div className="legal">
      <header className="legal-bar">
        <a className="legal-brand" href="/">
          <img src="/images/logo.webp" alt="" />
          Microchef
        </a>
        <a href="/">Back to the film</a>
      </header>

      <main className="legal-main">
        <p className="legal-kicker">Help center</p>
        <h1>Support</h1>
        <p className="legal-updated">Last updated October 16, 2026</p>

        <p>
          Microchef is an iPhone app from Featherweight Labs LLC. It reads your
          spices, equipment, and fridge, then writes recipes around the macros
          you chose — cut, maintain, or bulk. This page covers how the app works,
          subscriptions, coaches, partnerships, and how to reach us.
        </p>

        <p>
          Email{" "}
          <a className="legal-mail" href="mailto:Support@microchef.app">
            Support@microchef.app
          </a>{" "}
          for anything below. We aim to reply within two business days.
        </p>

        <h2>About the app</h2>
        <p>Microchef runs on iPhone. A typical flow:</p>
        <ul>
          <li>Set up once — photograph your spice shelf and cooking tools.</li>
          <li>Pick a goal — cut, maintain, or bulk — before you shoot ingredients.</li>
          <li>Photograph your fridge. Optionally add, remove, or suggest a cuisine.</li>
          <li>Get a recipe with estimated macros, then cook it.</li>
          <li>
            Unlock themes and fill your Microdex as you cook more meals.
          </li>
        </ul>
        <p>
          Macros shown in the app are estimates, not lab measurements, and are
          not medical or professional nutrition advice. Details are in our{" "}
          <a className="legal-mail" href="/privacy">
            Privacy Policy
          </a>
          .
        </p>

        <h2>Getting started</h2>
        <ul>
          <li>Download Microchef from the App Store and create an account.</li>
          <li>Allow camera access when asked — photos power the kitchen read.</li>
          <li>
            Complete setup (spices and tools) before your first fridge photo for
            the best results.
          </li>
          <li>
            If a photo fails to process, try better lighting, a clearer frame,
            and a stable shot, then retry.
          </li>
        </ul>

        <h2>Account &amp; troubleshooting</h2>
        <ul>
          <li>
            <strong>Sign-in issues</strong> — email Support@microchef.app from
            the address on the account, with your Apple ID email if different.
          </li>
          <li>
            <strong>Delete my account</strong> — request deletion in the app
            where available, or email Support@microchef.app and we will process
            it.
          </li>
          <li>
            <strong>Wrong ingredients or recipes</strong> — vision can miss or
            misread items. Edit ingredients before generating when you can; send
            us examples if something keeps failing.
          </li>
          <li>
            <strong>Crashes or bugs</strong> — include your iPhone model, iOS
            version, and what you were doing when it broke.
          </li>
        </ul>

        <h2>Subscriptions &amp; billing</h2>
        <p>
          If Microchef offers paid plans, they are billed through Apple as
          in-app purchases. Featherweight Labs does not charge your card
          directly for App Store subscriptions.
        </p>
        <ul>
          <li>
            <strong>Manage or cancel</strong> — on your iPhone: Settings →
            [your name] → Subscriptions → Microchef. Or visit{" "}
            <a
              className="legal-mail"
              href="https://apps.apple.com/account/subscriptions"
              target="_blank"
              rel="noreferrer"
            >
              apps.apple.com/account/subscriptions
            </a>
            .
          </li>
          <li>
            <strong>Refunds</strong> — request refunds from Apple:{" "}
            <a
              className="legal-mail"
              href="https://reportaproblem.apple.com"
              target="_blank"
              rel="noreferrer"
            >
              reportaproblem.apple.com
            </a>
            . We cannot issue App Store refunds ourselves.
          </li>
          <li>
            <strong>Restore purchases</strong> — use Restore in the app after
            reinstalling or switching devices, signed in with the same Apple ID.
          </li>
          <li>
            <strong>Billing questions</strong> — email Support@microchef.app with
            your Apple ID email and an approximate purchase date. For charge
            disputes on the receipt, Apple Support is the authority.
          </li>
        </ul>

        <h2>Coaches</h2>
        <p>
          If you join with a coach&apos;s code, that coach can see meals and
          macros tied to your profile through their account. Leave the coach
          relationship in the app to stop sharing new meals. Questions about a
          specific coach connection: Support@microchef.app.
        </p>

        <h2>Partnerships</h2>
        <p>
          For brand collabs, affiliate ideas, gym or coaching programs, press,
          or other business partnerships, email{" "}
          <a className="legal-mail" href="mailto:Support@microchef.app">
            Support@microchef.app
          </a>{" "}
          with the subject line <em>Partnership</em> and a short pitch. Tell us
          who you are, what you have in mind, and how to reach you.
        </p>

        <h2>Privacy &amp; data</h2>
        <p>
          How we handle photos, account data, and coach visibility is explained
          in the{" "}
          <a className="legal-mail" href="/privacy">
            Privacy Policy
          </a>
          . Privacy requests can go to the same support address.
        </p>

        <h2>Contact</h2>
        <p>
          <a className="legal-mail" href="mailto:Support@microchef.app">
            Support@microchef.app
          </a>
        </p>
        <p>
          App: Microchef (iOS)
          <br />
          Company: Featherweight Labs LLC
        </p>

        <p className="legal-company">
          Featherweight Labs LLC
          <span>Operator of Microchef</span>
        </p>
      </main>
    </div>
  );
}
