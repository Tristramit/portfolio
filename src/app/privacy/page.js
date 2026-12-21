export const metadata = {
  title: "Privacy Policy – Hermes | Amos Weislib",
  description: "Privacy policy for Hermes, Amos Weislib's private personal assistant.",
};

const H2 = ({ children }) => (
  <h2 className="text-2xl font-semibold text-white mt-10 mb-3">{children}</h2>
);

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-300">
      <div className="max-w-3xl mx-auto px-6 py-20 leading-relaxed">
        <a href="/" className="text-sm text-blue-400 hover:text-blue-300">← amosweislib.com</a>
        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500 mt-6 mb-2">
          Privacy Policy – Hermes
        </h1>
        <p className="text-sm text-gray-400">Effective 21 December 2026</p>

        <H2>What Hermes is</H2>
        <p>
          Hermes is a private personal assistant that Amos Weislib runs for himself and his household on a
          server he controls. It is not a public service: it cannot be signed up for, and it is used only by
          the people Amos has set it up for.
        </p>

        <H2>What it can access</H2>
        <p>When an account owner signs in with Google and grants access, Hermes can use:</p>
        <ul className="list-disc pl-6 mt-3 space-y-1">
          <li>Gmail: read, organize and label messages, manage settings, and send messages</li>
          <li>Google Calendar: read and manage events</li>
          <li>Google Drive: read and manage files</li>
          <li>Google Tasks: read and manage tasks</li>
          <li>The account&apos;s basic profile (email address)</li>
        </ul>

        <H2>How the data is used</H2>
        <p>
          Data is used only to carry out what the account owner asks Hermes to do, such as summarizing mail,
          drafting replies, keeping the calendar up to date or finding a file. Hermes does not send messages or
          make commitments on the owner&apos;s behalf without the owner&apos;s approval. Data is never sold,
          never used for advertising, and never used to build profiles for anyone else.
        </p>

        <H2>Where it goes</H2>
        <p>
          Sign-in tokens and working data are kept on the owner&apos;s own server. To answer a request, the
          relevant content is sent to the AI service Hermes uses (currently Anthropic), which processes it to
          produce the answer. It is not shared with anyone else, except where the law requires it.
        </p>

        <H2>Google API Services User Data Policy</H2>
        <p>
          Hermes&apos;s use and transfer of information received from Google APIs adheres to the{" "}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            className="text-blue-400 hover:text-blue-300 underline"
          >
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements.
        </p>

        <H2>Keeping and deleting data</H2>
        <p>
          Data is kept only as long as it is needed for the owner&apos;s requests. Access can be withdrawn at
          any time at{" "}
          <a href="https://myaccount.google.com/permissions" className="text-blue-400 hover:text-blue-300 underline">
            myaccount.google.com/permissions
          </a>
          ; after that Hermes can no longer reach the account. To have stored data deleted, write to the
          address below.
        </p>

        <H2>Contact</H2>
        <p>
          Amos Weislib,{" "}
          <a href="mailto:hello@amosweislib.com" className="text-blue-400 hover:text-blue-300 underline">
            hello@amosweislib.com
          </a>
        </p>

        <p className="mt-12 text-sm text-gray-500">
          See also the <a href="/terms" className="underline hover:text-gray-300">Terms of Service</a>.
        </p>
      </div>
    </main>
  );
}
