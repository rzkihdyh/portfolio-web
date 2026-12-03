---
title: TanyaLe!
tagline: AR Community Survey
summary: A location-based AR survey that shows residents a proposal where it would actually happen, so their feedback goes deeper than a form.
period: 23 Jul – 20 Aug 2026
year: 2026
issuer: Apple Developer Academy
roles: [Project Manager, iOS Developer]
team: 5 people
categories: [Product, iOS App]
stack: [SwiftUI, App Clips, Blender]
highlight: Selected for Apple’s Internal Public Review, presenting to Apple team members from Singapore in front of 100+ students and mentors.
youtube: RGkHgP83Msc
links:
  - label: Watch on YouTube
    url: https://youtu.be/RGkHgP83Msc
cover: ../../assets/projects/tanyale/cover.png
coverAlt: TanyaLe! app icon over iPhone screens of the AR survey
credits: Fieldwork photos and visuals by the TanyaLe! team, first published in Alisha Listya’s case study.
hue: 150
order: 4
---

## Overview

Neighborhood surveys usually hand residents a sentence and ask them to picture the rest. TanyaLe! moves the question to the spot it is about: residents walk to a checkpoint, see the proposal in AR, and answer while standing there.

We built it in four weeks at the Apple Developer Academy as a team of five. I was the project manager and one of the iOS developers.

## Finding the real problem

Our brief was broad: help citizens turn their aspirations into city projects they can take part in. Before choosing a direction, we went out to see how that already happens:

- We looked at the public places where people leave their wishes for the city, from painted walls to sticky-note boards.
- We met DPMPTSP Jakarta to learn how a government office introduces its programs to residents.
- We asked people on the street what they would change about their city.

![The team with DPMPTSP Jakarta staff beside their outreach van](../../assets/projects/tanyale/research-2.webp)
*Learning how DPMPTSP Jakarta takes its programs to residents.*

The turning point was Pak Taufik, a neighborhood head (Pak RT) known for community projects. Before he builds anything, he needs to know whether residents actually want it, so he runs surveys. But a written question like “should we build a chicken coop here?” leaves people guessing. Will it fit? Will it smell? What will the space feel like?

![The team with Pak Taufik outside his neighborhood in Jakarta](../../assets/projects/tanyale/pak-rt.webp)
*With Pak Taufik, the neighborhood head whose surveys became our starting point.*

## The insight

After each day of fieldwork we wrote up what we had seen, then pulled everything into one framework. The pattern was clear: most community questions are about a place, and a place carries information a text field cannot. So the question we set ourselves was:

**How might we help residents understand a proposal in its real setting before we ask them to decide on it?**

That gave us two users to design for:

- **Residents** answer when an issue feels relevant, but skip or rush surveys that are long or detached from the actual place.
- **Organizers** like Pak RT need honest, informed answers, and today they struggle with low turnout and half-hearted responses.

![A floor-sized journey map made of sticky notes and LEGO](../../assets/projects/tanyale/lego-journey.webp)
*Mapping a resident’s day with sticky notes and LEGO showed that community issues come up while people move through the neighborhood, not on a screen.*

## What we built

Mapping a resident’s day pointed us to movement through the neighborhood, and AR was the natural way to connect walking, discovering, and answering.

- **Maker’s App for organizers:** set the location, place checkpoints, write questions, and publish a code.
- **App Clip for residents:** scan the code and start the survey right away, with no full app to download.
- **Map and AR navigation** guide residents to each checkpoint, where the question appears in place.
- **Four answer formats** so organizers can match the question: emoji slider, multiple choice, like/dislike, and a photobooth.

![A neighborhood map with survey checkpoints along a street](../../assets/projects/tanyale/appclip-map.webp)
*Checkpoints pinned along a street: the survey becomes a short walk.*

## Feedback

We presented TanyaLe! to William Reynold and Juan Kanggrawan of City Karsa Lab, who work on participatory urban development and public policy. Their questions went past usability to whether the concept fits how communities actually make decisions, which is the bar we want the next version to clear.

![The team presenting TanyaLe! to reviewers from City Karsa Lab](../../assets/projects/tanyale/feedback.webp)
*Presenting to City Karsa Lab.*

## My role

As project manager I coordinated a five-person team through fieldwork, synthesis, and build in four weeks, from an open brief to a working app presented at Apple’s Internal Public Review. As an iOS developer I worked on the SwiftUI app.
