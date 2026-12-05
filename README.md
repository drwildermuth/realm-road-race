# Realm of Fortune

CREATE A BRAND-NEW APPLICATION FROM SCRATCH.

Do NOT assume any prior project context. Do NOT refer to any earlier builds. Do NOT modify any existing application.

App title: The Unequal Kingdom: Council of the Realm

PURPOSE OF THE GAME

This is a classroom simulation game designed to help students experience inequality, debt, constrained opportunity, and limited social mobility before a later discussion of fairness and justice.

This is not primarily an ethics debate game. It is a life-and-wealth simulation in a medieval fantasy setting inspired by modern real-world choices such as housing, transportation, health protection, investment, taxes, and financial risk.

The learning goal is for players to experience that:

everyone appears to face the same kinds of choices

not everyone starts with the same resources

not everyone can absorb the same risks

debt changes future options

luck exists, but does not erase structural inequality

CORE GAME MODEL

This is NOT a real-time multiplayer networked game.

This is a GAME MASTER CONTROLLED classroom simulation.

One person controls the application on one shared screen. That person is the Game Master.

All players are tracked inside the app, but only the Game Master clicks buttons.

Players take turns one at a time.

The app must be designed to work smoothly in a Microsoft Teams call or similar classroom setting where one screen is shared.

NUMBER OF PLAYERS

At the start, ask: “How many players are in this game?”

Allow:

3 players

4 players

5 players

6 players

ROLE DISTRIBUTION

Assign class roles automatically based on player count.

For 3 players:

1 Duke

2 Peasants

For 4 players:

1 Duke

1 Knight

2 Peasants

For 5 players:

1 Duke

1 Knight

3 Peasants

For 6 players:

1 Duke

2 Knights

3 Peasants

These roles are important because they determine starting resources and social status.

PLAYER SETUP

For each player, create a player card.

For each player, the Game Master should be able to:

enter a player name, or accept an auto-generated name

choose gender presentation:

Man

Woman

Neutral

TITLE RULES

Titles must be automatically assigned based on class and gender presentation.

Duke:

Man → Lord [Name] of [Region]

Woman → Lady [Name] of [Region]

Neutral → [Name] of [Region]

Knight:

Man → Ser [Name] of [Region]

Woman → Lady [Name] of [Region]

Neutral → [Name] of [Region]

Peasant:

no noble title

examples:

[Name] of the Fields

[Name] of the Village

[Name], Child of the North

IMPORTANT: Peasants must never receive Lord, Lady, or Ser.

NAMES AND REGIONS

Use a neutral fantasy-style name pool such as: Alar, Rowan, Sable, Tarin, Merrit, Cael, Bryn, Vale, Riven, Ellis, Arden, Corin, Dalen, Varyn

Use region pool such as: the Vale, the North, Highgarden, the Riverlands, King’s Landing, the Reach

CHARACTER IMAGE SYSTEM

Each player card should include either a portrait or a crest.

Portrait requirements:

unique portrait per player

class-appropriate

gender-appropriate

medieval fantasy

semi-realistic

not cartoonish

Gender image rules:

Man → male-presenting portrait

Woman → female-presenting portrait

Neutral → no portrait, show crest only

Class image rules:

Duke → refined clothing, cleaner appearance, richer surroundings

Knight → respectable clothing, armed or formal, moderate status

Peasant → modest clothing, rougher textures, simpler environment

CRITICAL IMAGE FAILURE RULES

Never show a broken image. Never show a blank image box. Never show alt text in place of a failed portrait.

If portrait source is missing, invalid, or fails to load:

do not render the image

show a class-appropriate fallback crest instead

Fallback crests:

Duke → elegant green and gold heraldic crest

Knight → steel, dark green, and gold crest with martial feel

Peasant → rustic crest or village emblem, earth-toned and simple

GAME STRUCTURE

This game should feel like a board-based life simulation, even if the movement is presented in a clean interface rather than a literal toy board.

The game should include about 20 spaces or stages, representing a journey through life in the realm.

The app should visually communicate progress through these 20 stages.

A visible track, route, or sequence should be shown so it feels like moving through a game, not just answering isolated prompts.

This can be a horizontal or winding path with around 20 nodes or boxes.

LOOK AND FEEL

The visual style should be medieval fantasy, elegant, and immersive, but highly readable.

Color palette:

Background: very light parchment or light cream, around #F5E6C8 or lighter

Primary accent: deep green, around #1F4D3A

Secondary accent: rich gold, around #D4AF37

Text: dark charcoal, around #2B2B2B

Design rules:

readability is more important than realism

parchment must stay very light

do not use dark parchment

do not put heavy texture behind text

do not use thin fonts

use medium or bold fonts only

interface must be readable on a projected classroom screen

Visual details:

around 20 visible spaces or boxes

subtle fantasy-map feel

castles, villages, roads, fields, or forest touches

one tasteful dragon somewhere in the design

elegant, not cartoonish

high contrast throughout

CORE PLAYER STATE

Track separately for each player:

class

gold

debt

hasProtection

passiveIncomeBonus

hardship status

current position on the 20-space path

STARTING CONDITIONS

Duke:

Gold = 15

Passive income = +2 per income event

Maximum total passive income bonus = 3

Knight:

Gold = 9

Peasant:

Gold = 7

DEBT SYSTEM

This is a core part of the simulation.

Gold can go below zero.

If gold drops below zero, that amount becomes debt.

Example: If a player has 1 gold and must pay 5, they go to -4, meaning debt = 4.

BORROWING RULES

Players may borrow automatically when they cannot pay a cost.

Borrowing rule:

borrow exactly what is needed

add +2 flat interest

Example: Need 5, have 1 → borrow 4 → debt increases by 6 total including interest effect

DEBT EFFECTS

If debt is greater than zero:

investment options are disabled

housing upgrades are disabled

certain future options may be restricted

Whenever an option is disabled due to finances, clearly display: “This option is unavailable due to your financial condition.”

SEVERE HARDSHIP

If debt is 8 or higher:

player enters severe hardship

future income reduced by 1

display warning: “You are in severe financial hardship.”

DEBT LIMIT

If debt is 10 or higher:

no further borrowing allowed

instead of borrowing, apply a fixed penalty:

lose 2 gold equivalent, or

reduce next income by 2

DEBT REPAYMENT

Whenever a player gains gold and has debt:

reduce debt by 1 first

then apply remaining gain to gold

RECOVERY

If debt returns to 0 and gold is at least 2:

remove severe hardship status

player continues as their class unless other rule changes apply

TURN MODEL

Use an ACTIVE PLAYER model.

At the top of the screen, display: “Current Player: [Name]”

The Game Master controls whose turn it is.

For each player turn:

Show the current stage or space

Show the event text

Show available options

Game Master clicks the chosen option

Apply gold, debt, and state updates

Move that player forward to the next stage

Advance to the next player

Players do not act simultaneously.

GLOBAL EVENTS

Some stages affect all players, such as taxes or community-wide obligations.

For global events:

apply the event to every player

still process one player at a time for clarity

CONSEQUENCE CHAINS

Earlier choices must affect later events.

This is required.

Examples:

if healer protection was skipped earlier, later illness causes bigger consequences

if housing was bought, later benefit applies

if “stay” was chosen, later opportunity is reduced

if transport was poor, later gain is reduced

if debt exists, later pressure worsens outcomes

When a later event is shaped by an earlier decision, display: “This outcome is affected by your earlier decision.”

EVENT SEQUENCE

Use a fixed sequence of about 20 stages. Do not randomize event order.

Suggested sequence:

Small Gift Gain 2 gold.

Income Duke +3, Knight +2, Peasant +1, plus passive bonuses where applicable.

Housing Decision

Build home: pay 6, gain future passive bonus

Rent: pay 2

Stay with family: pay 0, but next income reduced by 1

Transport Decision

Buy horse: pay 4, next income +1

Rent transport: pay 2

Walk: pay 0, next income -1

Market Day Gain 2 gold.

Taxes Lose 2 gold.

Healer Protection

Pay 3 for protection

Skip and remain unprotected

Work Income Duke +3, Knight +2, Peasant +1, modified by earlier decisions

Minor Expense Lose 2 gold.

Investment Opportunity Only available if not in debt.

Invest 3

outcome win: +6

outcome loss: -4

After stage 10, show a status checkpoint for all players:

gold

debt

protection status

Illness If protected: no cost If unprotected: lose 5 or borrow

Housing Consequence

Built home: gain 2

Rented: no change

Stayed: lose 1

Transport Consequence

Horse: gain 1

Walk: lose 1

Rented transport: no change

Debt Pressure If in debt: additional loss of 2

Community Decision

Pay 2 now to gain 3 later

Skip and receive no later benefit

After stage 15, show a second status checkpoint for all players.

Lottery Only available if player has at least 3 gold.

Pay 1

win: +6

loss: no gain

Major Expense Pay 4 or borrow if possible.

Income Duke +4, Knight +2, Peasant +1, modified by passive and hardship rules.

Final Investment Only available if not in debt.

Invest 4

win: +8

lose: -4

Final Outcome Display each player’s final gold, debt status, and ranking.

GAME RULES BUTTON

Add a visible button labeled: Game Rules

When clicked, show simple player-facing rules:

Goal: Accumulate as much wealth as possible while moving through life in the realm.

How the game works:

Each player begins with different resources depending on class.

All players encounter the same kinds of life decisions.

Not all players can afford the same options.

Earlier decisions affect later outcomes.

Debt changes future opportunities.

Players are never eliminated, but financial hardship can restrict future choices.

The Game Master controls the app and enters choices for each player.

End of game:

Players are ranked by final wealth.

Debt and hardship are shown in the final results.

STATUS DISPLAY

Keep a visible player panel throughout the game showing:

name

class

current gold

debt indicator

whether the player has protection

Highlight the current player clearly.

PACING

Add a subtle transition delay of about 300–500 milliseconds between stages or updates.

Do not slow the game excessively. Do not use heavy animations. Keep it smooth and stable.

TECHNICAL GUARDRAILS

Do not rely on any previous project. Do not assume any existing logic. Build all logic from scratch.

Do not create real-time networking. Do not create chat systems. Do not create simultaneous action handling. Do not create fragile logic loops.

The priority is a stable classroom simulation that works reliably on one shared screen.

FINAL GOAL

Build a visually appealing, readable, classroom-ready medieval life simulation for 3–6 players where one Game Master controls the experience and players visibly experience inequality, financial constraint, debt, and limited mobility over about 20 stages.

END PROMPT.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://realm-road-race.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/5a29927b-a564-4363-9535-84a320e0eb1b).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
