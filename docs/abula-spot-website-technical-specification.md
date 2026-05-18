# ABULA SPOT

Website Technical Specification

abula-spot.com : Restaurant Website and Online Ordering Platform

Version 1.0 | May 2026 | CONFIDENTIAL

## 1. Document Overview

This specification covers the technical architecture, content structure, user experience requirements, ordering workflow, and build requirements for a modern Abula Spot website.

Abula Spot is positioned as a premium African food ordering brand focused on authentic Nigerian and West African dishes, including Amala with Gbegiri and Ewedu, Pounded Yam, Jollof Rice, grilled proteins, soups, snacks, and beverages. The website should make it easy for customers to discover the menu, place orders, pay online, request delivery or pickup, and contact the business for catering or special orders.

The current public website for Abula Hotpot African Cuisine presents the brand as an African cuisine restaurant serving dishes and drinks since 2020, with a Houston address and marketplace ordering links. The new website should improve presentation, conversion, mobile ordering, customer retention, and operational control.

Primary Goal

Increase direct food orders through the website and reduce dependence on third-party delivery marketplaces.

Secondary Goal

Communicate trust, food quality, cultural authenticity, and brand professionalism to new and returning customers.

Tertiary Goal

Support future growth through catering enquiries, customer accounts, loyalty offers, analytics, and admin-managed menu content.

Domain

To be confirmed. Possible domains include abulaspot.com, abulahotspot.com, or a new brand-specific domain.

Primary Audience

African food lovers, Nigerian and West African diaspora customers, families, office workers, event planners, students, and customers searching for authentic African food near them.

Tone

Warm, appetizing, confident, culturally rooted, and service-focused. The brand should feel authentic and premium without becoming formal or distant.

Launch Target

To be confirmed after stakeholder approval, content collection, menu confirmation, and payment provider setup.

## 2. Recommended Technology Stack

The platform should be built as a modern, fast, mobile-first web application with a clear path from brochure site to full ordering platform.

### 2.1 Core Framework

Framework

Next.js 14 or 15, App Router, TypeScript strict mode

Styling

Tailwind CSS with Abula Spot design tokens

Animation

Framer Motion for restrained page transitions, menu reveals, and carousel motion

UI Primitives

Radix UI or Headless UI for accessible modals, dropdowns, drawers, tabs, and form components

Form Handling

React Hook Form with Zod validation

Icons

Lucide React for interface icons

Fonts

Inter for body copy and a strong editorial heading font such as Playfair Display, Fraunces, or a self-hosted brand font if available

Image Handling

next/image for optimized WebP and AVIF images, lazy loading, responsive sizes, and priority loading for hero images

### 2.2 Infrastructure

Hosting

Vercel Pro or Cloudflare Pages, depending on backend and deployment preference

DNS

Cloudflare for DNS, SSL, CDN, WAF, and performance rules

Database

Supabase PostgreSQL for menu, orders, customers, addresses, coupons, and admin data

Authentication

Supabase Auth, Clerk, or NextAuth depending on client preference

Payments

Stripe for US card payments. Paystack or Flutterwave should be considered if the brand expands into Nigerian payment rails.

Email

Resend, SendGrid, or Mailgun for order confirmation, password reset, catering enquiry alerts, and admin notifications

SMS or WhatsApp

Twilio, WhatsApp Business API, or a local provider for order status updates

Analytics

Plausible, Google Analytics 4, and Meta Pixel if paid ads will be used

Error Tracking

Sentry for frontend and backend error monitoring

CI/CD

GitHub Actions with lint, type-check, test, build, and deploy on merge to main

Repository

Single repository for frontend, serverless API routes, shared components, and database migration files

### 2.3 Brand Design Tokens

Token

Value

Usage

brand.deepRed

#8B1E1E

Primary brand color, CTAs, navigation highlights

brand.pepper

#C2410C

Accent color for offers, spice level, active states

brand.gold

#F59E0B

Premium highlights, ratings, badges, featured dishes

brand.green

#166534

Freshness, vegetarian labels, success states

brand.charcoal

#1F2933

Body text, footer background, strong neutral contrast

brand.cream

#FFF7ED

Warm section backgrounds

brand.white

#FFFFFF

Cards, content surfaces, input backgrounds

font.heading

Brand heading font

Hero headlines, menu category headings

font.body

Inter

Body copy, UI labels, forms, navigation

## 3. Site Overview and Goals

### 3.1 Purpose

The Abula Spot website should work as both a brand home and a conversion-focused ordering platform. It should not only display food; it should guide a hungry customer from discovery to checkout with minimal friction.

The website should answer five immediate customer questions:

1. What kind of food does Abula Spot sell?
2. Does the food look authentic, fresh, and worth ordering?
3. Can I order pickup or delivery now?
4. What are the prices, portions, ingredients, and options?
5. Can I trust the business with my payment and delivery details?

### 3.2 Business Goals

Primary Goal

Drive direct online orders from mobile and desktop customers.

Secondary Goal

Build brand trust through strong food photography, customer reviews, clear contact details, and cultural storytelling.

Operational Goal

Allow the business to update menu availability, prices, images, modifiers, delivery rules, opening hours, and order statuses without needing a developer.

Marketing Goal

Capture customer emails and phone numbers for offers, loyalty campaigns, abandoned cart recovery, and seasonal promotions.

### 3.3 Audience Segments

Local Customers

People near the restaurant who want quick pickup or delivery.

Diaspora Customers

Nigerians and Africans looking for familiar food that tastes like home.

New Customers

People curious about African food who need dish descriptions, spice guidance, and visual confidence.

Families and Groups

Customers placing larger orders for home, office, or weekend gatherings.

Event Planners

People seeking catering for birthdays, weddings, corporate events, church events, cultural gatherings, and private parties.

## 4. Site Architecture

Route

Type

Purpose

/

SSG or ISR Page

Homepage with hero carousel, featured dishes, ordering CTA, reviews, and brand story preview

/menu

SSR or ISR Page

Searchable menu, category filters, dish cards, add-to-cart actions

/menu/[slug]

SSR or ISR Page

Dish detail page with images, description, modifiers, allergens, spice level, and recommendations

/cart

Client Page

Cart review, quantity updates, promo code, delivery or pickup selection

/checkout

Server and Client Page

Customer details, address, delivery time, payment, order review

/order-confirmation/[orderId]

SSR Page

Order receipt, status, estimated pickup or delivery time

/track-order

SSR Page

Order tracking by order ID, phone, or customer login

/about

SSG Page

Brand story, food philosophy, chefs, quality standards

/catering

SSG plus Server Action

Catering packages, event enquiry form, bulk order request

/contact

SSG plus Server Action

Address, phone, opening hours, delivery zones, contact form

/login

Client Page

Customer login via email, phone, or social provider

/register

Client Page

Customer account creation

/account

Protected Page

Order history, saved addresses, favorites, profile, loyalty points

/admin

Protected Admin App

Menu, orders, customers, coupons, delivery settings, reports

/legal/privacy

SSG Page

Privacy Policy

/legal/terms

SSG Page

Terms of Service

/api/orders

Serverless

Create and retrieve orders

/api/payments/create-intent

Serverless

Create payment session or payment intent

/api/webhooks/stripe

Serverless

Receive payment confirmation events

/api/contact

Serverless

Handle contact and catering form submissions

## 5. Page Specifications

### 5.1 Homepage

The homepage should create appetite quickly and move users toward ordering. The first viewport should show real food photography, the brand name, a short value proposition, and a clear order button.

Section

Component

Key Content

Navbar

Sticky navigation

Logo, Menu, Catering, About, Contact, Login, Register, Cart

Hero

Full-width image carousel

Rotating dish photography, headline, short subheadline, Order Now CTA, View Menu CTA

Quick Ordering Strip

Location and order mode selector

Pickup or delivery, address entry, estimated availability

Featured Dishes

Card grid

Amala with Gbegiri and Ewedu, Pounded Yam, Jollof Rice, soups, grills, drinks

Why Customers Choose Us

Icon and text grid

Authentic recipes, fresh ingredients, crafted by chefs, multiple payment options

How It Works

Three-step section

Choose your meal, customize it, pay and receive pickup or delivery updates

Reviews

Customer testimonial carousel

Selected customer comments, rating summary, links to review platforms where appropriate

Brand Story Preview

Editorial section

Short story about African taste, comfort food, and the cultural meaning of Abula

Catering CTA

Full-width section

Events, bulk orders, corporate meals, family gatherings

Footer

Standard

Address, phone, hours, social links, delivery platforms, legal links

### 5.2 Menu Page

The menu page is the most important conversion page. It must load fast, support mobile browsing, and allow customers to add items without unnecessary page changes.

Section

Component

Key Content

Category Navigation

Horizontal tabs

Abula Specials, Swallows, Rice Meals, Soups, Proteins, Sides, Drinks, Catering Trays

Search

Search bar

Search by dish name, ingredient, protein, or category

Filters

Filter controls

Spicy, vegetarian, popular, available now, under price threshold

Dish Cards

Product card

Image, name, short description, price, rating, spice level, Add button

Modifiers

Modal or drawer

Swallow type, protein choice, soup choice, spice level, extras, notes

Availability State

Badge

Available, sold out, preorder only, seasonal

Cart Drawer

Slide-in cart

Live cart summary, checkout CTA, suggested add-ons

### 5.3 Dish Detail Page

Dish detail pages help SEO and conversion, especially for customers unfamiliar with African dishes.

Section

Component

Key Content

Image Gallery

Responsive gallery

Primary dish photo, preparation detail, serving suggestion

Dish Summary

Product information

Name, description, price, portion size, preparation time

Customization

Structured form

Protein, swallow, spice level, extras, quantity, special instructions

Dietary Information

Icon list

Allergens, vegetarian status, contains nuts, contains fish, gluten notes where applicable

Cultural Note

Short editorial block

Brief explanation of the dish for new customers

Recommended Pairings

Cross-sell section

Drinks, sides, extra protein, dessert

### 5.4 Cart Page

The cart should reduce abandonment by making costs and options clear before checkout.

Section

Component

Key Content

Cart Items

Editable list

Dish name, selected modifiers, quantity, price, remove action

Order Mode

Segmented control

Pickup or delivery

Promo Code

Input and validation

Discount, free delivery, campaign code

Suggested Add-ons

Small card row

Drinks, plantain, extra meat, dessert

Order Summary

Cost breakdown

Subtotal, tax, delivery fee, service fee, discount, total

Checkout CTA

Primary button

Continue to checkout

### 5.5 Checkout Page

Checkout should be short, clear, and mobile-first. Returning customers should be able to complete an order quickly.

Section

Component

Key Content

Contact Details

Form

Name, email, phone

Delivery or Pickup Details

Conditional form

Address, notes, pickup time, delivery time

Payment

Payment component

Card payment, wallet payment where supported, cash on pickup if approved

Order Review

Locked summary

Items, modifiers, totals, time estimate

Consent

Checkboxes

Terms acceptance, optional marketing consent

Submit

Primary button

Place order and pay

### 5.6 Order Confirmation and Tracking

After payment, customers should receive a clear order confirmation and status updates.

Section

Component

Key Content

Confirmation Header

Status display

Order received, reference number, estimated time

Status Timeline

Progress tracker

Received, preparing, ready for pickup, out for delivery, completed

Receipt

Order summary

Items, payment status, customer info, delivery or pickup details

Support CTA

Contact options

Call restaurant, WhatsApp, email support

### 5.7 About Page

The about page should build emotional trust and explain the food philosophy.

Section

Component

Key Content

Opening Statement

Editorial header

Authentic African dishes prepared with care, culture, and fresh ingredients

Brand Story

Long-form section

History, founding motivation, community, since 2020 if confirmed

Food Philosophy

Image and text blocks

Fresh ingredients, traditional flavor, chef-led preparation, consistency

Team

Photo and bio grid

Founder, chefs, operations lead, customer service

Kitchen Standards

Trust section

Food safety, hygiene, packaging, quality checks

### 5.8 Catering Page

Catering is a strong revenue opportunity and should be treated as a dedicated funnel.

Section

Component

Key Content

Hero

Event food image

Catering for weddings, birthdays, offices, church events, cultural gatherings

Packages

Package cards

Small gathering, medium event, large celebration, custom quote

Popular Catering Items

Menu grid

Jollof trays, fried rice trays, soups, proteins, swallows, drinks

Event Enquiry Form

Multi-step form

Name, phone, event date, guest count, location, preferred dishes, budget

FAQ

Accordion

Minimum order, lead time, delivery, setup, deposit, cancellation

## 6. Ordering and Admin System

### 6.1 Database Schema

The database should support menu management, customer accounts, ordering, payment, delivery, and promotion flows.

menu_categories

id, name, slug, description, sort_order, is_active, created_at

menu_items

id, category_id, name, slug, description, price, image_url, spice_level, is_featured, is_available, prep_time_minutes, created_at, updated_at

menu_item_options

id, menu_item_id, option_group, name, price_delta, is_required, sort_order

customers

id, full_name, email, phone, created_at, updated_at

customer_addresses

id, customer_id, label, address_line_1, address_line_2, city, state, postal_code, delivery_notes, is_default

orders

id, order_number, customer_id, order_mode, status, subtotal, tax, delivery_fee, discount_total, total, payment_status, payment_provider, payment_reference, delivery_address_id, requested_time, created_at

order_items

id, order_id, menu_item_id, item_name, quantity, base_price, selected_options, notes, line_total

coupons

id, code, type, value, minimum_order, starts_at, ends_at, usage_limit, is_active

catering_enquiries

id, full_name, email, phone, event_date, guest_count, event_location, preferred_dishes, budget_range, message, status, created_at

### 6.2 Order Status Flow

Status

Meaning

pending_payment

Customer has started checkout but payment is not confirmed

paid

Payment confirmed, order awaiting restaurant acceptance

accepted

Restaurant has accepted the order

preparing

Kitchen is preparing the food

ready_for_pickup

Pickup order is ready

out_for_delivery

Delivery order has left the restaurant

completed

Order fulfilled

cancelled

Order cancelled by customer, admin, or payment failure

refunded

Refund completed or partially completed

### 6.3 Admin Dashboard Requirements

The admin dashboard should be simple enough for non-technical staff.

Orders

View live orders, accept or reject, update status, print receipts, contact customer

Menu

Create items, edit prices, mark sold out, add images, manage modifiers

Categories

Reorder categories, hide categories, create catering-specific sections

Customers

View customer profiles, order history, saved addresses, contact preferences

Coupons

Create promo codes, set usage limits, define expiry dates

Catering

View enquiries, change status, add internal notes, send reply

Reports

Daily sales, top dishes, average order value, abandoned carts, channel performance

Settings

Opening hours, delivery zones, tax rate, minimum order, delivery fees, payment settings

## 7. Payment, Delivery, and Notifications

### 7.1 Payment Requirements

The website should support secure online payment. Stripe is recommended for US card payments. The payment provider should handle card data directly, so card details never touch the Abula Spot server.

Payment Methods

Credit card, debit card, Apple Pay, Google Pay where supported

Optional Payment Methods

Cash on pickup, gift cards, restaurant credit, Paystack or Flutterwave for future Africa-focused expansion

Payment Events

Payment created, payment succeeded, payment failed, refund issued

Security

PCI compliance handled through the payment provider. Server stores only payment references and statuses.

### 7.2 Delivery and Pickup

Pickup

Customer selects pickup time. Admin marks order ready.

Delivery

Customer enters address. System validates zone, calculates delivery fee, and shows estimated time.

Delivery Zones

Zone-based delivery should be configurable by ZIP code, radius, or polygon map.

Third-Party Delivery

If the restaurant still uses DoorDash, Uber Eats, Grubhub, or other channels, the website should either link out clearly or integrate only after operational review.

### 7.3 Notifications

Customer Email

Order confirmation, payment receipt, status updates, cancellation, refund

Customer SMS or WhatsApp

Order accepted, preparing, ready, out for delivery

Admin Email

New catering enquiry, contact form submission, payment issue

Admin Dashboard Alert

New order sound or visual notification

## 8. SEO and Performance

### 8.1 SEO Targets

Target Keywords

African food near me, Nigerian food Houston, Amala Gbegiri Ewedu, Pounded Yam near me, Jollof Rice delivery, African restaurant Houston, Abula Hotpot, Abula Spot

Meta Title Format

[Page Topic] | Abula Spot African Cuisine

Homepage OG Image

1200 x 630 image featuring the brand logo, hero dish, and short tagline

Structured Data

Restaurant schema, LocalBusiness schema, Menu schema, Product schema for dish pages, BreadcrumbList schema

Priority Pages

Homepage, Menu, Abula dish page, Jollof Rice dish page, Catering, Contact

Local SEO

Google Business Profile alignment, NAP consistency, embedded map, review links, opening hours schema

### 8.2 Performance Targets

Lighthouse Score

90+ on Performance, Accessibility, Best Practices, and SEO

LCP Target

Under 2.5 seconds on mobile

CLS Target

Under 0.1

Initial JavaScript

Keep initial load lean. Avoid loading full checkout and admin code on the homepage.

Images

Use real food photography, compressed and served through next/image with WebP or AVIF

Mobile

Design must be mobile-first. Most food ordering traffic should be expected from phones.

Accessibility

Keyboard navigation, visible focus states, accessible form labels, sufficient contrast, alt text for food images

## 9. Security and Compliance

HTTPS

Enforced at Cloudflare and hosting provider level

Input Validation

Zod validation on all forms and API inputs

Authentication

Secure session handling, protected account and admin routes

Authorization

Role-based access control for admin, manager, kitchen staff, and customer roles

Payment Security

No raw card details stored by the website. Use payment provider hosted fields or checkout sessions.

Rate Limiting

Apply to login, registration, contact forms, checkout, and coupon validation

CORS

Restrict API access to approved frontend domains

Secrets

All API keys stored in hosting environment variables, never committed to Git

Data Privacy

Privacy Policy must explain customer data collection, order history, marketing consent, payment handling, and third-party services

Spam Protection

hCaptcha, Turnstile, or honeypot plus rate limiting on contact and catering forms

Backups

Daily database backups and tested restore process

Audit Logging

Track admin actions for order changes, menu edits, refunds, and coupon updates

## 10. Content Requirements

### 10.1 Required Content From Abula Spot

Brand

Official logo, brand colors, tagline, brand story, founder or chef story

Menu

Dish names, categories, prices, descriptions, portion sizes, proteins, modifiers, availability, allergens, spice levels

Images

Real high-resolution photos of hero dishes, menu items, kitchen, packaging, dining space, team, catering trays

Operations

Opening hours, pickup policy, delivery zones, preparation times, holiday schedule

Contact

Correct address, phone, email, WhatsApp number, social handles

Payments

Preferred provider, payout account, refund rules, cash policy

Catering

Package sizes, minimum order, lead time, pricing model, deposit rules

Legal

Privacy Policy, Terms of Service, refund policy, allergen disclaimer

## 11. Open Questions for Abula Spot

These questions should be sent to the client before final scope, pricing, and development timeline are locked.

1. What is the official business name to use on the website: Abula Spot, Abula Hotpot, Abula Hot Spot, or another registered name?
2. What is the preferred domain for the new website?
3. Do you want the website to accept direct orders, or should it only redirect customers to DoorDash, Uber Eats, Grubhub, and other platforms for now?
4. If direct ordering is required, should the first launch support pickup only, delivery only, or both?
5. What payment provider do you want to use for online payments?
6. Do you have a complete current menu with prices, modifiers, portion sizes, and sold-out rules?
7. Do you have real food photography, or should a professional photoshoot be planned before launch?
8. What are your exact opening hours, delivery hours, and holiday rules?
9. What delivery zones do you serve, and how should delivery fees be calculated?
10. Should customers be able to create accounts, save addresses, reorder previous meals, and view order history?
11. Who on the team will manage orders and menu updates from the admin dashboard?
12. Do you offer catering, and if yes, what is your minimum guest count, minimum order value, and booking lead time?
13. Do any dishes require allergen warnings, spice warnings, or special preparation notes?
14. Should the website include loyalty points, promo codes, referral discounts, or newsletter offers at launch?
15. What social platforms should be linked from the website?
16. Who approves website copy, menu descriptions, design direction, and final launch?

## 12. Pre-Launch Checklist

Category

Item

Owner

Domain

Domain selected, purchased, and connected to Cloudflare

Technical Lead

Content

Menu names, prices, modifiers, and descriptions confirmed

Business Owner

Content

Real food photos uploaded and optimized

Business Owner / Photographer

Brand

Logo, colors, tagline, and story approved

Business Owner

Orders

Order creation flow tested from menu to checkout

Technical Lead

Payments

Payment provider connected, webhook tested, refund process tested

Technical Lead

Delivery

Delivery zones, fees, pickup rules, and prep times configured

Operations Lead

Admin

Restaurant staff trained on order dashboard and menu updates

Technical Lead

Email

Order confirmation and catering enquiry emails tested

Technical Lead

SMS or WhatsApp

Order status notification templates approved and tested

Operations Lead

Legal

Privacy Policy, Terms, refund policy, and allergen disclaimer approved

Business Owner / Legal

Analytics

Order events, checkout events, CTA clicks, and enquiry events tracked

Technical Lead

SEO

Restaurant schema, LocalBusiness schema, metadata, sitemap, and robots.txt completed

Technical Lead

Performance

Lighthouse 90+ on key pages

Technical Lead

Cross-Device QA

Tested on Android Chrome, iPhone Safari, Windows Chrome, Windows Edge, and Mac Safari

QA

Launch

Final stakeholder approval received and production deployment completed

Project Lead

## 13. Recommended Launch Phases

### Phase 1: Brand Website and Menu

Homepage, menu, dish detail pages, about, catering, contact, login/register UI, mobile-responsive design, SEO basics, analytics, and marketplace links.

### Phase 2: Direct Ordering

Cart, checkout, Stripe payment, pickup flow, order confirmation, admin order dashboard, email notifications.

### Phase 3: Delivery and Customer Accounts

Delivery zones, saved addresses, customer accounts, order history, reorder, SMS or WhatsApp updates.

### Phase 4: Growth Features

Loyalty points, promo codes, abandoned cart recovery, catering quote management, review collection, campaign landing pages, and advanced reports.

## 14. Source Notes

Public information reviewed from Abula Hotpot African Cuisine website:

- Home page content describes dishes and drinks, African cuisine styles, fresh ingredients, and customer testimonials.
- The listed public address is 12703 Alief Clodine Road, Houston, Texas 77082.
- The listed public phone number is 832-303-4591.
- The public site links to Facebook, Instagram, Grubhub, DoorDash, Uber Eats, Yelp, and related profiles.

These details should be confirmed with the business before launch because public listings can become outdated.

Abula Spot - Website Technical Specification - Prepared for discovery, client discussion, and build planning.
