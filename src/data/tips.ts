export interface Tip {
  day: number;
  title: string;
  description: string;
  images: string[];
}

// Helper: build image paths from public/images/day-X/
function buildImagePaths(day: number, count: number): string[] {
  return Array.from({ length: count }, (_, i) => {
    const idx = String(i + 1).padStart(2, '0');
    return `/images/day-${day}/Design-Tip-Day-${day}_${idx}.png`;
  });
}

export const tipsData: Tip[] = [
  {
    day: 1,
    title: "Hierarchy",
    description: `Day 1/30: Hierarchy

You are making your audience confused...

When everything is the same size.
Everything demands attention.

Think about it like this:
You don't read a newspaper by giving equal attention to every word.

You scan the headline first.
Then the subheading.
Finally, the body text.

That's hierarchy.

Guide the eye. Create order. Make it effortless.

When you master hierarchy,
your designs don't just look better.
They communicate better.

Do you struggle knowing what to emphasize in your designs?

Day 1/30 done, 29 more to go.
Follow Nilaksh Thakur for more.

P.S. Hierarchy isn't about making everything big,
it's about making the right things stand out.`,
    images: buildImagePaths(1, 6),
  },
  {
    day: 2,
    title: "Contrast",
    description: `Day 2/30: Contrast

Your audience can't see your design…

It's not just about looking good.
It's about being seen first.

Our brain processes high-contrast designs faster.
That's the difference between a scroll and a stop.

➤ Contrast creates hierarchy.
➤ It tells people where to look first.
➤ It guides their eyes & makes your message visible.

Think about every design that made you stop scrolling,
High contrast. Bold choices. Impossible to miss.

Your content might be brilliant.
But if people can't see it clearly, it doesn't matter.

So stop making your designs whisper.
Make them scream.

Use contrast to guide the eye.
Use contrast to grab their attention.
Use contrast to make your message stick.

Does your current design pass the contrast test?

Day 2/30 done, 28 more to go.
Follow Nilaksh Thakur for more.

P.S. Low contrast makes your design invisible,
use bold contrast to demand attention and be seen.`,
    images: buildImagePaths(2, 7),
  },
  {
    day: 3,
    title: "Alignment",
    description: `Day 3/30: Alignment

Your design looks messy...

Not because of bad colors or wrong fonts.
It's the alignment.

When elements float randomly on your design,
viewers feel it.

Their brain screams: "Something's off here."
And they scroll past your work.

Alignment isn't about adding things.
It's about organizing what's already there.

Start simple: ↴
➤ Pick one edge to align your text.
➤ Stack elements along that invisible line.

That's it.

Your viewers might not know what changed.
But they'll feel it.

This isn't about being perfect. It's about being intentional.

Does your current design have a clear alignment system?

Day 3/30 done, 27 more to go.
Follow Nilaksh Thakur for more.

P.S. Alignment is the difference between looking like a designer and being one.`,
    images: buildImagePaths(3, 6),
  },
  {
    day: 4,
    title: "Space",
    description: `Day 4/30: Space

Empty space isn't wasted space...
It's the design itself.

Space creates focus.
Space builds hierarchy.
Space makes people notice what actually matters.

My simple rule: ↴
Delete everything that's not essential.

Let content breathe.
Give your message room to land.

Your design doesn't need more.
It needs less, done better.

Have you been filling every corner of your designs?

Day 4/30 done, 26 more to go.
Follow Nilaksh Thakur for more.

P.S. The best designs aren't about what you add,
they're about what you remove.`,
    images: buildImagePaths(4, 6),
  },
  {
    day: 5,
    title: "Proximity",
    description: `Day 5/30: Proximity

Distance creates meaning...

When things are far apart,
your brain assumes they're unrelated.

When they're close together, it knows they belong.

Proximity = Relationship.

Your viewers shouldn't work hard to understand your design.
Make it effortless for them.

➤ Group related elements together.
➤ Create visual families.
➤ Make chaos clear.

Things that belong together should sit together.

Does your current design make people work too hard to understand it?

Day 5/30 done, 25 more to go.
Follow Nilaksh Thakur for more.

P.S. The best designs guide your eye naturally,
not force it to search.`,
    images: buildImagePaths(5, 6),
  },
  {
    day: 6,
    title: "Emphasis",
    description: `Day 6/30: Emphasis

Your audience doesn't need everything highlighted.
They need a clear path to follow.

When everything screams, nothing is heard.

Your design doesn't need more volume.
It needs more silence.

The quiet parts make the loud parts powerful.

The fix is simple: ↴
Emphasize less.

Selective emphasis = More impact.
Scarcity creates value.

➤ Guide their eyes.
➤ Make intentional choices.
➤ Let your key message shine.

Do you struggle with knowing what to emphasise?

Day 6/30 done, 24 more to go.
Follow Nilaksh Thakur for more.

P.S. Emphasis is powerful only when it's rare.`,
    images: buildImagePaths(6, 6),
  },
  {
    day: 7,
    title: "The Grid",
    description: `Day 7/30: The Grid

Your designs look "almost there"...
But you can't figure out why.

Let me guess: ↴
You're eyeballing everything.

Professional designers don't work like this.
They build on structure.
They use grids.

Think of it like building a house:
You don't just stack bricks where they "feel good."

You need a foundation.
A framework.
A plan.

That's what grids do for design.

The grid isn't boring.
The grid gives us freedom.

➤ Freedom from self-doubt.
➤ Freedom from endless tweaking.
➤ Freedom to focus on what matters.

Do you use grids in your designs?

Day 7/30 done, 23 more to go.
Follow Nilaksh Thakur for more.

P.S. Structure isn't boring,
structure is what makes you look professional.`,
    images: buildImagePaths(7, 6),
  },
  {
    day: 8,
    title: "Rule Of Thirds",
    description: `Day 8/30: Rule Of Thirds

Instead of placing everything dead center...
Start positioning elements at the intersections.

Think of your canvas divided into 9 equal parts.

Those intersection points?
That's where the magic happens.

Your eye naturally gravitates to these points.
It creates tension, movement, and interest.

Your subject doesn't need to sit in the middle to matter.
Give it space to pull the viewer in.
Position it with intention.

That's the difference between designs people scroll past and designs people remember.

Do you still center everything in your designs?

Day 8/30 done, 22 more to go.
Follow Nilaksh Thakur for more.

P.S. Breaking the center rule isn't about chaos,
it's about creating designs people actually remember.`,
    images: buildImagePaths(8, 6),
  },
  {
    day: 9,
    title: "Rhythm",
    description: `Day 9/30: Rhythm

Repetition isn't boring…
it's comforting.

Your brain loves patterns.

Like when you walk into your home, you don't spend
energy remembering where the light switch is.
You just flip it.

That's muscle memory.
That's comfort.
That's rhythm.

Build a rhythm your audience can follow.
Same placement.
Same structure.
Same flow.

Not because you're lazy.
Because you respect their attention.

Do your designs follow a consistent pattern?

Day 9/30 done, 21 more to go.
Follow Nilaksh Thakur for more.

P.S. Surprise keeps people guessing,
rhythm keeps them listening.`,
    images: buildImagePaths(9, 6),
  },
  {
    day: 10,
    title: "Color Psychology",
    description: `Day 10/30: Color Psychology

Are your colors saying what you think?

Colors don't just look pretty.
➤ They speak.
➤ They persuade.
➤ They sell.

Random colors = mixed messages.
Strategic colors = clear communication.

Your audience feels this subconsciously.

Before they read a single word...
Your colors already set the mood.

Don't just pick what looks good.
Pick what speaks to your audience.

Because your design isn't just visual.
↳ It's a conversation.

Do your colors match your message?

Day 10/30 done, 20 more to go.
Follow Nilaksh Thakur for more.

P.S. Your colors are already talking
make sure they're telling your story, not someone else's.`,
    images: buildImagePaths(10, 6),
  },
  {
    day: 11,
    title: "Color Temperature",
    description: `Day 11/30: Color Temperature

Your eye doesn't just see colors...
It feels them.

Color has temperature.
Warm colors advance toward you.
Cool colors moves away from you.

Think about nature for a second: ↴
Fire feels close (warm reds, oranges).
The sky feels distant (cool blues).

It's how our eyes naturally perceive the world.

➤ Temperature creates depth.
➤ Depth creates impact.
➤ Impact creates results.

Do you pay attention to color temperature in your work?

Day 11/30 done, 19 more to go.
Follow Nilaksh Thakur for more.

P.S. The most powerful design principles are often
the ones hiding in plain sight.`,
    images: buildImagePaths(11, 6),
  },
  {
    day: 12,
    title: "Visual Tension",
    description: `Day 12/30: Visual Tension

Perfect balance isn't always perfect...
It's predictable. Safe.
Forgettable.

You need to create a strategic imbalance.
Add controlled tension.

Think of it like this: ↴
➤ Random = Messy
➤ Strategic = Magnetic

Visual tension is about making choices.
➤ Where do you want the eye to go?
➤ What do you want to emphasize?
➤ How do you create movement?

Strategic imbalance guides the viewer's eye through your design.

The goal isn't to be messy.
It's to be intentional.

Do your favourite designs feel perfectly balanced?

Day 12/30 done, 18 more to go.
Follow Nilaksh Thakur for more.

P.S. Strategic imbalance isn't breaking the rules,
it's understanding which ones to break.`,
    images: buildImagePaths(12, 6),
  },
  {
    day: 13,
    title: "Framing",
    description: `Day 13/30 - Framing

Your designs has no spotlight...

Imagine walking into a theater.
The stage is lit, props are set, actors are ready.

But there's no spotlight.
Where do you look?

That's what happens without framing in design.
Your viewer sees everything...
But notices nothing.

Frames change that.
They don't just decorate.
They direct.

They whisper to your audience: ↴
"This matters most."

Framing creates focus.
Focus drives action.

Are you using frames to create focus in your designs?

Day 13/30 done, 17 more to go.
Follow Nilaksh Thakur for more.

P.S. A frame isn't a cage,
it's a spotlight that makes your content shine.`,
    images: buildImagePaths(13, 6),
  },
  {
    day: 14,
    title: "Scale",
    description: `Day 14/30: Scale

Are you still setting size on instincts?
You need a better solution.

Stop picking random numbers.
Start using nature's math.

⟴ The Golden Ratio.

When you use random sizes: ↴
Your eye sees disconnection.
Your design looks amateur.

The solution is simpler than you think: ↴
➤ Take any size in your design.
➤ Multiply it by 1.618.
➤ That's your next perfect size.

Harmonious. Related. Professional.

Your designs will stop feeling random.
They'll start feeling intentional.

Do your text sizes feel random right now?

Day 14/30 done, 16 more to go.
Follow Nilaksh Thakur for more.

P.S. Perfect design isn't about guessing,
it's about knowing the math that makes it work.`,
    images: buildImagePaths(14, 6),
  },
  {
    day: 15,
    title: "Texture",
    description: `Day 15/30: Texture

Your designs look fake…

It's too perfect without any imperfections.
But humans don't connect with perfection.
We connect with authenticity.

That slight imperfection that says:
"A person made this."
Too clean = too cold.
Too perfect = too fake.

Smooth isn't always better.
Your audience craves the human touch.

Add texture.
Add realism to your design.

Do you feel more drawn to designs with texture?

Day 15/30 done, 15 more to go.
Follow Nilaksh Thakur for more.

P.S. Your audience doesn't want flawless,
they want real.`,
    images: buildImagePaths(15, 6),
  },
  {
    day: 16,
    title: "KISS Principle",
    description: `Day 16/30: KISS Principle

More options ≠ better results.

Your audience has limited attention.
Your design has limited space.

But your message needs unlimited clarity.

Delete what doesn't serve your purpose.
Every extra word is a distraction.
Every extra element dilutes your impact.
Every extra option creates confusion.

Keep it simple.

That's what separates amateur work from professional work.

Every time you add something, ask yourself:
"Does this serve my core message?"

If the answer is no, delete it.

Pick one thing. Say it clearly.
Watch it work.

Do you say no to extra elements in your designs?

Day 16/30 done, 14 more to go.
Follow Nilaksh Thakur for more.

P.S. The hardest part of design isn't adding,
it's having the courage to delete.`,
    images: buildImagePaths(16, 6),
  },
  {
    day: 17,
    title: "Repetition",
    description: `Day 17/30: Repetition

Are you switching up your style…
to keep things fresh.

But fresh isn't memorable.
Repetition is.

Think about it...
You recognise McDonald's golden arches from a mile away.
You know it's Apple before you even see the logo.

That's not luck.
That's strategic repetition.

People don't remember individual designs.
They remember patterns.

People recognise my posts with my: ↴
➤ Minimal & structured layout.
➤ Monochromatic style.
➤ Typographic design.

That's the power of repetition.

Build your pattern.
Own your signature.
Become the brand people recognise instantly.

What do people recognise your brand from?

Day 17/30 done, 13 more to go.
Follow Nilaksh Thakur for more.

P.S. Repetition isn't about being boring,
it's about being unforgettable.`,
    images: buildImagePaths(17, 6),
  },
  {
    day: 18,
    title: "Visual Flow",
    description: `Day 18/30: Visual Flow

Your designs are confusing the viewers if…
they don't answer one simple question:
Where do I look next?

Because a confused visitor won't explore your design.
They'll close the tab.

Think about it:
You walk into a store.
No signs. No aisles. No clear path.

What do you do?
You walk out.

The same happens with your design.

Without flow, the eye enters and stops.
No direction. No journey. Just chaos.

That's where visual flow comes in.

From headline → through context → to button.
Intentional. Deliberate. Smooth.

Your visitor shouldn't think about where to look.
They should just... flow.

Does your design guide visitors or confuse them?

Day 18/30 done, 12 more to go.
Follow Nilaksh Thakur for more.

P.S. The best designs don't make visitors think,
they make them move.`,
    images: buildImagePaths(18, 6),
  },
  {
    day: 19,
    title: "Layering",
    description: `Day 19/30: Layering

Does your design feel cheap?

It is because your design is flat.
You need to add layers to your design.

Layers transform flat designs into
visual experiences.

Subtle shadows.
Overlapping elements just slightly.
Playing with transparency and depth.

That's layering.

It's not about making things complicated.
It's about adding sophistication through dimension.

Modern design demands this depth.

Flat can work sometimes.
But layers feel premium.

Do you add layers to your designs?

Day 19/30 done, 11 more to go.
Follow Nilaksh Thakur for more.

P.S. Depth doesn't mean 3D,
it means designing with intention at every level.`,
    images: buildImagePaths(19, 6),
  },
  {
    day: 20,
    title: "Cropping",
    description: `Day 20/30: Cropping

Empty space is great. But…
it's not always the answer.

Sometimes you need to get closer.
Much closer.

➤ A tight crop on someone's eyes tells a story.
➤ A zoomed-in product shot feels premium.
➤ A hand cropped at the edge creates mystery.

Tight crops create:
➤ Focus
➤ Intensity
➤ Impact
➤ Boldness
➤ Drama

Bold crops create bold designs.
Tight framing = impact.

Your design doesn't need everything.
It needs the right thing.

Do you use cropping in your work?

Day 20/30 done, 10 more to go.
Follow Nilaksh Thakur for more.

P.S. What you remove is just as powerful as what you keep.`,
    images: buildImagePaths(20, 6),
  },
  {
    day: 21,
    title: `The "So What?" Test`,
    description: `Day 21/30: The "So What?" Test

Are you only talking about yourself?

People only want to hear about your journey
when there's something in it for them.
Something to learn, try or avoid.

Make it about the viewer
if you want them to take notice.

❌ "4+ years of experience"
✅ "We've solved your exact problem 100 times"

❌ "Fast shipping available"
✅ "Get it tomorrow, not next week"

❌ "24/7 support team"
✅ "Help when you need it, not business hours"

See the difference?

One talks about you.
The other talks about them.

Change features into outcomes.
Make it about their success, not your services.

When you stop talking about yourself and
start talking about their transformation...
That's when people pay attention.

Do you read posts that are too self-centred?

Day 21/30 done, 09 more to go.
Follow Nilaksh Thakur for more.

P.S. Stop talking about you. Start talking about them.`,
    images: buildImagePaths(21, 6),
  },
  {
    day: 22,
    title: "Von Restorff Effect",
    description: `Day 22/30: Von Restorff Effect

Being different has its benefits...

Your brain doesn't process sameness.
It scans right past it.

This is called the Von Restorff Effect.

Think about your last scroll through LinkedIn.

You're scrolling on autopilot.
Scanning. Skipping. Forgetting.

Then suddenly...
One post breaks the pattern.
That's the one you remember.

Your brain is lazy.
It ignores what looks the same.
So give it something to notice.

Have you noticed this in your own content?

Day 22/30 done, 08 more to go.
Follow Nilaksh Thakur for more.

P.S. If everything blends in, nothing grabs attention.`,
    images: buildImagePaths(22, 6),
  },
  {
    day: 23,
    title: "Trust Your Instincts",
    description: `Day 23/30: Trust Your Instincts

Your design checks every box but still feels... off?

You followed every design rule,
but if it doesn't feel right...

It's probably not.

You need to trust your instincts.

Rules get you 80% there.
Instinct gets you the remaining 20%.

That 20%?
That's the difference between
good and unforgettable.

Think of it like cooking:
➤ Rules tell you the recipe.
➤ Intuition tells you when to add more salt.

So when do you trust your gut?
When everything checks out technically but you still hesitate.

That discomfort?
That's your creative eye speaking.
Don't ignore it.

Do you listen to your gut even when the data says otherwise?

Day 23/30 done, 07 more to go.
Follow Nilaksh Thakur for more.

P.S. Sometimes the best design decision is the one you can't explain.`,
    images: buildImagePaths(23, 6),
  },
  {
    day: 24,
    title: "Anchoring Bias",
    description: `Day 24/30: Anchoring Bias

Your price is not high…
You are not anchoring it correctly.

People compare rather than just see the price.

The first number becomes your reference point.
Everything else is judged against it.

Think about it: ↴
➤ A ₹2,000 shirt feels expensive.
➤ But next to a ₹10,000 jacket?
It's a steal.

Same shirt. Different anchor.
Different perception.

This is why smart businesses always show you the premium option first.

Ever noticed yourself falling for this?

Day 24/30 done, 06 more to go.
Follow Nilaksh Thakur for more.

P.S. The first number you see isn't random,
it's strategic.`,
    images: buildImagePaths(24, 8),
  },
  {
    day: 25,
    title: "Aesthetic Usability Effect",
    description: `Day 25/30: Aesthetic Usability Effect

Your design isn't just about looks.
It's about perception.

➤ Beautiful design = positive emotions.
➤ Positive emotions = forgiving users.
➤ Forgiving users = better experience.

The opposite?
Ugly design creates a negative bias that users can't shake off.

They'll blame your "bad design" for everything.
Even when the real issue is elsewhere.

Beauty creates a bias.
That bias shapes the entire user experience.

Here's what you should do: ↴
➤ Invest in visual design early.
➤ Make your interface clean and modern.
➤ Create a positive first impression.

Your product could be revolutionary.

But if it looks bad?
No one will stick around to find out.

Have you ever judged a product by its looks?

Day 25/30 done, 05 more to go.
Follow Nilaksh Thakur for more.

P.S. Beauty isn't just decoration,
it's perception that drives experience.`,
    images: buildImagePaths(25, 8),
  },
  {
    day: 26,
    title: "Social Proof",
    description: `Day 26/30 - Social Proof

Your perfect product gets zero sales because…
You are missing proof.

People landed on your page, but they saw: ↴
➤ No testimonials
➤ No reviews
➤ No proof

Their first thought?
"Is anyone even using this thing?"

And then they leave.

You don't book the restaurant with zero reviews right?

Show people are already here
and they are missing out.

That's why I added Recommendations on my LinkedIn profile.

It helps viewers be more secure about their choice and build trust.

Do you have proof on your profile?

Day 26/30 done, 04 more to go.
Follow Nilaksh Thakur for more.

P.S. People trust crowds, not empty promises.
Show them who's already winning with you.`,
    images: buildImagePaths(26, 6),
  },
  {
    day: 27,
    title: "Scarcity Effect",
    description: `Day 27/30: Scarcity Effect

Have you bought things in limited-time offers?
It is because of the Scarcity Effect.

When something is always there,
our brain says: "No rush. I can do it later."

When something is limited, our brain panics:
"I might miss this. Act now."

We fear losing an opportunity more than we desire gaining it.

Here's the thing though, it must be real.
Fake scarcity kills trust: ↴
"Last day sale" that repeats every week?
People stop believing.

"Only 5 left" when you have 500?
They feel manipulated.

Real scarcity works because it's honest.
So use it effectively & honestly.

Have you ever missed something because you waited too long?

Day 27/30 done, 03 more to go.
Follow Nilaksh Thakur for more.

P.S. When it's always available, nobody acts.
When it's limited, everybody acts.`,
    images: buildImagePaths(27, 6),
  },
  {
    day: 28,
    title: "Reciprocity",
    description: `Day 28/30: Reciprocity

Enter your email to continue...
And just like that, viewer gone.

The problem?
You demanded something before giving something.
Your audience doesn't owe you anything.

Give first. Ask later.

Reciprocity isn't a hack.
It's human nature.

When someone helps you...
You want to help them back.

That's why when you comment on other's post,
they comment on yours as well.

Stop asking "What can I get from them?"
Start asking "What can I give to them?"

The more you give, the more you'll receive.

Do you trust brands more when they give value upfront?

Day 28/30 done, 02 more to go.
Follow Nilaksh Thakur for more.

P.S. People don't reciprocate demands,
they reciprocate generosity.`,
    images: buildImagePaths(28, 6),
  },
  {
    day: 29,
    title: "The Peak-End Rule",
    description: `Day 29/30: The Peak-End Rule

How many posts in my series do you remember?
Maybe a couple...

That's because people don't remember everything.
They remember two moments:
The peak and the end.

Everything else fades.
Check my posts again to remember them.

You can't change people,
but you can make it easy for them.

Stop chasing perfection.
Start designing highlights.

One moment that makes them say "wow".
An ending that feels satisfying.

That's all it takes to stay remembered.

Do you design moments people remember?

Day 29/30 done, 01 more to go.
Follow Nilaksh Thakur for more.

P.S. People don't remember the whole journey,
 they remember how it peaked and how it ended.`,
    images: buildImagePaths(29, 6),
  },
  {
    day: 30,
    title: "The Series End",
    description: `Day 30/30: The Series End

30 principles in 30 days…
Have you used any of them?

Most people: ↴
Thought "great series" and moved on.
Saved it for later.
Scrolled past.

Don't be most people.

Because information is everywhere.
Implementation?
That's rare.

Here's my challenge to you: ↴
➤ Go back through the series.
➤ Pick any 3 principles that you liked.
➤ Use them in your next design.

Make these principles yours.

I didn't post for 30 days straight so you could just read and forget.
I posted so you could transform your design approach.

Are you ready to stop learning and start doing?

Day 30/30 done, 00 more to go.
Follow Nilaksh Thakur for more.

P.S. 30 days of learning means nothing without 1 day of action.`,
    images: ["/images/day-30/Design-Tip-Day-30.png"],
  },
];
