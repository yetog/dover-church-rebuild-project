import { CalendarDays, BookOpen, Sparkles } from 'lucide-react';

const meditation = [
  'Watch with me, angels, watch with me today.',
  'Let all God’s holy Thoughts surround me,',
  'and be still with me while Heaven’s Son is born.',
  'Let earthly sounds be quiet,',
  'and the sights to which I am accustomed disappear.',
  'Let Christ be welcomed where He is at home.',
  'And let Him hear the sounds He understands,',
  'and see but sights that show His Father’s Love.',
  'Let Him no longer be a stranger here,',
  'for He is born again in me today.',
];

const prayer = [
  'Your Son is welcome, Father.',
  'He has come to save me from the evil self I made.',
  'He is the Self that You have given me.',
  'He is but what I really am in truth.',
  'He is the Son You love above all things.',
  'He is my Self as You created me.',
  'It is not Christ that can be crucified.',
  'Safe in Your Arms let me receive Your Son.',
];

const NewsletterIssuePreview = () => (
  <section aria-labelledby="newsletter-issue-title" className="section-padding bg-church-50/50">
    <div className="container mx-auto max-w-4xl">
      <div className="mb-6 rounded-lg border border-church-200 bg-white px-5 py-4 text-sm text-church-700">
        <span className="font-bold text-church-800">Sample issue · Layout preview</span>
        <p className="mt-1">From the December 23, 2026 email. This is a past issue shown for review, not this week’s announcements.</p>
      </div>

      <article className="overflow-hidden rounded-2xl border border-church-200 bg-white shadow-sm">
        <header className="bg-church-800 px-6 py-10 text-center text-white sm:px-12">
          <p className="mb-3 text-sm uppercase tracking-widest">People’s Church of Dover · Church Newsletter</p>
          <h2 id="newsletter-issue-title" className="text-3xl font-bold sm:text-4xl">Christmas Eve</h2>
          <p className="mt-4 text-sm">December 23, 2026</p>
        </header>

        <div className="px-6 py-8 sm:px-12 sm:py-12">
          <section aria-labelledby="story-song-title" className="rounded-xl bg-church-50 px-6 py-8 text-center">
            <Sparkles className="mx-auto mb-3 h-7 w-7 text-church-600" aria-hidden="true" />
            <h3 id="story-song-title" className="text-2xl font-bold text-church-800">A Service of Story and Song</h3>
            <p className="mt-3 text-lg text-church-700">Thursday night at 7.</p>
          </section>

          <section aria-labelledby="services-week-title" className="py-10 text-church-700">
            <div className="mb-5 flex items-start gap-3">
              <CalendarDays className="mt-1 h-6 w-6 shrink-0 text-church-600" aria-hidden="true" />
              <div>
                <h3 id="services-week-title" className="text-2xl font-bold text-church-800">Services This Week</h3>
                <p className="mt-1 font-semibold">Sunday 27 December 2026</p>
              </div>
            </div>
            <div className="space-y-4 leading-relaxed">
              <p>Sunday, December 27th, may be the third day of Christmas, but it is the first Sunday in Christmas, so some hardy souls – those of People’s Church of Dover - will gather for worship, as we do every Sunday. But this Sunday we will be in the Fellowship Hall rather than in the Sanctuary.</p>
              <p>Paul and Kathy may out of town, but we will still sing those wonderful carols that warm our hearts. The liturgy is simple and being worked out by Serena and Jim. Ed will lead us in song a cappella style.</p>
              <p>If you have some left over Christmas goodies (pie, cake, or whatever) and want to bring it to share, please do to add to the festivities. Bring whatever you wish to share, a strong voice, and a Christmas spirit. See you soon.</p>
            </div>
          </section>

          <section aria-labelledby="food-soul-title" className="border-t border-church-200 pt-10 text-church-700">
            <div className="mb-6 flex items-center gap-3">
              <BookOpen className="h-6 w-6 shrink-0 text-church-600" aria-hidden="true" />
              <h3 id="food-soul-title" className="text-2xl font-bold text-church-800">Food for Your Soul</h3>
            </div>
            <h4 className="mb-4 text-xl font-bold text-church-800">Meditation and Prayer for Christmas</h4>
            <p className="leading-relaxed">At the Christmas Eve service, Reverend Hodge will propose to us an expansive way to understand the holy event of the birth of Jesus. Below is a meditation and prayer to help you start to think about what Christmas REALLY means. (Hint -- it’s not just the celebration of an historic event, but a mystical event that happens even now, even here.)</p>
            <p className="my-6 leading-relaxed">Here is a meditation and prayer about the birth of Christ. Read it slowly, then spend 15 or 20 minutes in quiet reflection of its meaning.</p>
            <div className="rounded-xl bg-church-50 px-4 py-8 text-center leading-loose sm:px-8">
              <p>{meditation.map((line) => <span key={line} className="block">{line}</span>)}</p>
              <p className="mt-8 italic">{prayer.map((line) => <span key={line} className="block">{line}</span>)}</p>
            </div>
          </section>
        </div>
        <footer className="border-t border-church-200 px-6 py-5 text-center text-sm text-church-600">
          People’s Church of Dover · 46 South Bradford Street · Dover, Delaware
        </footer>
      </article>
      <p className="mt-4 text-center text-sm text-church-600">Text-only preview. Original email images are not included in this sample.</p>
    </div>
  </section>
);

export default NewsletterIssuePreview;