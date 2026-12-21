export const metadata = {
  title: "Terms of Service – Hermes | Amos Weislib",
  description: "Terms of service for Hermes, Amos Weislib's private personal assistant.",
};

const H2 = ({ children }) => (
  <h2 className="text-2xl font-semibold text-white mt-10 mb-3">{children}</h2>
);

export default function Terms() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-300">
      <div className="max-w-3xl mx-auto px-6 py-20 leading-relaxed">
        <a href="/" className="text-sm text-blue-400 hover:text-blue-300">← amosweislib.com</a>
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500 mt-6 mb-2">
          Terms of Service – Hermes
        </h1>
        <p className="text-sm text-gray-400">Effective 21 December 2026</p>

        <H2>Who may use it</H2>
        <p>
          Hermes is a private personal assistant run by Amos Weislib for himself and his household. Only people
          he has set it up for may use it. It is not offered to the public, and there is no way to sign up.
        </p>

        <H2>Your Google account</H2>
        <p>
          Connecting a Google account is optional and done by the account owner. Hermes acts on that account only
          as the owner asks, as described in the{" "}
          <a href="/privacy" className="text-blue-400 hover:text-blue-300 underline">Privacy Policy</a>. Access
          can be withdrawn at any time at{" "}
          <a href="https://myaccount.google.com/permissions" className="text-blue-400 hover:text-blue-300 underline">
            myaccount.google.com/permissions
          </a>
          .
        </p>

        <H2>No warranty</H2>
        <p>
          Hermes is a personal tool provided as is, without any warranty. Answers come from an AI and can be
          wrong, so check anything important before relying on it. It may change or stop at any time.
        </p>

        <H2>Changes</H2>
        <p>These terms may be updated; the date above shows the current version.</p>

        <H2>Contact</H2>
        <p>
          Amos Weislib,{" "}
          <a href="mailto:hello@amosweislib.com" className="text-blue-400 hover:text-blue-300 underline">
            hello@amosweislib.com
          </a>
        </p>
      </div>
    </main>
  );
}
