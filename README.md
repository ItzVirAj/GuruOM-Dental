## Search visibility and branch calls

The production origin is `https://guruomdental.vercel.app`. To switch domains, set `NEXT_PUBLIC_SITE_URL` to the new HTTPS origin in Vercel Production and redeploy.

In Google Search Console, add the production address as a URL-prefix property. Choose HTML tag verification and copy the tag's `content` value into the Vercel Production variable `GOOGLE_SITE_VERIFICATION`. Redeploy, click Verify, and submit `sitemap.xml`. Use URL Inspection on the homepage and `/contact` to check indexing. In Performance, filter queries for “dental lab” and compare clicks and impressions for Ahmednagar and Ahilyanagar.

Apply the project's database migrations for the release (`npm run db:migrate` against the intended database). In the Neon SQL editor, this query shows the past 30 days of contact activity. The event `directory_view` counts contact page views. Each branch ID counts taps on that branch's phone link. Completed calls and enquiries require separate confirmation by branch staff.

```sql
SELECT day, event, total
FROM contact_metrics
WHERE day >= (now() AT TIME ZONE 'Asia/Kolkata')::date - 29
ORDER BY day DESC, event;
```
