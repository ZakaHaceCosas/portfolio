---
layout: ../../layouts/Project.astro
title: Sokora
id: sokora
description: "Sokora, a multipurpose Discord bot."
color: "#c45ffe"
chapters:
    - depth: 1
      title: "What it is and what it does"
      href: "what-it-is-and-what-it-does"
    - depth: 1
      title: "Web development (+ design)"
      href: "web-development--design"
    - depth: 1
      title: "Bot per se"
      href: "bot-per-se"
    - depth: 2
      title: "Architecture and development"
      href: "architecture-and-development"
    - depth: 2
      title: "Features"
      href: "features"
    - depth: 3
      title: "Leveling system"
      href: "leveling-system"
    - depth: 3
      title: "Config system"
      href: "config-system"
    - depth: 3
      title: "News system"
      href: "news-system"
    - depth: 3
      title: "Basic moderation"
      href: "basic-moderation"
    - depth: 3
      title: "Misc"
      href: "misc"
    - depth: 2
      title: "Availability"
      href: "availability"
    - depth: 2
      title: "Screenshots"
      href: "screenshots"
---

# What it is and what it does

Sokora is a multiuse Discord bot. Think of it as MEE6 (but better and free), a bot that tries to span across all possible responsibilities.

<br>

It's an open source project, collaborative and relatively big (we're a team of over 10 people; though actual bot development is carried by only 2-3).

<br>

It's also my best project to showcase, since I can showcase everything (I've done both brand/UI design and web/bot development in considerable amounts) and the one I'm proud of the most, since without being either a huge success it already makes numbers (over 13 k members across 100 servers).

## Web development (+ design)

It's made on Svelte and SvelteKit, and runs Vercel. That's about it. I don't want to talk too much anyway, server logic (which isn't small) wasn't made by me.

What I did make was designing the entirety of the homepage, and coding most of it. And, even if I shouldn't be the one saying it, its pretty beautiful.

[You can see it here](https://sokora.org/) with all the animations and effects. Some screenshots:

<img src="/screens/sokora_web_1.png" alt="Web screenshot 1" class="proj-d-png" />

<img src="/screens/sokora_web_2.png" alt="Web screenshot 2" class="proj-d-png" />

<img src="/screens/sokora_web_3.png" alt="Web screenshot 2" class="proj-d-png" />

## Bot per se

### Architecture and development

> The bot is currently open source and you can see [here](https://github.com/SokoraDesu/Sokora) how it's made.

It's all coded in TypeScript with `discord.js` over Bun, using PostgreSQL for database and Docker for deployment.

<br>

There's not too much to explain regarding how it's developed, there's two entry points (one for the bot and one for sharding), the bot one loads all commands and event handlers (separately organized) and the bot ignites, that's about it. There's a few tools for safer deployment; there's two branchs, a stable and public testing one; and a tiny middleware for error handling and reporting.

### Features

Sokora has quite some features, some of them that a few big bots could be jelaous of.

#### Leveling system

Sokora's leveling (for those who don't know, awarding of "points" for sending messages, to boost activeness) has nothing to envy the rest, it has all you'd expect, including level rewards, adjustable multipliers, and disabled channels.

<br>

Plus, its got something particularly useful (and that I haven't seen in barely any competitor): import capabilities. I myself spent a ton of time trying to figure out how other bots' APIs work (yes, including MEE6) and coding a library to move data from one bot to another.

#### Config system

You'd usually find this section at the end, but the Sokora Control Panel is enviable, seriously.

Instead of a web panel (which requires the user to log in) or individual settings commands (which are annoying, we know first hand as our previous config system worked like that), Sokora pushes the Discord Components V2 API to the limit to create a control panel in-app. Using interactive containers, you get the beautiful interface you see below (in [Screenshots](#screenshots)), which shows right away the current settings and how to change them. It works extremely well, with a few clicks you have everything setup, without having to log into a site or confirming changes (if you ever hit "Reset" yes you'll have to confirm, don't worry…).

Programming that was a nightmare and a team effort, but the result is really comfortable, seriously.

#### News system

Allows publishing announcements that instead of getting lost over time are accessible to all users anytime, anywhere and with a nice paged view.

#### Basic moderation

It has all you'd expect: delete/edit logs, shortcuts to kick/ban/timeout/slowdown, and the ability to mute/warn users and lock channels. It also has a full and per user case view.

#### Misc

- Starboard
- Public server board
- Mini-games and easter eggs

### Availability

It's public and fully free (you can donate, of course, but that's optional).

### Screenshots

Leveling > Level up announced, showing a granted reward:
<img src="/screens/sokora_bot_1.png" alt="Bot screenshot 1" class="proj-d-png" />

Config > Open control panel:
<img src="/screens/sokora_bot_2.png" alt="Bot screenshot 2" class="proj-d-png" />

Config > Control panel with a settings object open:
<img src="/screens/sokora_bot_3.png" alt="Bot screenshot 3" class="proj-d-png" />

Config > Control panel with a settings inside an object open:
<img src="/screens/sokora_bot_4.png" alt="Bot screenshot 4" class="proj-d-png" />

Config > Change log
<img src="/screens/sokora_bot_5.png" alt="Bot screenshot 5" class="proj-d-png" />

Moderation > Message logging
<img src="/screens/sokora_bot_6.png" alt="Bot screenshot 6" class="proj-d-png" />

News > Post form
<img src="/screens/sokora_bot_7.png" alt="Bot screenshot 7" class="proj-d-png" />

News > Result of posting
<img src="/screens/sokora_bot_8.png" alt="Bot screenshot 8" class="proj-d-png" />

News > Viewing a news post from other place
<img src="/screens/sokora_bot_9.png" alt="Bot screenshot 9" class="proj-d-png" />

Misc > User profile
<img src="/screens/sokora_bot_10.png" alt="Bot screenshot 10" class="proj-d-png" />
