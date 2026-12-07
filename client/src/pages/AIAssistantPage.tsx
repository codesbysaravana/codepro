import { Link } from "react-router-dom";
import { InfoPage, Card } from "../components/info/InfoPage";

export default function AIAssistantPage() {
  return (
    <InfoPage eyebrow="AI assistant / the reviewer" title="Hints first," accent="never the answer." lede="The Review tab in the workspace reads your code and your last verdict, then helps you get unstuck. You choose how much help to unlock.">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
        <Card n="Level 1" title="Nudge">One or two sentences about what to look at or test. It does not name the algorithm.</Card>
        <Card n="Level 2" title="Approach">Says whether your approach is sound and what to think about next. No code.</Card>
        <Card n="Level 3" title="Line review" dark>Points at the line or lines that are wrong and why. It still does not hand you the fix as code.</Card>
      </div>
      <div className="mt-xl border-t border-ink/15 pt-lg grid md:grid-cols-2 gap-lg font-body-md text-body-md text-ink/70">
        <p>The model is a Google Gemini model called from the server. Your code is sent with the problem statement and your last verdict, cut to 8000 characters. The API key never reaches the browser.</p>
        <p>Limits: 10 reviews per hour per user and a daily cap across the site. Sign in to use it. <Link to="/docs#review" className="text-gold underline underline-offset-4">API details</Link></p>
      </div>
    </InfoPage>
  );
}
