# Vagmi Fashions: Website Content

All the written content on the Vagmi Fashions website, in one place, in the order a visitor meets it. Use it to proofread the copy, send it to a copywriter, or check facts with the owner.

**How to read this file**

- Text in a quote block is shown on the website exactly as written.
- *Behind the scenes* lines (alt text, page titles, search-engine descriptions) are not shown on the page itself but are read by screen readers, Google and WhatsApp/Facebook link previews.
- To change any wording, edit the file shown under **Where it lives** and rebuild. This file is a copy for reading; editing it does not change the website.
- Items marked **TO CONFIRM** need the owner’s answer before launch.

**Status of the site:** Phase 1, front end only. There is no cart, wishlist, login, payment or database. Every enquiry goes to WhatsApp. The 12 products are *sample listings* with stock photography shown for style reference; they have no prices and their pages are hidden from search engines until real designs and photos are added.

---

## 1. Brand and contact details

Where it lives: `src/data/site.ts`

| Item | Value |
| --- | --- |
| Brand name | Vagmi Fashions |
| Tagline | Imitation Jewellery |
| Website address | https://vagmifashions.in |
| Phone and WhatsApp (shown) | +91 98985 20977 |
| Phone link | +919898520977 |
| WhatsApp number (digits) | 919898520977 |
| Email | hello@vagmifashions.in &nbsp;**TO CONFIRM** that this inbox is monitored |
| Instagram | @vagmifashions (https://instagram.com/vagmifashions) &nbsp;**TO CONFIRM** that this is the brand’s own account |
| Language / region | English (India) |

**Site description** (used on the home page and in link previews):

> Imitation jewellery chosen piece by piece: necklaces, jhumkas, earrings, bangles and bridal sets. Photos and videos on request, delivery across India.

The phone number is stored once; the contact page, footer, WhatsApp buttons, floating button and search-engine data all read it from there.

---

## 2. Navigation

Where it lives: `src/data/navigation.ts`

### Main menu (header on desktop, slide-out menu on mobile)

1. Home
2. About Us
3. Shop
4. Collections, with a drop-down of the four collections: Necklaces, Earrings, Bangles, Bridal Sets. The desktop panel also has a "View all collections" link; the mobile drop-down has "All collections".
5. New Arrivals
6. Contact Us

### Header buttons

- **Search** icon (opens the search panel, see section 11)
- **Enquire** button (desktop) or WhatsApp icon (mobile): opens WhatsApp with the message in section 10.
- Mobile menu title: "Menu"

### Footer links

- **Explore:** All designs, New arrivals, About us, Contact us
- **Collections:** Necklaces, Earrings, Bangles, Bridal Sets

---

## 3. Top announcement bar (every page)

Where it lives: `src/data/brand.ts`

> New designs arrive every week
> Real photos and videos on request
> Delivery across India

---

## 4. Home page

Page order, top to bottom. Where it lives: `src/app/page.tsx` and `src/components/home/`

**Behind the scenes**
- Page title: *Vagmi Fashions | Imitation Jewellery for Every Occasion*
- Search description: the site description in section 1.

### 4.1 Hero

> IMITATION JEWELLERY *(small label)*
>
> # Ornaments, *chosen piece* by piece.
>
> Necklaces, jhumkas, bangles and bridal sets, selected for finish, comfort and shine. Browse with us and we will help you match the right ornament to your outfit.
>
> **[Explore collection]** → Shop page  **[Chat on WhatsApp]** → WhatsApp

Three short points under the hero:

> New designs every week · Delivery across India · Photos and videos on request

### 4.2 Shop by category

> COLLECTIONS *(label)*
> ## Shop by category
> From everyday pieces to complete bridal sets, start with what you are looking for.

Four cards, each with the collection name and one line (see section 6): Necklaces, Earrings, Bangles, Bridal Sets. Each ends with "Explore →".

### 4.3 New arrivals

> JUST IN *(label)*
> ## New arrivals
> New designs arrive every week. Here are the latest.

Shows four product cards, then the button **[View all new arrivals]**.

### 4.4 Editorial banner (large photo with text)

> THE VAGMI WAY *(label)*
> ## Chosen piece by piece, for *finish, comfort* and shine.
> Every design is picked by us before it reaches you. Tell us the outfit and the occasion, and we will help you find the ornament that completes it.
>
> **[Explore bridal sets]**  **[Shop necklaces]**

### 4.5 Jewellery for every occasion

> STYLED FOR YOU *(label)*
> ## Jewellery for every occasion
> Weddings, festivals and everyday wear: pick the moment and we will show you what suits it.

| Card | Line under the title | Button text |
| --- | --- | --- |
| Wedding | Bridal sets, chokers and statement necklaces. | Shop wedding → |
| Festive | Jhumkas, layered necklaces and bangles for celebrations. | Shop festive → |
| Everyday | Light, comfortable pieces you can wear again and again. | Shop everyday → |

Each card opens the shop already filtered to that occasion. Where it lives: `src/data/looks.ts`

### 4.6 Hand-picked designs (gliding carousel)

> FEATURED *(label)*
> ## Hand-picked designs
> A closer look at pieces from across the collection.

Twelve product cards glide across continuously (pauses when the mouse is over it or a card has keyboard focus). Then the button **[Shop all designs]**.

### 4.7 Why Vagmi Fashions (four cards)

> WHY VAGMI FASHIONS *(label)*
> ## Shop with confidence
> Buying jewellery should not mean guessing. Here is how we make it easier.

| No. | Title | Text |
| --- | --- | --- |
| 01 | Chosen piece by piece | We select every design ourselves, looking closely at finish, comfort and shine. |
| 02 | Real photos and videos | See a piece before you order. Ask us on WhatsApp and we will share photos and videos. |
| 03 | Help with styling | Tell us your outfit and the occasion and we will help you match the right ornament. |
| 04 | Delivery across India | We deliver across India. Message us with your location to plan your order. |

The same four cards also appear on the About page. Where it lives: `src/data/brand.ts`

### 4.8 Our story

> OUR STORY *(label)*
> > Every ornament we sell is one we would happily wear ourselves.
>
> Vagmi Fashions started with a simple idea: make it easy to buy beautiful jewellery without guessing about quality.
>
> We choose each design ourselves and share real photos and videos before you order.
>
> **[Read our story]** → About page

### 4.9 Closing call to action

> ## Need jewellery for a wedding or festival?
> Tell us your outfit and the occasion on WhatsApp. We usually reply within a few hours.
>
> **[Tell us on WhatsApp]**  **[Follow on Instagram]**

This closing band appears at the bottom of most pages. Some pages change its wording (listed under each page below).

---

## 5. About Us page

Where it lives: `src/app/about/page.tsx`

**Behind the scenes**
- Page title: *About Us | Vagmi Fashions*
- Search description: Vagmi Fashions chooses every imitation jewellery design itself and shares real photos and videos before you order. Read our story.

> OUR STORY *(label)*
> # About Vagmi Fashions
> Beautiful jewellery, without the guesswork.
>
> > Every ornament we sell is one we would happily wear ourselves.
>
> Vagmi Fashions started with a simple idea: make it easy to buy beautiful jewellery without guessing about quality.
>
> We choose each design ourselves and share real photos and videos before you order.
>
> Necklaces, jhumkas, bangles and bridal sets: every piece is chosen for its finish, comfort and shine, and we are happy to help you match it to your outfit and occasion.

Then the four "Why Vagmi Fashions" cards (section 4.7) and the closing call to action (section 4.9).

---

## 6. Collections

Where it lives: `src/data/categories.ts`

### 6.1 Collections page

**Behind the scenes**
- Page title: *Jewellery Collections | Vagmi Fashions*
- Search description: Explore Vagmi Fashions collections: necklaces, earrings, bangles and bridal sets, from everyday designs to festive and wedding jewellery.

> # Collections
> From everyday pieces to complete bridal sets, start with what you are looking for.

Four category cards (name and one line each), then the closing call to action (section 4.9).

### 6.2 The four collections


#### Necklaces

- **Card line:** Chokers, long haarams and pendant sets, from everyday to festive.
- **Page heading:** Necklaces (small label: COLLECTION)
- **Page intro (under the heading):** From a simple pendant set for daily wear to a statement choker for a festival, every necklace here is chosen piece by piece for its finish, comfort and shine.
- **Closing call to action:**
  > ## Not sure which necklaces to pick?
  > Tell us the neckline and outfit you are wearing it with and we will help you pick the right length and style.
- **Address:** /collections/necklaces/
- *Behind the scenes, page title:* Imitation Necklaces: Chokers, Haarams & Pendant Sets | Vagmi Fashions
- *Behind the scenes, search description:* Browse imitation necklaces from Vagmi Fashions: chokers, long haarams and pendant sets for everyday and festive wear. Message us for photos, videos and prices.
- *Behind the scenes, photo description:* Gold-tone necklace set with matching chandbali earrings on a mannequin bust


#### Earrings

- **Card line:** Jhumkas, chandbalis, studs and hoops in gold-tone, oxidised and kundan finishes.
- **Page heading:** Earrings (small label: COLLECTION)
- **Page intro (under the heading):** Jhumkas and chandbalis for festive and wedding dressing, studs and hoops for every day: our earrings come in gold-tone, oxidised and kundan finishes.
- **Closing call to action:**
  > ## Not sure which earrings to pick?
  > Ask us for a close-up photo or a short video to see a pair properly before you decide.
- **Address:** /collections/earrings/
- *Behind the scenes, page title:* Imitation Earrings: Jhumkas, Chandbalis, Studs & Hoops | Vagmi Fashions
- *Behind the scenes, search description:* Shop jhumkas, chandbalis, studs and hoops from Vagmi Fashions in gold-tone, oxidised and kundan finishes. Photos and videos on request.
- *Behind the scenes, photo description:* Close-up of gold chandbali-style earrings with pearl drops, worn on the ear


#### Bangles

- **Card line:** Single kadas and full bangle sets to match your saree or lehenga.
- **Page heading:** Bangles (small label: COLLECTION)
- **Page intro (under the heading):** Pick a single statement kada or a full set of bangles to go with your saree or lehenga.
- **Closing call to action:**
  > ## Not sure which bangles to pick?
  > Share your outfit colours and the occasion and we will suggest sets that sit well with them.
- **Address:** /collections/bangles/
- *Behind the scenes, page title:* Imitation Bangles & Kadas | Vagmi Fashions
- *Behind the scenes, search description:* Explore single kadas and full bangle sets from Vagmi Fashions, chosen to match your saree or lehenga. Message us for photos, videos and prices.
- *Behind the scenes, photo description:* Stack of ornate gold-tone bangles on a dark surface


#### Bridal Sets

- **Card line:** Complete sets with necklace, earrings, maang tikka and more for your big day.
- **Page heading:** Bridal Sets (small label: COLLECTION)
- **Page intro (under the heading):** A bridal set brings the necklace, earrings, maang tikka and more together in one coordinated look for your big day.
- **Closing call to action:**
  > ## Not sure which bridal sets to pick?
  > Planning a wedding? Tell us the outfit and the date and we will help you shortlist sets.
- **Address:** /collections/bridal-sets/
- *Behind the scenes, page title:* Imitation Bridal Jewellery Sets | Vagmi Fashions
- *Behind the scenes, search description:* Complete bridal jewellery sets from Vagmi Fashions with necklace, earrings, maang tikka and more. Message us for photos, videos and prices.
- *Behind the scenes, photo description:* Woman in a red and gold bridal outfit wearing a necklace set


Every collection page also shows the filters in section 12 (Design, Finish, Occasion), a "More collections" list linking to the other three, and the heading "[Name] designs".

---

## 7. Shop and New Arrivals

### 7.1 Shop (all designs)

Where it lives: `src/app/shop/page.tsx`

**Behind the scenes**
- Page title: *Shop Imitation Jewellery | Vagmi Fashions*
- Search description: Browse necklaces, earrings, bangles and bridal sets from Vagmi Fashions. Filter by finish and occasion, then message us for photos and prices.

> # Shop all designs
> Necklaces, jhumkas and earrings, bangles and bridal sets. Filter by finish or occasion, then message us for photos, videos and prices.
>
> ## All designs *(list heading)*

Closing call to action:

> ## Can’t find what you are looking for?
> New designs arrive every week. Tell us what you have in mind and we will help you find it.

Its WhatsApp message: *Hi Vagmi Fashions, I’m looking for a design I couldn’t find on your website*

### 7.2 New Arrivals

Where it lives: `src/app/new-arrivals/page.tsx`

**Behind the scenes**
- Page title: *New Arrivals in Imitation Jewellery | Vagmi Fashions*
- Search description: See the latest necklaces, earrings, bangles and bridal sets at Vagmi Fashions. New designs arrive every week. Message us for photos and prices.

> JUST IN *(label)*
> # New arrivals
> New designs arrive every week. Here are the latest additions.
>
> ## Latest designs *(list heading)*

Closing call to action:

> ## Want first look at new designs?
> Message us on WhatsApp and we will share the latest photos and videos.

---

## 8. Products

Where it lives: `src/data/products.ts`

These 12 designs are **sample listings**. They describe design types, finishes and occasions only. They contain no prices, sizes, materials or stock claims. Every price shows as **Price on request**.


| # | Design | Collection | Type | Finish | Suited for | Tags |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Kundan Choker Necklace | Necklaces | Choker | Kundan | Festive, Wedding | New |
| 2 | Gold-tone Long Haaram | Necklaces | Haaram | Gold-tone | Festive, Wedding | Featured |
| 3 | Oxidised Pendant Set | Necklaces | Pendant set | Oxidised | Everyday, Festive | New |
| 4 | Gold-tone Jhumkas | Earrings | Jhumka | Gold-tone | Festive, Wedding | New |
| 5 | Kundan Chandbalis | Earrings | Chandbali | Kundan | Wedding, Festive | Featured |
| 6 | Oxidised Jhumkas | Earrings | Jhumka | Oxidised | Everyday | New |
| 7 | Gold-tone Stud Earrings | Earrings | Studs | Gold-tone | Everyday | none |
| 8 | Gold-tone Kada | Bangles | Kada | Gold-tone | Everyday, Festive | New |
| 9 | Kundan Bangle Set | Bangles | Bangle set | Kundan | Wedding, Festive | Featured |
| 10 | Oxidised Bangle Set | Bangles | Bangle set | Oxidised | Everyday, Festive | New |
| 11 | Kundan Bridal Set | Bridal Sets | Bridal set | Kundan | Wedding | Featured |
| 12 | Gold-tone Bridal Set | Bridal Sets | Bridal set | Gold-tone | Wedding | Featured |

### Product copy

#### 1. Kundan Choker Necklace

- **Short line (cards, search, link preview):** A kundan-finish choker for festive and wedding dressing.
- **Description (product page):** A kundan-finish choker that sits close at the neckline, suited to festive and wedding dressing. Message us for photos, videos and the price.
- **Address:** /products/kundan-choker-necklace/
- **Photos used:** Gold necklace with red and white stones in a temple-jewellery style; Kundan-style square pendant necklace and matching earrings displayed on a mannequin bust

#### 2. Gold-tone Long Haaram

- **Short line (cards, search, link preview):** A long gold-tone haaram for festive and wedding wear.
- **Description (product page):** A long haaram in a gold-tone finish, suited to festive and wedding wear. Message us for photos, videos and the price.
- **Address:** /products/gold-tone-long-haaram/
- **Photos used:** Long gold-tone haaram with pearl fringe and a stone-set pendant on a red background; Antique-gold temple necklace with a round pendant and beaded chain

#### 3. Oxidised Pendant Set

- **Short line (cards, search, link preview):** An oxidised pendant set for everyday and festive wear.
- **Description (product page):** A pendant set in an oxidised finish, easy to wear every day and to dress up for festivals. Message us for photos, videos and the price.
- **Address:** /products/oxidised-pendant-set/
- **Photos used:** Stone-studded necklace and drop earrings displayed on a green mannequin bust

#### 4. Gold-tone Jhumkas

- **Short line (cards, search, link preview):** Gold-tone jhumkas for festive and wedding dressing.
- **Description (product page):** Jhumkas in a gold-tone finish, suited to festive and wedding dressing. Message us for photos, videos and the price.
- **Address:** /products/gold-tone-jhumkas/
- **Photos used:** Pair of gold-tone paisley-shaped jhumka earrings on black fabric

#### 5. Kundan Chandbalis

- **Short line (cards, search, link preview):** Kundan-finish chandbalis for weddings and festivals.
- **Description (product page):** Chandbali earrings in a kundan finish, suited to weddings and festivals. Message us for photos, videos and the price.
- **Address:** /products/kundan-chandbalis/
- **Photos used:** Close-up of gold chandbali-style earrings with pearl drops, worn on the ear; Pair of drop earrings with ruby-coloured and clear stones on a wooden table

#### 6. Oxidised Jhumkas

- **Short line (cards, search, link preview):** Oxidised jhumkas for everyday wear.
- **Description (product page):** Jhumkas in an oxidised finish, made for everyday wear. Message us for photos, videos and the price.
- **Address:** /products/oxidised-jhumkas/
- **Photos used:** Pair of oxidised silver and gold two-tone jhumka earrings with pearl drops

#### 7. Gold-tone Stud Earrings

- **Short line (cards, search, link preview):** Gold-tone studs for everyday wear.
- **Description (product page):** Stud earrings in a gold-tone finish, made for everyday wear. Message us for photos, videos and the price.
- **Address:** /products/gold-tone-stud-earrings/
- **Photos used:** Pair of gold-tone stud earrings with clear stones resting on stone

#### 8. Gold-tone Kada

- **Short line (cards, search, link preview):** A single gold-tone kada for everyday and festive wear.
- **Description (product page):** A single kada in a gold-tone finish, for everyday wear or to match a saree or lehenga. Message us for photos, videos and the price.
- **Address:** /products/gold-tone-kada/
- **Photos used:** Gold-tone carved kada bangle on dark charcoal pieces; Pair of antique-gold kadas with dark inlay

#### 9. Kundan Bangle Set

- **Short line (cards, search, link preview):** A full kundan bangle set for weddings and festivals.
- **Description (product page):** A full bangle set in a kundan finish, chosen to match a saree or lehenga at weddings and festivals. Message us for photos, videos and the price.
- **Address:** /products/kundan-bangle-set/
- **Photos used:** Gold-tone bangle set studded with red stones; Pair of gold-tone bangles on a velvet cushion

#### 10. Oxidised Bangle Set

- **Short line (cards, search, link preview):** An oxidised bangle set for everyday and festive wear.
- **Description (product page):** A full bangle set in an oxidised finish, for everyday wear and festive dressing. Message us for photos, videos and the price.
- **Address:** /products/oxidised-bangle-set/
- **Photos used:** Pair of stone-studded bangles on a table; Pair of gold-tone bangles with crystal detail on a wooden box

#### 11. Kundan Bridal Set

- **Short line (cards, search, link preview):** A coordinated kundan bridal set with maang tikka.
- **Description (product page):** A coordinated bridal set in a kundan finish, with necklace, earrings and maang tikka for your big day. Message us for photos, videos and the price.
- **Address:** /products/kundan-bridal-set/
- **Photos used:** Bridal jewellery set with ruby and emerald-coloured stones; Pastel-toned kundan necklace and earring set on a marble tile

#### 12. Gold-tone Bridal Set

- **Short line (cards, search, link preview):** A coordinated gold-tone bridal set.
- **Description (product page):** A coordinated bridal set in a gold-tone finish, with necklace, earrings and more for your big day. Message us for photos, videos and the price.
- **Address:** /products/gold-tone-bridal-set/
- **Photos used:** Gold-tone bridal jewellery set with necklace and earrings laid on a table; Antique-gold temple pendant necklace set with beaded chain

### Text that appears on every product page

> *(small label: the collection name)*
> # [Product name]
> Price on request
> [Description]
>
> | Category | [Collection] |
> | Design | [Type] |
> | Finish | [Finish] |
> | Suited for | [Occasions] |
>
> **[Enquire on WhatsApp]**
> Message us for photos, videos and the price. We usually reply within a few hours.
>
> ✓ Delivery across India
> ✓ Real photos and videos on request
>
> *(boxed note)* Photography is shown for style reference. Message us for photos and videos of the exact design.
>
> KEEP EXPLORING *(label)*
> ## You may also like
> *(four related designs)*

Breadcrumb: Home › Collections › [Collection] › [Product name]

**Behind the scenes:** the page title is the product name; the search description is the short line followed by "Message Vagmi Fashions for photos, videos and the price." Sample product pages are marked *do not index* so Google does not list them until they are replaced by real designs.

Every product card shows a line such as "Kundan · Choker", the name, and "Price on request". Cards on the New Arrivals page and in the home page’s New arrivals section also carry a small **New** tag. Hovering a card (on a computer) swaps to its second photo when it has one.

---

## 9. Contact Us page

Where it lives: `src/app/contact/page.tsx` and `src/components/contact/EnquiryForm.tsx`

**Behind the scenes**
- Page title: *Contact Us | Vagmi Fashions*
- Search description: Message or call Vagmi Fashions on 98985 20977 for photos, videos and prices, or email us. We usually reply within a few hours.

> # Contact us
> The quickest way to shop is a WhatsApp message. We usually reply within a few hours.
>
> GET IN TOUCH *(label)*
> ## Reach us your way
> WhatsApp is the quickest. You can also call, email or message us on Instagram.

Four contact cards:

| Card | Value shown | Opens |
| --- | --- | --- |
| WhatsApp | The quickest way to shop | WhatsApp, with the message in section 10 (new tab) |
| Call us | +91 98985 20977 | the phone dialler |
| Email | hello@vagmifashions.in | the email app |
| Instagram | @vagmifashions | Instagram (new tab) |

Photo caption (desktop only):

> We deliver across India. Photos, videos and prices are always available on request.

### Enquiry form

> ## Tell us what you need
> Answer a few quick questions and we will open WhatsApp with your message ready.

| Field | Label | Options / placeholder |
| --- | --- | --- |
| Text | Your name (optional) | |
| Drop-down | Occasion | Wedding, Festival, Everyday wear, Something else |
| Drop-down | Looking for | Not sure yet, Necklaces, Earrings, Bangles, Bridal Sets |
| Text area | Anything else we should know? | "Your outfit, colours, budget or a design you have seen" (500 characters, with a live counter) |

> **[Continue on WhatsApp]**
> This opens WhatsApp with your message ready to send. Nothing is sent until you press send there, and this website does not store your answers.

The message the form builds (example):

> Hi Vagmi Fashions, I’m Asha.
> I’m looking for necklaces for a wedding.
> *(plus anything typed in the last box)*

---

## 10. WhatsApp messages

Where it lives: `src/lib/whatsapp.ts`. Each button pre-fills one of these, and the visitor reviews it before sending.

| Used by | Message |
| --- | --- |
| General (header, hero, footer, floating button, contact card, new arrivals) | Hi Vagmi Fashions, I’d like to see your latest jewellery |
| Closing call to action (default) | Hi Vagmi Fashions, I’m looking for jewellery for a special occasion |
| Shop page closing call to action, and the "No designs match your filters" message | Hi Vagmi Fashions, I’m looking for a design I couldn’t find on your website |
| Collection page | Hi Vagmi Fashions, please share your [necklaces / earrings / bangles / bridal sets] collection |
| Product page | Hi Vagmi Fashions, I’d like to know more about the [product name]. Could you share photos, videos and the price? [link to that product page] |
| Search with no match | Hi Vagmi Fashions, I’m looking for [what they typed] |

Safety rule: the floating WhatsApp button only appears when a real number is configured, so a placeholder number can never open a fake link.

---

## 11. Search panel

Where it lives: `src/components/layout/SearchDialog.tsx`

> **Search the collection**
> *(box placeholder)* Search jhumkas, kundan, bridal sets · **[Search]**
>
> **Browse by category:** Necklaces · Earrings · Bangles · Bridal Sets
> **Popular searches:** Jhumka · Kundan · Oxidised · Bridal

While typing: up to five matching designs (name, then "Finish · Type"), and "See all results for "…"".

If nothing matches:

> No designs match "…". Try another word, or ask us directly and we will help you find it. **[Ask on WhatsApp]**

Accessibility labels: "Search designs", "Close search".

---

## 12. Filters, sorting and empty states

Where it lives: `src/lib/catalog.ts` and `src/components/products/`

- **Filter groups:** Category, Design, Finish, Occasion. Each option shows how many designs it has.
- **Finishes:** Gold-tone, Oxidised, Kundan
- **Occasions:** Everyday, Festive, Wedding
- **Sort by:** Featured, Name: A to Z, Name: Z to A
- **Buttons:** Filters (with a count when some are applied), Clear all, Clear filters
- **Count line:** "12 designs" / "1 design"
- **Phone filter panel:** "Filters" with the button "Show 12 designs"
- **Active filter chips:** for example "Finish: Kundan", "Search: jhumka"

If no design matches:

> **No designs match your filters**
> Try removing a filter, or tell us what you are looking for and we will help.
> **[Clear filters]**  **[Chat on WhatsApp]**

---

## 13. Floating buttons (every page)

Where it lives: `src/components/common/WhatsAppFab.tsx` and `BackToTop.tsx`

No visible words; these are read aloud by screen readers. A hidden "Skip to content" link at the very top of every page (it appears when a keyboard user presses Tab) lets people jump past the menu.

- Bottom-left round WhatsApp button, with a soft pulsing ring: "Chat with us on WhatsApp (opens in a new tab)"
- Bottom-right small round arrow button, shown only after scrolling down: "Back to top"

---

## 14. Footer (every page)

Where it lives: `src/components/layout/Footer.tsx`

> Necklaces, jhumkas, bangles and bridal sets, chosen piece by piece for finish, comfort and shine.
> **[Explore the collection]**
>
> **EXPLORE:** All designs · New arrivals · About us · Contact us
> **COLLECTIONS:** Necklaces · Earrings · Bangles · Bridal Sets
> **GET IN TOUCH:** Chat on WhatsApp · +91 98985 20977 · hello@vagmifashions.in · @vagmifashions
>
> © 2026 Vagmi Fashions. All rights reserved. *(the year updates itself)*

---

## 15. "Page not found" (404)

Where it lives: `src/app/not-found.tsx`

> ERROR 404 *(label)*
> # This page could not be found
> The link may be old or mistyped. Try our collection instead.
> **[Explore the collection]**  **[Back to home]**

Page title: *Page not found*

---

## 16. Page titles and search descriptions at a glance

Page titles end with " | Vagmi Fashions" except the home page.

| Page | Address | Page title (before the brand name) |
| --- | --- | --- |
| Home | / | Vagmi Fashions \| Imitation Jewellery for Every Occasion |
| Shop | /shop/ | Shop Imitation Jewellery |
| Collections | /collections/ | Jewellery Collections |
| Necklaces | /collections/necklaces/ | Imitation Necklaces: Chokers, Haarams & Pendant Sets |
| Earrings | /collections/earrings/ | Imitation Earrings: Jhumkas, Chandbalis, Studs & Hoops |
| Bangles | /collections/bangles/ | Imitation Bangles & Kadas |
| Bridal Sets | /collections/bridal-sets/ | Imitation Bridal Jewellery Sets |
| New Arrivals | /new-arrivals/ | New Arrivals in Imitation Jewellery |
| About Us | /about/ | About Us |
| Contact Us | /contact/ | Contact Us |
| Each product | /products/[name]/ | The product name (hidden from search engines while it is a sample) |

Descriptions for each page appear under that page’s own section above.

---

## 17. Photo descriptions (alt text)

Where it lives: `src/data/images.ts`. These describe each photo to screen readers and search engines. Where each photo came from is recorded privately in `images-src/SOURCES.md`.

| Photo | Description |
| --- | --- |
| hero-kundan-bridal-portrait | Smiling bride wearing a kundan choker, long necklace, maang tikka and jhumkas with a red and gold outfit |
| editorial-polki-bridal-portrait | Woman in an ornate gold bridal necklace set with layered chains and traditional attire |
| brand-story-mehendi-hands-bangles | Hands decorated with mehendi, wearing gold and red bangles with a silk sari border |
| earrings-pearl-chandbali-worn | Close-up of gold chandbali-style earrings with pearl drops, worn on the ear |
| bangles-ornate-gold-stack | Stack of ornate gold-tone bangles on a dark surface |
| bridal-sets-red-lehenga-bride | Woman in a red and gold bridal outfit wearing a necklace set |
| wedding-bride-red-sari | Bride in a red wedding sari looking down, wearing a gold bridal necklace and maang tikka |
| festive-pink-sari-gold-jewellery | Woman in a pink sari wearing gold necklaces, jhumkas and bangles for a festive look |
| everyday-jhumka-white-kurta | Woman in a white kurta wearing statement jhumka earrings |
| green-sari-temple-necklace | Woman in a green sari wearing a long antique-gold temple necklace |
| gold-tone-pearl-haaram | Long gold-tone haaram with pearl fringe and a stone-set pendant on a red background |
| kundan-temple-necklace-set | Gold necklace with red and white stones in a temple-jewellery style |
| antique-gold-temple-necklace | Antique-gold temple necklace with a round pendant and beaded chain |
| kundan-square-pendant-set | Kundan-style square pendant necklace and matching earrings displayed on a mannequin bust |
| american-diamond-necklace-set | Stone-studded necklace and drop earrings displayed on a green mannequin bust |
| gold-tone-necklace-chandbali-set | Gold-tone necklace set with matching chandbali earrings on a mannequin bust |
| gold-tone-paisley-jhumkas | Pair of gold-tone paisley-shaped jhumka earrings on black fabric |
| oxidised-two-tone-jhumkas | Pair of oxidised silver and gold two-tone jhumka earrings with pearl drops |
| ruby-stone-drop-earrings | Pair of drop earrings with ruby-coloured and clear stones on a wooden table |
| gold-tone-stud-earrings | Pair of gold-tone stud earrings with clear stones resting on stone |
| red-stone-bangle-pair | Pair of gold-tone bangles on a velvet cushion |
| gold-tone-carved-kada | Gold-tone carved kada bangle on dark charcoal pieces |
| ruby-stone-bangle-set | Gold-tone bangle set studded with red stones |
| stone-studded-bangle-pair | Pair of stone-studded bangles on a table |
| gold-tone-crystal-bangles | Pair of gold-tone bangles with crystal detail on a wooden box |
| antique-gold-kada-pair | Pair of antique-gold kadas with dark inlay |
| gold-tone-bridal-necklace-set | Gold-tone bridal jewellery set with necklace and earrings laid on a table |
| kundan-bridal-set-ruby-emerald | Bridal jewellery set with ruby and emerald-coloured stones |
| pastel-kundan-bridal-set | Pastel-toned kundan necklace and earring set on a marble tile |
| temple-pendant-bridal-set | Antique-gold temple pendant necklace set with beaded chain |

---

## 18. Things to confirm or replace before launch

1. **Real products.** The 12 designs and their stock photos are placeholders. Replace them with the brand’s own designs, photos and prices in `src/data/products.ts`, then set each one’s sample flag to false so its page can be found on Google.
2. **Email address** (hello@vagmifashions.in): confirm it is read regularly.
3. **Instagram handle** (@vagmifashions): confirm it is the brand’s own account.
4. **Phone / WhatsApp** (+91 98985 20977): confirm this is the number customers should reach.
5. **Claims on the site:** "New designs arrive every week", "Delivery across India" and "We usually reply within a few hours" should stay true as the business runs.
6. **Prices, shipping times, returns and care advice** are not on the site at all. Add them only once the policy is decided.
7. **Photos** are licensed stock images used for style reference; they are not Vagmi Fashions' own inventory, and the site says so on product pages.

