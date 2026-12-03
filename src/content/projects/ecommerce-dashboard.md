---
title: E-Commerce BI Dashboard
fullTitle: Bridging Experience and Performance in E-Commerce Dashboards
tagline: E-Commerce BI Dashboard
summary: A Looker Studio dashboard that follows about 100,000 marketplace orders from first lead to final delivery.
period: Jun 2025
year: 2025
issuer: Sebelas Maret Statistics Fair (SSF), Universitas Sebelas Maret
roles: [Data Analyst]
categories: [Data / AI]
stack: [Python, Looker Studio]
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

Built with two teammates for the Sebelas Maret Statistics Dashboard Competition (SSDC 2025): an interactive Looker Studio dashboard that follows the customer from first lead to final delivery, using about 100,000 orders from a Brazilian marketplace.

We cleaned and joined eleven related tables in Python, then built three linked views: **sales funnel**, **product performance**, and **logistics efficiency**.

## What we found

- Only about 10.5% of qualified leads closed, and closed deals stayed flat even as leads grew.
- The top-earning categories were not the top-rated ones, and neither price nor photo count explained ratings.
- São Paulo alone brought in about a third of revenue.
- Orders were processed in about 10 hours but took 12.4 days to arrive. The bottleneck was shipping, not the warehouse, with Amazonas the worst at about 47 days.

We turned these findings into specific recommendations for lead follow-up, regional assortment, and last-mile logistics.
