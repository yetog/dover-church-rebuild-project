import issueHtml from '@/assets/newsletter/soul-food-2026-12-30.html?raw';

const SoulFoodIssue = () => (
  <section aria-labelledby="soul-food-title" className="section-padding bg-church-50/50">
    <div className="container mx-auto max-w-4xl">
      <header className="mb-6 text-center">
        <h2 id="soul-food-title" className="text-3xl font-bold text-church-800">Soul Food</h2>
        <p className="mt-2 text-church-700">December 30, 2026 · January services and announcements</p>
        <p className="mt-3 text-sm text-church-600">Original email layout and wording. Personal forwarding details have been removed.</p>
      </header>
      <p className="mx-auto mb-5 max-w-[600px] rounded-lg border border-church-200 bg-white p-4 text-sm text-church-700">
        The original images are temporarily unavailable from ChurchTrac. The full newsletter text is included below.
      </p>
      {/* Static, reviewed email content; scripts, private links, and remote images removed before import. */}
      <article aria-label="Soul Food newsletter" className="mx-auto max-w-[600px] overflow-hidden rounded-xl shadow-sm [&_table]:max-w-full [&_td]:break-words [&_td]:[overflow-wrap:anywhere]" dangerouslySetInnerHTML={{ __html: issueHtml }} />
    </div>
  </section>
);

export default SoulFoodIssue;