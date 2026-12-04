---
title: "Kitsu for Large Studios"
slug: "large-studios"
subtitle: "Choosing a production tracker for 100 people or more"
summary: "Answers to the questions producers and finance directors ask when evaluating Kitsu for a studio of 100 people or more. Kitsu plans cover up to 100 users (Production), 300 (Studio) or an unlimited number (Enterprise), and a single instance can run a series and a feature film in parallel with shared artists. The FAQ covers resource and capacity planning (estimates, team schedule, quotas, timesheets, budget), daily adoption by artists, CGWire's published company metrics, multi-year plans, data ownership under an open source license, release frequency (weekly releases throughout 2026), pipeline integration through the REST API and the gazu Python client, and a factual comparison with ftrack and Flow Production Tracking."
image: "change-management-kitsu.png"
---

For producers, heads of production and finance directors evaluating Kitsu, CGWire's production tracker for animation, VFX and game studios.

## Is Kitsu suited for a studio of 100 people or more?

Kitsu's [Production pricing plan](https://cg-wire.com/pricing) covers up to 100 users, the Studio plan up to 300, and the Enterprise plan has no user limit and adds single sign-on and on-premise installation. Sparx* (600+ people) has been running on Kitsu for years, as described in [their case study](https://blog.cg-wire.com/how-sparx-built-a-production-infrastructure-that-could-keep-up-with-its-ambitions). Data volume is not a constraint either: at Ryff, VFX supervisor Pete Draper [tracked 18,300 shots, 2,317 assets and 543 active projects](https://blog.cg-wire.com/how-vfx-supervisor-manages-hundreds-of-projects-with-kitsu/) in a single Kitsu instance. In late 2025, CGWire counted [more than 10,000 professionals using Kitsu daily](https://blog.cg-wire.com/kitsu-v1-0-0-is-out). Large teams work with role-based permissions and studio-wide views filtered by production, department, person and status, so each artist sees their own tasks while producers have an overview of everything.

::quote-content-block{slug="makuta"}
::

## Can Kitsu handle a feature film and a series in parallel?

A single Kitsu instance holds any number of productions, and one artist can be assigned to tasks on several productions at once. Studio-wide views (task lists, team schedule, timesheets) filter by production, person, department and status, so a producer sees a shared animator's load across both projects in one place. Studio Fost [has contributed to four short films, 13 series, 7 feature films, 8 teasers, and 5 title sequences](https://blog.cg-wire.com/fost-animation-studio-kitsu) since 2021. Each production keeps its own task types, statuses and validation steps: a series is structured by episode, sequence and shot, a feature by sequence and shot.

## How does Kitsu handle resource and capacity planning?

Kitsu covers scheduling, quotas, workload, timesheets, budget and production scheduling today. Producers set an estimate on each task, assign artists and see each person's load on [the team schedule](https://kitsu.cg-wire.com/guides/scheduling/schedules/#team-schedule). Quotas measure output per artist per day or week, in frames, seconds or tasks. Artists log time in timesheets, and since [December 2025](https://blog.cg-wire.com/build-in-public-december-2025-update) timesheet data can be overlaid on the schedule view by task type, which compares planned and actual time. For forecasting, producers combine estimates, budgeting, remaining tasks and observed quotas to project delivery dates. The [product documentation](https://kitsu.cg-wire.com) describes each feature, and the [public changelog](https://cgwire.canny.io/changelog) lists changes as they are released.

## Will artists actually use it every day?

In studios running Kitsu, artists typically keep it open all day on their second screen, and production managers work with several Kitsu tabs open at once. Daily use is what makes the data reliable: when artists update statuses and publish versions in Kitsu, a producer's report reflects the actual state of the production. When MIYU Studio introduced Kitsu to their teams, they reported that [artists adopted it as quickly as the production staff](https://blog.cg-wire.com/miyu-production-kitsu).

::quote-content-block{slug="miyu"}
::

## Is CGWire a safe vendor for a 2 or 3-year commitment?

CGWire was founded in Paris in 2017 and publishes its company metrics in public at [cg-wire.com/metrics](https://www.cg-wire.com/metrics): revenue, server spend, salaries, cap table and funding history. 

Treasury shows stable growth considering the current state of the industry, with €517K in revenues in 2025 vs €502K in 2024 (+2.99% YoY). The cap table lists five individuals and no investment fund. Total outside funding from 2018 to December 2025 is €856,000, made up of initial funding, public grants (including an Epic Games MegaGrant, CNC and research tax credit) and loans.

Development is continuous: CGWire shipped [weekly releases](https://github.com/cgwire/kitsu/releases) throughout 2026. 

Because Kitsu is open source, your production data and the software stay available whatever happens to the company.

## Do you offer multi-year plans?

A multi-year plan lets finance teams fix the production-tracking budget for the whole length of a series or feature. 

[Published annual prices](https://cg-wire.com/pricing) are €20 per user per month for Agency (up to 20 users), €30 for Production (up to 100 users) and €35 for Studio (up to 300 users). 

Annual billing is 20% below the monthly rate. Yearly plans can be paid by card, wire transfer or SEPA, and mid-term upgrades are prorated. 

For a subscription over 21 months, the discount jumps to 30%. And 35% above 32 months. 

Contact [sales@cg-wire.com](mailto:sales@cg-wire.com) for a multi-year quote.

## What happens to our data if we leave, or if CGWire stops?

You keep your data and you can keep running Kitsu. 

Kitsu's source code is public on GitHub under open source licenses, AGPL-3.0 for the application: the [web app (kitsu)](https://github.com/cgwire/kitsu), the [API server (zou)](https://github.com/cgwire/zou) and the [Python client (gazu)](https://gazu.cg-wire.com). 

Any studio can run the same software on its own servers with no license fee. Cloud customers can move to self-hosted with their database and previews. 

Lists export to CSV from the interface, and the REST API and gazu give programmatic access to every production, task, comment and version. 

If CGWire stopped operating, the code would remain public and any studio or contractor could maintain it.

## How often is Kitsu updated?

CGWire published [weekly releases](https://github.com/cgwire/kitsu/releases) throughout 2026. 

Kitsu reached [version 1.0.0](https://blog.cg-wire.com/kitsu-v1-0-0-is-out) in late 2025, and a quarterly Build in Public post summarizes what shipped. 

Dated examples: in [December 2025](https://blog.cg-wire.com/build-in-public-december-2025-update), a plugin system to extend the API, a schedule view with timesheet overlay per task type, and email notification to clients when a playlist is shared. In [June 2026](https://blog.cg-wire.com/build-in-public-june-2026-update), public playlist links that reviewers open without a Kitsu account, project templates, onion skinning and annotation shapes in review playlists, and OpenID Connect sign-in. 

The full list is in the [public changelog](https://cgwire.canny.io/changelog).

## Can Kitsu integrate with our pipeline?

Every subscription [includes the full API](https://cg-wire.com/pricing): REST routes, an event stream and full-text search. 

[Gazu](https://gazu.cg-wire.com), the official Python client, lets pipeline TDs create entities, update task statuses, publish previews and react to events from any Python environment, including scripts inside DCC applications. 

Since version 1.0.0, plugins can add studio-specific routes to the API. 

[The Blender Studio](https://blog.cg-wire.com/the-blender-studio-choose-kitsu-for-its-productions) runs its productions on Kitsu with Watchtower, and [Normaal Studio](https://blog.cg-wire.com/normaal-oss-pipeline) built a full Blender-based 3D pipeline around it. 

Self-hosted and Enterprise deployments run on-premise, inside the studio network, next to existing storage and render tools.

## How does Kitsu compare to ftrack and Flow Production Tracking?

All three track tasks, assets, shots and reviews. The differences are licensing, hosting, cost and adoption by artists. 

Kitsu is [open source](https://github.com/cgwire/kitsu): a studio can self-host it with no license fee, or use CGWire's cloud at [published prices](https://cg-wire.com/pricing) of €20 to €35 per user per month on annual billing. 

ftrack and Flow Production Tracking (formerly ShotGrid) are proprietary products. 

Kitsu's two-week trial includes every feature with unlimited users. 

Kitsu was built from interviews with animation studios, including [2D studios like FOST](https://blog.cg-wire.com/fost-animation-studio-kitsu) that had been running productions on spreadsheets, and its case studies focus on adoption by whole teams. 

The most reliable comparison is to run the same production slice with your own artists in each tool for two weeks. Teams switching can follow the [migration guide from Flow Production Tracking](https://blog.cg-wire.com/shotgrid-to-kitsu-migration).