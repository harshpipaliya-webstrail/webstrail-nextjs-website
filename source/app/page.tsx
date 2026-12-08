import { bySlug } from '@/lib/content';
import { metaFrom, PageView } from './_render';
const home = bySlug([])!;
export const metadata = metaFrom(home);
export default function Home() {
  return (
    <>
      <PageView p={home} />
      <script
        dangerouslySetInnerHTML={{
          __html: `
document.addEventListener('click', function (e) {
  var a = e.target.closest('a');
  if (a) {
    var h = a.getAttribute('href') || '';
    if (h.indexOf('mailto:sales@webstrail.com') === 0) gtag('event', 'email_click', { page_path: location.pathname });
    if (h.indexOf('tel:') === 0) gtag('event', 'phone_click', { page_path: location.pathname });
  }
  if (e.target.closest('#calendar-button')) gtag('event', 'book_call', { page_path: location.pathname });
});
`,
        }}
      />
    </>
  );
}
