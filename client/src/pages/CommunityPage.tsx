import { InfoPage, Card } from "../components/info/InfoPage";

const REPO = "https://github.com/codesbysaravana/codepro";

export default function CommunityPage() {
  return (
    <InfoPage eyebrow="Community / open source" title="Read it," accent="break it." lede="There is no chat server or forum yet. The code is public, and issues are the place to report a bug or suggest a change.">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
        <a href={REPO} target="_blank" rel="noreferrer"><Card n="01" title="Source">The engine, the API and this client, on GitHub.</Card></a>
        <a href={`${REPO}/issues`} target="_blank" rel="noreferrer"><Card n="02" title="Issues">Bug reports and ideas.</Card></a>
        <Card n="03" title="Chat" dark>Not available yet. Nothing to join.</Card>
      </div>
    </InfoPage>
  );
}
