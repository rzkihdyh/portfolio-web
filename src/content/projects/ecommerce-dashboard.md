---
title: E-Commerce BI Dashboard
fullTitle: Bridging Experience and Performance in E-Commerce Dashboards
tagline: E-Commerce BI Dashboard
summary: A Looker Studio dashboard that follows about 100,000 marketplace orders from first lead to final delivery.
period: Jun 2025
year: 2025
issuer: Sebelas Maret Statistics Fair (SSF), Universitas Sebelas Maret
roles: [Data Analyst]
team: 3 people
categories: [Data / AI]
stack: [Python, pandas, Looker Studio]
links:
  - label: Open the dashboard
    url: https://datastudio.google.com/reporting/8ef341d2-93cd-4913-96a8-b0f77ba7e4c2
  - label: Read the article
    url: https://medium.com/@rzkihdyh_/bridging-experience-and-performance-in-e-commerce-dashboards-9a835a0871ce
cover: ../../assets/projects/ecommerce-dashboard/cover.png
coverAlt: E-Commerce Dashboard title card with sales, product, and logistics labels beside a shopping app illustration
hue: 12
order: 8
---

## Overview

A marketplace rarely loses customers at just one point. It loses them before they buy, while they choose, and after they pay. Leads that never close, products that sell but disappoint, and parcels that arrive late all lead to the same thing: a customer who doesn’t come back.

For the Sebelas Maret Statistics Dashboard Competition (SSDC 2025), Naira Shafiqa Afiany, Theresia Tarianingsih, and I built one dashboard that follows a customer from first click to doorstep, instead of three separate reports for marketing, products, and logistics. We asked three questions:

1. How well does the funnel turn qualified leads into sellers on the platform?
2. Which categories earn the most, which do customers like most, and do price or photos explain the difference?
3. How reliable is delivery, and where does it break down?

## Cleaning decisions are analysis decisions

The data was a simulated Brazilian marketplace: about 100,000 orders across eleven related tables. Most of the work happened before any chart was drawn. We profiled every table in Python, and four needed a deliberate call:

- **Closed deals:** several fields were mostly empty, so we dropped incomplete rows instead of inventing values.
- **Marketing leads:** missing lead sources became “Unknown” rather than being deleted. A lead with no recorded source is still a lead, and dropping it would have made the funnel look smaller than it was.
- **Products:** missing categories took the most common value, and missing numeric attributes took the median, which holds up better against extreme product sizes.
- **Orders:** the few rows with gaps were removed.

Each choice has a cost. Dropping deals shrinks the closed-deal sample, and filling with the mode slightly inflates the most common category. We accepted both because the affected rows were few, and kept them in mind when reading the results.

The dashboard has three pages, one per question, with shared filters for region, period, and category.

## Page 1: The funnel converts about 1 in 10

![Sales funnel page: lead segments, lead types, lead origins, and leads versus closed deals over time](../../assets/projects/ecommerce-dashboard/page-1-funnel.png)

About **10.5%** of qualified leads became closed deals. More telling was the trend: between mid-2017 and early 2018, incoming leads climbed and peaked while closed deals stayed almost flat. Lead generation scaled; closing did not.

That points away from marketing reach and toward what happens after a lead arrives: response speed, follow-up, and sales capacity. A large block of leads also had no recorded source, so any channel comparison is partly blind until tracking is fixed.

**My recommendation:** the platform doesn’t need more leads. It needs to close the ones it has: faster follow-up on leads that show intent, sales effort focused on segments that already close (home decor, health and beauty), and retargeting of leads that stalled.

## Page 2: What sells is not what satisfies

![Product performance page: scorecards, ratings and revenue by category, regional heatmap, and scatter plots](../../assets/projects/ecommerce-dashboard/page-2-products.png)

The business sold 31,149 distinct products across 96,461 orders, for R$ 12.08 million in product revenue and an average rating of 4.16 out of 5.

- **Top earners and top-rated categories are different lists.** A strategy built on only one of them misses half the picture. Perfect scores in niche categories likely come from few reviews, so I treated them as signals, not proof.
- **Demand is concentrated.** São Paulo alone brought in over R$ 4 million, about a third of revenue. With Rio de Janeiro and Minas Gerais, three states made up well over half.
- **Two common assumptions failed.** More product photos didn’t reliably raise ratings, and pricier categories weren’t rated higher. These null results were some of the most useful findings: satisfaction comes from things a listing can’t fake, like accuracy, quality, and delivery.

## Page 3: Delivery is reliable, but slow in the wrong places

![Logistics page: on-time rate, processing and delivery KPIs, delivery trend, and delivery time by state](../../assets/projects/ecommerce-dashboard/page-3-logistics.png)

**91.9%** of orders arrived on or before the estimated date. But orders were processed in about **10 hours** and took **12.4 days** to arrive: processing is roughly 3% of the wait. The bottleneck is the journey to the customer, not the warehouse.

Two further insights:

- **Estimates are too cautious.** Actual delivery got steadily faster and ended well below the promised dates. Shorter, more accurate estimates could make listings more attractive at checkout with no change to operations.
- **The worst delays are regional.** Amazonas averaged about 47 days, roughly three times the next-slowest states. That is a geography problem that needs a regional fix such as dedicated routes, other carriers, or local fulfilment, not a nationwide one.

## The pattern across all three pages

The business is good at generating volume and weaker at everything after it. Leads come in but don’t close. Products sell but ratings depend on what happens after checkout. Parcels arrive, but slowly where it matters. Every operational number ends up in the customer’s experience, and the dashboard shows which ones to fix first.

## What I’d do next

- Calculate conversion rate by lead source and segment, not just lead volume. The channel that sends the most leads isn’t necessarily the one that closes best.
- Set a minimum review count before ranking categories by rating.
- Link delivery delay directly to review score: the connection the dashboard implies but doesn’t yet measure.
