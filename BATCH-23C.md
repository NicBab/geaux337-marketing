# Geaux337 23C — Marketing and contact integration

The supplied Lovable export has image metadata only; brand gradients stand in for missing photos. Event data is fetched from the existing server and never from the smoke-test fixture. Full testing requires your existing configured Clerk, database, R2 and Resend accounts. No database model changes.

## Verification

- Marketing: fresh npm ci, npm run lint, npm run typecheck, npm run build — PASS. Production-start Chromium smoke test with isolated HTTP API — PASS (event feed, detail, archive/passed, promoted placement, filters, map, contact acceptance/failure, mobile navigation, empty/unavailable states, no browser exceptions). Clerk not-configured state verified; live social/SMS login and signed-in saved/profile/organizer flows require your local instance.
- Server: npm run build, npm run typecheck, npm run lint — PASS. npm run test:contact (4), npm run test:notifications (3), npm run test:integration (4) — 11 passed; provider calls were mocked. npm run test:organizers and npm run test:staff skipped their database-dependent cases without test DB configuration.
- Manual import boundary review plus local static check: 107 frontend TS/TSX files, zero detected forbidden UI/lib-to-feature or feature-to-app imports and zero detected dependency cycles; neither baseline has an architecture checker script. Novaris AGENTS.md copied verbatim from current client. This is not a full security audit.
- No credentials, actual emails, production API calls, production database migrations, live map tiles, or Stripe payments tested. Configure edge rate limiting/bot protection before public launch.

## Marketing manifest

| Action | Repository-relative file                                      | Responsibility                              |
| ------ | ------------------------------------------------------------- | ------------------------------------------- |
| Create | `.env.example`                                                | repository foundation/documentation         |
| Create | `.gitignore`                                                  | repository foundation/documentation         |
| Create | `.prettierignore`                                             | repository foundation/documentation         |
| Create | `AGENTS.md`                                                   | repository foundation/documentation         |
| Create | `BATCH-23C.md`                                                | repository foundation/documentation         |
| Create | `README.md`                                                   | repository foundation/documentation         |
| Create | `eslint.config.mjs`                                           | repository foundation/documentation         |
| Create | `next.config.ts`                                              | repository foundation/documentation         |
| Modify | `package-lock.json`                                           | repository foundation/documentation         |
| Create | `package.json`                                                | repository foundation/documentation         |
| Create | `postcss.config.mjs`                                          | repository foundation/documentation         |
| Create | `public/favicon.png`                                          | supplied static asset                       |
| Create | `public/robots.txt`                                           | supplied static asset                       |
| Create | `src/app/(discovery)/events/[eventId]/page.tsx`               | route composition/metadata or global styles |
| Create | `src/app/(discovery)/events/page.tsx`                         | route composition/metadata or global styles |
| Create | `src/app/(discovery)/layout.tsx`                              | route composition/metadata or global styles |
| Create | `src/app/(discovery)/map/page.tsx`                            | route composition/metadata or global styles |
| Create | `src/app/(discovery)/page.tsx`                                | route composition/metadata or global styles |
| Create | `src/app/(discovery)/saved/page.tsx`                          | route composition/metadata or global styles |
| Create | `src/app/about/page.tsx`                                      | route composition/metadata or global styles |
| Create | `src/app/contact/page.tsx`                                    | route composition/metadata or global styles |
| Create | `src/app/globals.css`                                         | route composition/metadata or global styles |
| Create | `src/app/layout.tsx`                                          | route composition/metadata or global styles |
| Create | `src/app/login/page.tsx`                                      | route composition/metadata or global styles |
| Create | `src/app/merch/page.tsx`                                      | route composition/metadata or global styles |
| Create | `src/app/not-found.tsx`                                       | route composition/metadata or global styles |
| Create | `src/app/organizer/activate/page.tsx`                         | route composition/metadata or global styles |
| Create | `src/app/organizer/layout.tsx`                                | route composition/metadata or global styles |
| Create | `src/app/organizer/page.tsx`                                  | route composition/metadata or global styles |
| Create | `src/app/organizers/page.tsx`                                 | route composition/metadata or global styles |
| Create | `src/app/partners/page.tsx`                                   | route composition/metadata or global styles |
| Create | `src/app/profile/account/page.tsx`                            | route composition/metadata or global styles |
| Create | `src/app/profile/layout.tsx`                                  | route composition/metadata or global styles |
| Create | `src/app/profile/page.tsx`                                    | route composition/metadata or global styles |
| Create | `src/app/register/page.tsx`                                   | route composition/metadata or global styles |
| Create | `src/components/layout/AppProviders.tsx`                      | layout/navigation                           |
| Create | `src/components/layout/Logo.tsx`                              | layout/navigation                           |
| Create | `src/components/layout/PageHeader.tsx`                        | layout/navigation                           |
| Create | `src/components/layout/SiteFooter.tsx`                        | layout/navigation                           |
| Create | `src/components/layout/SiteHeader.tsx`                        | layout/navigation                           |
| Create | `src/components/ui/Button.tsx`                                | shared presentation primitive               |
| Create | `src/components/ui/Calendar.tsx`                              | shared presentation primitive               |
| Create | `src/components/ui/Drawer.tsx`                                | shared presentation primitive               |
| Create | `src/components/ui/Eyebrow.tsx`                               | shared presentation primitive               |
| Create | `src/components/ui/Input.tsx`                                 | shared presentation primitive               |
| Create | `src/components/ui/Label.tsx`                                 | shared presentation primitive               |
| Create | `src/components/ui/MarketingImage.tsx`                        | shared presentation primitive               |
| Create | `src/components/ui/MediaImage.tsx`                            | shared presentation primitive               |
| Create | `src/components/ui/PageHero.tsx`                              | shared presentation primitive               |
| Create | `src/components/ui/Popover.tsx`                               | shared presentation primitive               |
| Create | `src/components/ui/TextLink.tsx`                              | shared presentation primitive               |
| Create | `src/components/ui/Textarea.tsx`                              | shared presentation primitive               |
| Create | `src/config/auth.ts`                                          | configuration                               |
| Create | `src/config/site-images.ts`                                   | configuration                               |
| Create | `src/config/social-links.ts`                                  | configuration                               |
| Create | `src/features/about/components/AboutContent.tsx`              | about domain                                |
| Create | `src/features/auth/api/organizer-access.ts`                   | auth domain                                 |
| Create | `src/features/auth/components/AuthEntry.tsx`                  | auth domain                                 |
| Create | `src/features/auth/components/HeaderAccount.tsx`              | auth domain                                 |
| Create | `src/features/auth/components/JoinBand.tsx`                   | auth domain                                 |
| Create | `src/features/contact/api/contact.ts`                         | contact domain                              |
| Create | `src/features/contact/components/ContactContent.tsx`          | contact domain                              |
| Create | `src/features/contact/components/ContactForm.tsx`             | contact domain                              |
| Create | `src/features/contact/contact.types.ts`                       | contact domain                              |
| Create | `src/features/events/api/event-catalog.ts`                    | events domain                               |
| Create | `src/features/events/api/event-engagement.ts`                 | events domain                               |
| Create | `src/features/events/api/event-record.ts`                     | events domain                               |
| Create | `src/features/events/api/saved-events.ts`                     | events domain                               |
| Create | `src/features/events/components/CategoryMosaic.tsx`           | events domain                               |
| Create | `src/features/events/components/EventCatalogProvider.tsx`     | events domain                               |
| Create | `src/features/events/components/EventDetail.tsx`              | events domain                               |
| Create | `src/features/events/components/EventMap.tsx`                 | events domain                               |
| Create | `src/features/events/components/EventResults.tsx`             | events domain                               |
| Create | `src/features/events/components/EventRow.tsx`                 | events domain                               |
| Create | `src/features/events/components/EventsDiscovery.tsx`          | events domain                               |
| Create | `src/features/events/components/FavoriteButton.tsx`           | events domain                               |
| Create | `src/features/events/components/MapMarkers.tsx`               | events domain                               |
| Create | `src/features/events/components/MapView.tsx`                  | events domain                               |
| Create | `src/features/events/components/SavedEvents.tsx`              | events domain                               |
| Create | `src/features/events/components/WeekendEvents.tsx`            | events domain                               |
| Create | `src/features/events/event-categories.ts`                     | events domain                               |
| Create | `src/features/events/event-promotions.ts`                     | events domain                               |
| Create | `src/features/events/event-website.ts`                        | events domain                               |
| Create | `src/features/events/events.types.ts`                         | events domain                               |
| Create | `src/features/events/hooks/useAppActivity.ts`                 | events domain                               |
| Create | `src/features/events/hooks/useDiscoveryFilters.ts`            | events domain                               |
| Create | `src/features/events/hooks/useEventCatalog.ts`                | events domain                               |
| Create | `src/features/events/hooks/useEventCatalogRefresh.ts`         | events domain                               |
| Create | `src/features/events/hooks/useEventClock.ts`                  | events domain                               |
| Create | `src/features/events/hooks/useEventEngagement.ts`             | events domain                               |
| Create | `src/features/events/hooks/useNearbyEvents.ts`                | events domain                               |
| Create | `src/features/events/hooks/useSavedEvents.ts`                 | events domain                               |
| Create | `src/features/home/components/HomeHero.tsx`                   | home domain                                 |
| Create | `src/features/home/components/HowItWorks.tsx`                 | home domain                                 |
| Create | `src/features/home/components/LocalLove.tsx`                  | home domain                                 |
| Create | `src/features/home/components/Marquee.tsx`                    | home domain                                 |
| Create | `src/features/home/components/OrganizerBand.tsx`              | home domain                                 |
| Create | `src/features/home/components/PhonePreview.tsx`               | home domain                                 |
| Create | `src/features/merch/components/MerchContent.tsx`              | merch domain                                |
| Create | `src/features/merch/components/MerchPreview.tsx`              | merch domain                                |
| Create | `src/features/merch/merch-catalog.ts`                         | merch domain                                |
| Create | `src/features/organizations/api/organizations.ts`             | organizations domain                        |
| Create | `src/features/organizations/components/StaffInvitations.tsx`  | organizations domain                        |
| Create | `src/features/organizations/hooks/useStaffAccess.ts`          | organizations domain                        |
| Create | `src/features/organizations/organizations.types.ts`           | organizations domain                        |
| Create | `src/features/organizers/components/OrganizerActivation.tsx`  | organizers domain                           |
| Create | `src/features/organizers/components/OrganizerApplication.tsx` | organizers domain                           |
| Create | `src/features/organizers/components/OrganizerForm.tsx`        | organizers domain                           |
| Create | `src/features/organizers/components/OrganizerMarketing.tsx`   | organizers domain                           |
| Create | `src/features/organizers/components/OrganizerPage.tsx`        | organizers domain                           |
| Create | `src/features/partners/components/PartnersContent.tsx`        | partners domain                             |
| Create | `src/features/profile/components/AccountPage.tsx`             | profile domain                              |
| Create | `src/features/profile/components/ConnectedProfile.tsx`        | profile domain                              |
| Create | `src/features/profile/components/FollowUsSection.tsx`         | profile domain                              |
| Create | `src/features/profile/components/InviteFriendSheet.tsx`       | profile domain                              |
| Create | `src/features/profile/components/ProfilePage.tsx`             | profile domain                              |
| Create | `src/features/profile/components/ProfileView.tsx`             | profile domain                              |
| Create | `src/features/profile/components/ThemeSelector.tsx`           | profile domain                              |
| Create | `src/lib/class-names.ts`                                      | shared utility                              |
| Create | `src/lib/dates.ts`                                            | shared utility                              |
| Create | `src/proxy.ts`                                                | repository foundation/documentation         |
| Create | `tsconfig.json`                                               | repository foundation/documentation         |

## Server manifest

| Action | Repository-relative file                    | Responsibility                      |
| ------ | ------------------------------------------- | ----------------------------------- |
| Modify | `.env.example`                              | repository foundation/documentation |
| Modify | `README.md`                                 | repository foundation/documentation |
| Modify | `package.json`                              | repository foundation/documentation |
| Modify | `src/app.ts`                                | service composition/startup         |
| Modify | `src/config/env.ts`                         | configuration                       |
| Create | `src/middleware/rate-limit-contact.ts`      | public contact rate limiting        |
| Create | `src/modules/contact/contact.controller.ts` | contact controller                  |
| Create | `src/modules/contact/contact.routes.ts`     | contact routes                      |
| Create | `src/modules/contact/contact.schemas.ts`    | contact schemas                     |
| Create | `src/modules/contact/contact.service.ts`    | contact service                     |
| Create | `src/modules/contact/contact.types.ts`      | contact types                       |
| Modify | `src/platform/notifications.ts`             | existing Resend transport           |
| Modify | `src/server.ts`                             | service composition/startup         |
| Create | `tests/integration/contact.test.ts`         | isolated integration coverage       |

Client, admin, and organizer repos are unchanged.
