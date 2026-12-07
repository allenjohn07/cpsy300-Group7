import Link from "next/link";

export const metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 space-y-5 p-6 text-zinc-900">
      <Link className="text-sm underline" href="/">← Dashboard</Link>
      <h1 className="text-3xl font-bold">Privacy</h1>

      <p>
        This site is run by Group 7 (Allen John, Khujesta Rizayee, Sean) as a student project at SAIT. Run as a
        business in Alberta, it would be an organization collecting personal information in the course of
        commercial activity, so Alberta&apos;s Personal Information Protection Act (PIPA) would apply. Canada&apos;s
        PIPEDA would also apply to the part of that activity that crosses provincial or international lines — for
        example, sending a review&apos;s comment text to Microsoft&apos;s Azure AI Language service for analysis.
      </p>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">What we collect</h2>
        <p>
          Sending a review needs no account or sign-in. When you submit one from the{" "}
          <Link className="underline" href="/recipes">recipe search</Link> page, we collect: the star rating (1–5),
          the comment you type (optional, up to 500 characters), and which recipe it is for (its id, name and diet).
          We record the time the review arrived. Our database has a field for a reviewer name, but this version of
          the site never fills it in, so every review is stored and shown as from &quot;anonymous&quot;. Like any
          website, the servers that handle your request (the container app and the Azure Function behind it) see
          your IP address and basic request details while the request is in flight; these appear only in short-lived
          operational logs, not in the review itself.
        </p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Why we collect it</h2>
        <p>
          The rating and comment let other visitors see what people think of a recipe. The recipe id, name and diet
          attach the review to the right recipe. The timestamp lets the dashboard show the most recent reviews first
          and lets us know when a log line can be deleted. The comment text is sent to Azure AI Language so the
          dashboard can show its mood (positive, neutral, negative or mixed) and up to five key phrases — nothing
          else is done with it. The IP address and request details in the logs exist only so we can debug problems
          and notice misuse; we do not use them to identify or track visitors.
        </p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Who sees it, and where it is stored</h2>
        <p>
          Anyone visiting the dashboard or a recipe&apos;s page can see the star rating, the recipe name and diet,
          the comment, its mood badge and its key phrases. Reviews are stored in our Cosmos DB account, in Azure&apos;s
          Canada Central region. On its way there, each review passes briefly through an Azure Service Bus queue and
          an Azure Function, both also in Canada Central and both in our course&apos;s Azure subscription — nobody
          outside the team has access to either. Each comment&apos;s text is sent once, over an encrypted connection,
          to our Azure AI Language resource (also Canada Central) to work out its mood and key phrases; Microsoft
          does not keep a copy of the text after it answers. None of this data leaves Canada. Request logs and
          errors are kept in the Application Insights resource for this project (Application Insights → Overview →
          Workspace), which only the three of us and our instructor can open.
        </p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">How long we keep it</h2>
        <p>
          Reviews stay in Cosmos DB until we tear down the project&apos;s Azure resources at the end of the CPSY 300
          course. Log lines, including any IP address they contain, follow the log workspace&apos;s own retention
          period (30 days by default) and are deleted automatically after that, or sooner if we delete the resource
          group first.
        </p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">Your choices</h2>
        <p>
          Because reviews are not tied to an account, we cannot look one up by your name. If you want a review you
          wrote changed or deleted, email Allen John at{" "}
          <a className="underline" href="mailto:allen.john@edu.sait.ca">allen.john@edu.sait.ca</a> with the recipe
          name, the star rating, and roughly when you sent it, and we will find and remove it within a few days.
        </p>
      </section>

      <section className="space-y-1">
        <h2 className="text-xl font-semibold">If something goes wrong</h2>
        <p>
          If we discovered that review data had leaked, we would take the affected Azure resource offline, work out
          what was exposed, and tell our course instructor and SAIT within 72 hours. Because reviews carry no sign-in
          or contact details, the comment and rating text would be what was at risk, not anyone&apos;s identity; if
          that changes in a future version of the site, we would also notify anyone we could identify as affected.
        </p>
      </section>
    </main>
  );
}
