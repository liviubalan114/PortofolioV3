---
title: "You Are a Beast"
description: "An interactive story website for MoMu about Walter Van Beirendonck, where you find the right designer and build yourself a new skin."
date: "2026-01-01"
tags: ["Visual Design", "Interaction Design", "Coding"]
cover: "../../assets/projects/you-are-a-beast/cover.png"
coverAlt: "Website hero for MoMu: a portrait of Walter with a painted purple hat and yellow moustache, next to the title You are a BEAST in a skin"
year: "2025"
role: "Concept, visual design & code"
team: "Solo"
duration: "3 weeks"
tools: ["Figma", "Photoshop", "HTML/CSS", "JavaScript", "GSAP", "Vite"]
links:
  live: "https://liviubalan114.github.io/integration3/"
  github: "https://github.com/liviubalan114/integration3"
---

## Brief

MoMu, the fashion museum in Antwerp, wanted a series of online stories, each about a different Belgian designer, to get people curious enough to visit. Each of us had to tell one designer's story as an interactive one-page website. The interactions couldn't just be "click this and something happens". They had to be part of the story, teach you something and still be fun. The site also had to stay readable, fit MoMu's identity while still having a look of its own, and work on a phone.

## Process

### Choosing a collection

I picked Walter Van Beirendonck. I started by going through his collections, looking for one I could picture a website for, with enough symbolism behind it to tell a story. I was torn between three and went with *Lust Never Sleeps*, partly because I really liked the designs.

![Three Walter Van Beirendonck collections side by side: Lust Never Sleeps (masked men in patterned suits with canes and hats), Whabam (painted face masks and colourful jackets) and Fetish for Beauty (green and red masks and sculpted headpieces)](../../assets/projects/you-are-a-beast/Collection.jpg)

<p class="caption">The three collections I was choosing between: Lust Never Sleeps, Whabam and Fetish for Beauty.</p>

The collection is a face-off between masks: the painted masks of warriors in Papua New Guinea and voodoo priests in the Caribbean, against the leather masks worn in big-city fetish clubs.

### The story

That gave me the idea for the website. Everyone is a beast hiding in a skin. Over time the skin starts to melt and your impulses push through, so you need a new one. At MoMu, six pedestals wait, one for each of the Antwerp Six, and you have to find the designer who can make it. That's Walter. But the skin he makes doesn't hide the beast, it shows it, because for him clothes should represent the spirit of the wearer, not the body.

### The style

I wanted the style to be colourful and dull at the same time. Everything on the outside of the body, the skin you wear as a costume, is grey and dull. Everything inside is very colourful and monstrous: eyes, clocks, tentacles, anything I could think of that looks like a beast.

![Style board: a palette of red, cyan, purple and yellow, Helvetica Neue and Playfair Display, and references of glitchy, collaged and surreal websites and posters](../../assets/projects/you-are-a-beast/styleboard.jpg)

<p class="caption">The style board.</p>

I went through a lot of colour combinations for this project before landing on the final one. I tried the same screens in purple, in blue with red and green, in soft pastels, in bright pink and cyan, and even on a black background. Even my first colours on the website were pretty dull, and it took a lot of trying to get to the ones on the site now.

![The same two screens of the first version repeated five times in different colours: purple and blue, blue with red and green, pastel yellow and lilac, bright pink and cyan, and yellow on a black background](../../assets/projects/you-are-a-beast/Colors.jpg)

<p class="caption">Some of the colour versions I tried.</p>

![A grey man in a suit tearing open his shirt, with purple tentacles, eyes and a clock bursting out of his chest, next to the text: But slowly, over time, your beastly impulses begin pushing through](../../assets/projects/you-are-a-beast/site-octopus.jpg)

<p class="caption">Grey outside, colourful inside.</p>

### Making it a story

My first version was a website, but not really a story. It was mostly text with images next to it, something you just scroll through, and at some points it didn't even feel like it was about Walter. So I changed the layout and brought more of Walter into it, starting with his face on the very first screen.

![The first version of the website next to the final one. The first opens on a collage of a woman with a mouth and eyes cut in, with big purple waves. The final opens on Walter's portrait with a painted hat and moustache, adds Ask Walter next to the text, and swaps the purple wave for a dark red one](../../assets/projects/you-are-a-beast/OldvsNew.jpg)

<p class="caption">First version (left) and final (right).</p>

### The pedestals

The first interaction. Each of the six pedestals holds an object that stands for one of the Antwerp Six, with their title and a quote of theirs. The part of the story below stays greyed out until you choose the right one, Walter's.

<video src="/projects/you-are-a-beast/pedestals.mp4" poster="/projects/you-are-a-beast/pedestals.jpg" autoplay muted loop playsinline aria-label="Going through the pedestals of the Antwerp Six, each with an object, a title and a quote, until Walter's is chosen: Legend found, and his part of the story unlocks"></video>

<p class="caption">Six pedestals, one for each of the Antwerp Six.</p>

### Create your new skin

The main interaction is a dress-up game. You get a grey silhouette and a set of pieces to drag onto it, and each piece has a short description. Some of what you need is missing on purpose, like the shirt and the mask. The suit in this look was inspired by the painted war shields of Papua New Guinea, combined with an ordinary suit, so you get a normal suit and a shield, and both descriptions hint that they belong together. Drag one onto the other and they become the Walter suit. The mask works the same way: a voodoo mask and a leather fetish hood become the Walter mask. There are also a few near-misses, like a striped mask and a cane for the wrong hand.

I wanted the game to show what he was inspired by and how the outfit came together, so you learn how the clothes were made while you play.

<video src="/projects/you-are-a-beast/dress-up.mp4" poster="/projects/you-are-a-beast/dress-up.jpg" controls preload="metadata" playsinline aria-label="The dress-up game: dragging pieces onto the grey silhouette while Walter's note describes each one, combining the suit with the shield and the two masks, until the silhouette wears the full Walter look and Your new skin is made pops up"></video>

<p class="caption">Building the new skin.</p>

### Building it

I coded the whole site myself with Vite and GSAP: ScrollTrigger for the scroll animations through the story, and Draggable for the dress-up game, where two pieces fuse when you drop one close enough to the other.

### On a phone

Dragging pieces around a big box doesn't work on a small screen, so on a phone the pieces sit in a drawer you pull up, and you drag them from there onto the silhouette.

<div class="media-grid media-grid--screens">

![Mobile: the hero with Walter's portrait and the title You are a BEAST in a skin](../../assets/projects/you-are-a-beast/mobile-1.jpg)

![Mobile: the tentacle man and the text about your beastly impulses](../../assets/projects/you-are-a-beast/mobile-2.jpg)

![Mobile: one pedestal at a time, with arrows and dots to switch between the six designers](../../assets/projects/you-are-a-beast/mobile-3.jpg)

![Mobile: the Create your new skin game, with Walter's note above the grey silhouette](../../assets/projects/you-are-a-beast/mobile-4.jpg)

![Mobile: The New You, with the finished outfits side by side and a bar to scroll through all the possible skins](../../assets/projects/you-are-a-beast/mobile-5.jpg)

</div>

<p class="caption">The same story on a phone.</p>

## Result

<video src="/projects/you-are-a-beast/full.mp4" poster="/projects/you-are-a-beast/full.jpg" controls preload="metadata" playsinline aria-label="Walkthrough of the whole website: the story, the pedestals, the dress-up game, the New You runway and the ending, You are part of a tribe that dares to be seen"></video>

<p class="caption">The whole website, start to finish.</p>

![The New You: a runway of finished outfits collaged from the collection, each with a coloured shadow and splash in red, yellow, cyan or purple, under spotlights, with a bar to scroll through all the possible skins](../../assets/projects/you-are-a-beast/site-new-you.jpg)

<p class="caption">The end of the story: every beast in a new skin.</p>

It's not my favourite project. In the final hour I broke something and had to redo a lot of the code, so a few parts look slightly off. Still, I think the dress-up game fits the brief well: you learn how the outfit was made while you're playing with it.
