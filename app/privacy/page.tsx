import Link from "next/link";

export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 space-y-5 p-6 text-zinc-900">
      <Link className="text-sm underline" href="/">← Dashboard</Link>
      <h1 className="text-3xl font-bold">Privacy</h1>

      <p>
        This site is run by Group 7 (Allen John, Khujesta Rizayee and Sean Quinn) as a student project at SAIT. Run
        as a business in Alberta, it would be an organization collecting personal information, so Alberta&apos;s
        Personal Information Protection Act (PIPA) would apply. Canada&apos;s PIPEDA would also apply to personal
        information that crosses provincial or national borders, as ours does when it is stored in the United States.
      </p>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">What we collect</h2>
        <p>
          You can browse the dashboard and search recipes without signing in. To send a review from the{" "}
          <Link className="underline" href="/recipes">recipe search</Link> page, you must sign in with GitHub. We then
          keep your GitHub name, your star rating (1–5), your comment (optional, up to 500 characters), the recipe
          (its id, name and diet) and the time you sent the review. If you write a comment, we also keep its mood,
          mood scores and key phrases. We never see your GitHub password.
        </p>
        <p>
          Our logs record each stored review&apos;s message id, recipe id, rating, your GitHub name, the mood, the
          number of key phrases and how many delivery attempts it took. The comment itself is not written to that log
          line.
        </p>
        <p>
          Signing in puts a sign-in cookie (AppServiceAuthSession) in your browser. It keeps you signed in and is set
          by the sign-in feature of Azure Container Apps. We do not use it for advertising or tracking.
        </p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Why we collect it</h2>
        <p>
          Your GitHub name shows who wrote a review and limits reviews to signed-in visitors. The rating and comment
          tell other visitors what you thought. The recipe details attach the review to the right recipe, and the time
          lets us show the newest reviews first. The mood and key phrases summarize the comment. The logs let us find
          and fix problems and trace misuse. The cookie lets the site know you are signed in.
        </p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Who sees it, and where it is stored</h2>
        <p>
          Anyone who visits the dashboard can see your GitHub name next to your review, with the rating, recipe,
          comment, mood and key phrases.
        </p>
        <p>
          Sign-in is handled by GitHub, a company in the United States, under GitHub&apos;s own privacy statement.
          Our website runs in Azure&apos;s Canada Central region. Each review passes through our Service Bus queue and
          Azure Function to our Cosmos DB database, all in Azure&apos;s West US 2 region, so your review and GitHub
          name are stored in the United States. The function&apos;s logs are also kept in West US 2, in the Log
          Analytics workspace linked to its Application Insights resource.
        </p>
        <p>
          Comment text is sent over an encrypted connection to Microsoft&apos;s Azure AI Language service in Canada
          Central to work out its mood and key phrases. Microsoft may keep that text for up to 48 hours to
          troubleshoot the service.
        </p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">How long we keep it</h2>
        <p>
          Reviews, including your GitHub name, stay in Cosmos DB until you ask us to delete them or we remove the
          project&apos;s Azure resources at the end of the CPSY 300 course. Log lines are deleted automatically after
          30 days.
        </p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Your choices</h2>
        <p>
          You do not have to sign in or send a review. You can sign out from the review page. To see, correct or delete
          your reviews, or to ask any privacy question, contact Allen John at{" "}
          <a className="underline" href="mailto:allen.john@edu.sait.ca">allen.john@edu.sait.ca</a> and give your
          GitHub name. Log lines cannot be edited one at a time; they expire after 30 days.
        </p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">If something goes wrong</h2>
        <p>
          If review data leaked, we would first stop the leak by taking the affected service offline and replacing any
          exposed keys or access. We would then work out what was exposed and whose it was, tell our instructor and
          SAIT within 72 hours, and tell the affected people through their GitHub accounts what happened and what they
          can do. Run as a business, if the leak posed a real risk of significant harm, we would also report it without
          unreasonable delay to the Information and Privacy Commissioner of Alberta and, where PIPEDA applies, to the
          Privacy Commissioner of Canada.
        </p>
      </section>
    </main>
  );
}
