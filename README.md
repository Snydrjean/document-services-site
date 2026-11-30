# FBI Apostille and Translation Website

A complete website for a document services business that sells FBI background check apostilles and translations. You answer a few questions, and it builds eleven pages with your business written into every one.

## Get your own copy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FSnydrjean%2Fdocument-services-site&project-name=my-document-services&repository-name=my-document-services)

The button copies this site into your own free GitHub and Vercel accounts and puts it online. After that it is yours.

## Make it yours

1. Fill in the setup wizard and tap **Copy My Settings**.
2. In your copy on GitHub, open `site.config.json`, tap the pencil, replace everything with what you copied, and tap **Commit changes**.
3. Wait about a minute. Your live site rebuilds itself with your details on every page.

Change your answers any time by doing the same three steps again.

## What you get

| Page | Address |
|---|---|
| Home | `/` |
| FBI Apostille | `/fbi-apostille/` |
| Translation | `/translation/` |
| Pricing | `/pricing/` |
| How It Works | `/how-it-works/` |
| Countries | `/countries/` |
| FAQ | `/faq/` |
| About | `/about/` |
| Contact | `/contact/` |
| Privacy | `/privacy/` |
| Terms | `/terms/` |

Built in for Google and AI search:

- Your business name, city, prices and phone are written into the pages themselves, so search engines and AI assistants can read them.
- Every page has its own title and description.
- `sitemap.xml` and `robots.txt` are made for you.
- `llms.txt` gives AI assistants a plain summary of your business.
- Structured data tells Google you are a local business, what you sell and what your common questions are.

## Add your site to Google Search Console

1. Go to Google Search Console and add your website address as a "URL prefix" property.
2. Choose the **HTML tag** method and copy the tag it gives you.
3. Paste it into the wizard's "Google Search Console code" box, copy your settings again and save them to `site.config.json`.
4. After your site rebuilds, tap **Verify** in Search Console.
5. Open **Sitemaps** and submit `sitemap.xml`.

## Where orders go

- **With an order page link:** every "Start My Order" button opens it. Customers order, send their report and choose shipping there.
- **With your own link:** paste any other link into the same box (your own form, a booking page, a payment link).
- **With no link:** the buttons send people to your Contact page.

## Make it look like your brand

All of this is in the setup wizard unless it says otherwise.

| What | How |
|---|---|
| Look | Pick one of five ready-made looks: Evergreen, Harbor, Heritage, Plum or Coast. Each sets your colors and lettering together |
| Lettering | Keep the look's lettering or choose Modern, Classic, Friendly or Elegant |
| Your own colors | Tick "Use my own brand colors" and pick a button color and a dark background color |
| Headline | Write your own headline and the line under it, or keep ours |
| Logo | Upload `logo.png` (or `.svg`) into the `assets` folder. Use a light or white version, since it sits on the dark background |
| Your photo | Upload `photo.jpg` into the `assets` folder. It appears on your Home and About pages |
| Share image | The wizard makes one for you. Save it and upload it into `assets` as `share.png`. It shows when your link is texted or posted |
| Browser tab icon | Made for you from your initials and button color |

To upload an image on GitHub: open the `assets` folder, tap **Add file**, then **Upload files**, choose the file and tap **Commit changes**. The file name has to match exactly.

## Change the words on a page

Each page is a file in the `pages` folder. Open one, tap the pencil, change the words and commit. The words in double curly braces, like `{{businessName}}`, are filled in from your settings, so leave those as they are.

For bigger changes, use the prompts in `setup/CLAUDE-PROMPTS.md`.

## Before you share your site

- Read your **Terms** and **Privacy** pages. They are a starting point written in plain language. Make sure they match how you really work, especially the refund paragraph, and have a professional review them if you can.
- Only add reviews that real customers gave you.
- Keep the prices in your settings the same as the prices on your order page.

## Files

| File or folder | What it is |
|---|---|
| `site.config.json` | Your settings. The only file most people ever edit |
| `pages/` | The words on each page |
| `assets/` | The design (`styles.css`) and the price calculator (`site.js`) |
| `build.js` | Puts it all together each time you save. No need to edit |
| `setup/` | The setup wizard and the Claude prompts |
