---
title: AlexPau Med website
summary: A bilingual website with a multi-step booking form for my brother's private ambulance service in Brăila.
date: 2026-12-01
type: personal
tags: [Web]
stack: [HTML, CSS, JavaScript, Vercel]
links:
  demo: https://www.alexpaumed.com/
---

## Overview

My brother runs AlexPau Med, a private ambulance and medical-care service in Brăila, Romania. It does scheduled patient transport (in the city, between hospitals, across the country and within the EU), home care, injections and infusions, wound care, and blood sample collection. I built the website so people can see what the service offers, what it costs, and request it without having to call first.

## What's on it

- **Services:** one page with the three service groups (transport, treatments and care, blood tests). Each service card links straight to the request form with that service already selected.
- **Prices:** two plain tables, one for transport and one for treatments, so nobody has to ask for a quote on routine work.
- **Two languages:** Romanian by default, with an English version under `/en` and a language switcher in the header.
- **A clear line on emergencies:** the site says up front that this is a paid private service, and that medical emergencies should call 112.
- **Quick contact:** click-to-call, WhatsApp and email links on every page.

## The request form

Booking patient transport needs a lot of details, so the form is split into five short steps: service, patient, location, scheduling, and a final review. Along the way it asks for the patient's age and mobility and any relevant medical details. It also asks for a contact person, and for pickup and destination addresses. A "use my location" button fills in the pickup address, and a date and time picker handles scheduling. The patient's health data is only sent after an explicit consent checkbox. When the request is submitted, it goes to the business by email, and the visitor sees a confirmation.

## How it's built

No framework: hand-written HTML, one stylesheet, and a small amount of JavaScript for the navigation and the form. The site is static and hosted on Vercel.
