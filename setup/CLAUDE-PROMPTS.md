# Prompts to paste into Claude

Use these after the setup wizard. The wizard handles the basics. These handle the parts that are better written with help.

## 1. Write my About story

Paste this into Claude, then answer its questions.

```
I run a document services business that handles FBI background check apostilles.
I need the "About" text for my website. Interview me first: ask me five short
questions, one at a time, about how I got started, how long I've been doing
this, who I usually help, what customers thank me for, and anything that makes
my business different. Wait for each answer.

Then write two short paragraphs in my own voice, in plain words, with no
sales language. Use only facts I gave you. Do not invent years, numbers,
awards or reviews. Give me the two paragraphs as plain text with one blank
line between them, so I can paste them into the "About you" box of my setup
wizard.
```

## 2. Change something on a page

Open the page's file in the `pages` folder on GitHub (for example `pages/faq.html`), copy everything in it, and paste it into Claude with this:

```
This is one page of my website. The words inside double curly braces, like
{{businessName}}, {{#if ...}} and {{/if}}, are placeholders my site fills in
automatically. Keep every one of them exactly as it is.

Here is the change I want: [SAY WHAT YOU WANT IN PLAIN ENGLISH]

Give me back the complete file with the change made, and nothing else, so I
can paste it over the old one.
```

## 3. Add a new service page

```
Here are two files from my website: pages/fbi-apostille.html and build.js.
I want to add a new page for this service: [NAME THE SERVICE AND DESCRIBE IT].

1. Write a new file for the pages folder in the same style as
   fbi-apostille.html, using the same placeholders.
2. Show me the one entry to add to the PAGES list in build.js so the page
   gets a menu link, a title, a description and a place in my sitemap.

Use only facts I give you about the service. If you need a price, a
turnaround time or a requirement, ask me instead of guessing.
```

## 4. Add a customer review

Only add reviews real customers gave you, in their words, with their permission.

```
Here is my site.config.json file. Add this review to the "reviews" list and
give me back the complete file. Do not change anything else.

Customer name as it should appear: [FIRST NAME AND LAST INITIAL]
What they said: [PASTE THEIR EXACT WORDS]
```

## 5. Check my site before I share it

```
Here is my site.config.json. Check it for anything a customer would trip
over: a missing phone or email, prices that look wrong, a link that doesn't
start with https://, typos in my business name or city. List what you find
in plain English. Do not rewrite the file unless I ask.
```
