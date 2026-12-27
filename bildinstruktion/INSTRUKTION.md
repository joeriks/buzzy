# Bilder till Button Bonkers!, omgång 3: springa på riktigt

Det här är en instruktion till Antigravity. Figurerna finns redan och är godkända. Nu behövs fler bilder av dem, så att de springer mjukt och roligt i spelet i stället för att glida fram på en enda springbild. Spelet byggs på ett annat ställe. Uppgiften här är bara att ta fram bilderna.

## Förberedelse

Filerna ligger på GitHub. Kontrollera vad som redan finns i den här mappen och hämta bara det som saknas:

- Posguiden, till `referens/ref_spring.png`: https://raw.githubusercontent.com/joeriks/buzzy/claude/version-14/bildinstruktion/ref_spring.png
- Figurernas godkända bilder, till `bilder/`: https://raw.githubusercontent.com/joeriks/buzzy/claude/version-14/bilder/figur_rut.jpg och på samma sätt `figur_beep.jpg`, `figur_uffe.jpg`, `figur_nova.jpg`, `figur_gosta.jpg`, `figur_bubu.jpg`, `figur_klant.jpg`, `figur_micke.jpg` och `djur_struts_ny.jpg`

Tre figurer har bytt namn i spelet men behåller sina gamla filnamn: Pixel heter `nova`, Skrammel heter `klant` och Måns heter `micke`.

## Regler för hela arbetet

1. Använd det inbyggda verktyget för bildgenerering (Nano Banana). Rita inte bilderna med kod, SVG eller HTML.
2. Skicka prompten under varje bild ordagrant på engelska. Korta inte ned den.
3. Bifoga alltid de två referensbilder som står vid bilden, i den ordning de står. Figurens egen bild ska vara först.
4. Ange bildformatet 3:2 i verktygets inställning för bildformat och inte bara i texten.
5. Gör en bild i taget. Titta på resultatet mot kontrollistan. Är benen fel, använd rättningsprompten längre ned, högst två gånger per bild, eftersom kvoten är begränsad.
6. Spara den färdiga bilden i mappen `bilder` med det angivna filnamnet. Behåll filändelsen som verktyget gav (.png eller .jpg). Ändra inte storlek, beskär inte, ta inte bort bakgrunden och komprimera inte om.
7. Skriv inte över några bilder som redan finns, och ändra inga andra filer.

## Kontrollista

- Sex hela figurer i tre kolumner och två rader, utan att röra varandra eller kanten.
- Springbilder: sex olika benställningar. Jämför särskilt ruta 1 med 4, 2 med 5 och 3 med 6: benen ska ha bytt plats.
- Springbilder: i ruta 3 och 6 är båda fötterna i luften, i ruta 2 och 5 är kroppen som lägst.
- Alla sex tittar åt samma håll, åt höger. Strutsen springer åt vänster.
- Huvudet är lika stort i alla sex, och figuren är lik sin godkända bild.
- Bakgrunden är en enda jämn färg, grön eller magenta enligt prompten. Ingen mark, inga skuggor och inga fartstreck.
- Ingen text och inga siffror.

## Provspela varje springbild

Gör en liten film av varje springbild, så att det syns om springet fungerar: dela en kopia av bilden i sex lika stora rutor (tre kolumner, två rader), spela rutorna i ordningen 1 till 6 i en slinga med 12 rutor per sekund och spara den som `prov/spring_rut.gif`, `prov/spring_beep.gif` och så vidare. Till filmen får kod användas. Originalet i `bilder` ska vara orört.

## Rättningsprompt, när benen är fel

Bifoga den nya bilden först och `referens/ref_spring.png` som nummer två. Byt ut siffran mot den ruta som är fel.

```text
Edit the first attached image. Change only the legs of figure number 4, counted left to right with the top row first, so that they match cell number 4 in the second attached image: the red leg is the near one, the blue leg is the far one. Keep everything else exactly as it is: the other five figures, the face, the clothes, the colours, the size, the position and the flat background.
```

## Ordning

Steg 1 är en provbild: gör bara `spring_rut`, visa bilden och filmen och vänta på godkännande. Steg 2 är resten, i den här ordningen. Springbilderna (1 till 9) är viktigast. De roliga bilderna (10 till 17) görs om kvoten räcker, och de kan komma senare.

| Nr | Filnamn | Vad | Referensbilder |
|---|---|---|---|
| 1 | `spring_rut` | Rut springer | `bilder/figur_rut`, `referens/ref_spring.png` |
| 2 | `spring_beep` | Beep springer | `bilder/figur_beep`, `referens/ref_spring.png` |
| 3 | `spring_uffe` | Uffe springer | `bilder/figur_uffe`, `referens/ref_spring.png` |
| 4 | `spring_nova` | Pixel springer | `bilder/figur_nova`, `referens/ref_spring.png` |
| 5 | `spring_gosta` | Gösta springer | `bilder/figur_gosta`, `referens/ref_spring.png` |
| 6 | `spring_bubu` | Bubu springer | `bilder/figur_bubu`, `referens/ref_spring.png` |
| 7 | `spring_klant` | Skrammel springer | `bilder/figur_klant`, `referens/ref_spring.png` |
| 8 | `spring_micke` | Måns springer | `bilder/figur_micke`, `referens/ref_spring.png` |
| 9 | `spring_struts` | Strutsen springer | `bilder/djur_struts_ny`, `referens/ref_spring.png` |
| 10 | `kul_rut` | Rut smyger, bromsar, snubblar och dansar | `bilder/figur_rut`, `bilder/spring_rut` |
| 11 | `kul_beep` | Beep smyger, bromsar, snubblar och dansar | `bilder/figur_beep`, `bilder/spring_beep` |
| 12 | `kul_uffe` | Uffe smyger, bromsar, snubblar och dansar | `bilder/figur_uffe`, `bilder/spring_uffe` |
| 13 | `kul_nova` | Pixel smyger, bromsar, snubblar och dansar | `bilder/figur_nova`, `bilder/spring_nova` |
| 14 | `kul_gosta` | Gösta smyger, bromsar, snubblar och dansar | `bilder/figur_gosta`, `bilder/spring_gosta` |
| 15 | `kul_bubu` | Bubu smyger, bromsar, snubblar och dansar | `bilder/figur_bubu`, `bilder/spring_bubu` |
| 16 | `kul_klant` | Skrammel smyger, bromsar, snubblar och dansar | `bilder/figur_klant`, `bilder/spring_klant` |
| 17 | `kul_micke` | Måns smyger, bromsar, snubblar och dansar | `bilder/figur_micke`, `bilder/spring_micke` |

Alla bilder har formatet 3:2.

## Prompter

### 1. spring_rut (Rut springer)

Spara som: `bilder/spring_rut` · Format: 3:2 · Referens: `bilder/figur_rut`, `referens/ref_spring.png`

```text
Animation sprite sheet, landscape 3:2, showing the SAME character six times in a tidy grid of 3 columns and 2 rows. The six drawings are the six frames of ONE running cycle, to be played as a loop: top row frames 1, 2, 3 from left to right, bottom row frames 4, 5, 6 from left to right.

Character: Rut, an elderly rock musician with lilac hair in a messy bun, pink star-shaped sunglasses, a black leather jacket, black trousers, black and white sneakers and a red electric guitar worn on her back in its strap. The first attached image is the approved character sheet. Keep the design, proportions, colours, clothes and level of detail exactly as there. The running figure at the bottom right of that sheet shows the direction and the look.

The second attached image is a pose guide only. It shows the leg and arm position for each of the six frames: the red limbs are the ones nearest the viewer, the blue limbs are the far ones. Follow the leg positions exactly, cell by cell. Do not copy the guide's colours, its round head, its pointed nose or its grey ground lines.

The character runs to the RIGHT in side view in all six frames, on the spot, leaning slightly forward:
1. Contact: the near leg stretched forward, heel just touching the ground. The far leg stretched out behind, toes leaving the ground.
2. Squash: all weight on the near leg, knee deeply bent under the body, foot flat. The far foot is lifted behind. The body is at its LOWEST and slightly squashed.
3. Flight: pushed off, the near leg stretched out behind, the far knee lifted high in front. BOTH feet are off the ground. The body is at its HIGHEST and slightly stretched.
4. Contact with the legs swapped: the FAR leg stretched forward, heel just touching the ground. The NEAR leg stretched out behind.
5. Squash with the legs swapped: all weight on the FAR leg, knee deeply bent. The NEAR foot is lifted behind. The body is low again.
6. Flight with the legs swapped: the FAR leg stretched out behind, the NEAR knee lifted high in front. Both feet are off the ground. The body is high again.
The arms or wings swing opposite to the legs, unless something else is said below. The far leg is drawn slightly darker than the near leg, so that they can be told apart.

Funny details, small movements that make the run come alive:
- The bun and the loose strands of hair are thrown upwards in frames 3 and 6 and squashed flat in frames 2 and 5.
- The star sunglasses hop a little way off her nose in frames 3 and 6 and sit crooked in frames 2 and 5.
- The guitar swings on her back: neck pointing up in frames 2 and 5, neck pointing backwards in frames 3 and 6.
- Big rebellious grin, and in frame 6 she sticks her tongue out.

It must be six clearly DIFFERENT leg positions. Never draw the same leg position twice. The head, the body, the clothes, the colours and the drawing size are identical in all six: copy the same drawing and move only legs, arms and the details listed. Do not make any figure bigger or smaller to fill its cell. Every figure shows the full body from top to toe, in the middle of its own cell, about three quarters of the cell height, with empty space on all sides, never touching another figure or the image edge. The figures in a row share the same invisible ground line: feet touch it in frames 1, 2, 4 and 5, and hang above it in frames 3 and 6.

Style: Exactly the same detailed pixel art style as the first attached image: same pixel size, same dark plum outline, same soft pixel shading with light from the upper left, same warm, slightly humorous look for the whole family. Crisp visible pixels, no blur, no motion blur, not 3D, not vector.

Background: The entire background is one single perfectly flat green colour, #00FF00, with no gradient, no floor, no shadow, no glow, no grid lines and no frames. Green is not used anywhere in the drawing itself.

No ground line, no shadows on the ground, no dust, no speed lines, no text, letters, numbers, labels, watermark, logo or extra characters.
```

### 2. spring_beep (Beep springer)

Spara som: `bilder/spring_beep` · Format: 3:2 · Referens: `bilder/figur_beep`, `referens/ref_spring.png`

```text
Animation sprite sheet, landscape 3:2, showing the SAME character six times in a tidy grid of 3 columns and 2 rows. The six drawings are the six frames of ONE running cycle, to be played as a loop: top row frames 1, 2, 3 from left to right, bottom row frames 4, 5, 6 from left to right.

Character: Beep, a friendly robot whose body is an old yellow and teal television set with two antennas, grey jointed arms and legs and yellow boots. The face is made of glowing cyan pixels on the dark screen. The body is turned three-quarters to the right so the screen is always visible. The first attached image is the approved character sheet. Keep the design, proportions, colours, clothes and level of detail exactly as there. The running figure at the bottom right of that sheet shows the direction and the look.

The second attached image is a pose guide only. It shows the leg and arm position for each of the six frames: the red limbs are the ones nearest the viewer, the blue limbs are the far ones. Follow the leg positions exactly, cell by cell. Do not copy the guide's colours, its round head, its pointed nose or its grey ground lines.

The character runs to the RIGHT in side view in all six frames, on the spot, leaning slightly forward:
1. Contact: the near leg stretched forward, heel just touching the ground. The far leg stretched out behind, toes leaving the ground.
2. Squash: all weight on the near leg, knee deeply bent under the body, foot flat. The far foot is lifted behind. The body is at its LOWEST and slightly squashed.
3. Flight: pushed off, the near leg stretched out behind, the far knee lifted high in front. BOTH feet are off the ground. The body is at its HIGHEST and slightly stretched.
4. Contact with the legs swapped: the FAR leg stretched forward, heel just touching the ground. The NEAR leg stretched out behind.
5. Squash with the legs swapped: all weight on the FAR leg, knee deeply bent. The NEAR foot is lifted behind. The body is low again.
6. Flight with the legs swapped: the FAR leg stretched out behind, the NEAR knee lifted high in front. Both feet are off the ground. The body is high again.
The arms or wings swing opposite to the legs, unless something else is said below. The far leg is drawn slightly darker than the near leg, so that they can be told apart.

Funny details, small movements that make the run come alive:
- Both antennas whip like rubber: bent backwards in frames 1 and 4, straight up in frames 3 and 6, bent forwards in frames 2 and 5.
- A small hatch on the back of the television pops open in frames 3 and 6 and a coiled metal spring pokes out. In the other frames the hatch is closed.
- The screen face: happy curved eyes in frames 1 and 4, eyes squeezed shut in frames 2 and 5, round excited eyes and open mouth in frames 3 and 6.

It must be six clearly DIFFERENT leg positions. Never draw the same leg position twice. The head, the body, the clothes, the colours and the drawing size are identical in all six: copy the same drawing and move only legs, arms and the details listed. Do not make any figure bigger or smaller to fill its cell. Every figure shows the full body from top to toe, in the middle of its own cell, about three quarters of the cell height, with empty space on all sides, never touching another figure or the image edge. The figures in a row share the same invisible ground line: feet touch it in frames 1, 2, 4 and 5, and hang above it in frames 3 and 6.

Style: Exactly the same detailed pixel art style as the first attached image: same pixel size, same dark plum outline, same soft pixel shading with light from the upper left, same warm, slightly humorous look for the whole family. Crisp visible pixels, no blur, no motion blur, not 3D, not vector.

Background: The entire background is one single perfectly flat magenta colour, #FF00FF, with no gradient, no floor, no shadow, no glow, no grid lines and no frames. Magenta is not used anywhere in the drawing itself.

No ground line, no shadows on the ground, no dust, no speed lines, no text, letters, numbers, labels, watermark, logo or extra characters.
```

### 3. spring_uffe (Uffe springer)

Spara som: `bilder/spring_uffe` · Format: 3:2 · Referens: `bilder/figur_uffe`, `referens/ref_spring.png`

```text
Animation sprite sheet, landscape 3:2, showing the SAME character six times in a tidy grid of 3 columns and 2 rows. The six drawings are the six frames of ONE running cycle, to be played as a loop: top row frames 1, 2, 3 from left to right, bottom row frames 4, 5, 6 from left to right.

Character: Uffe, a tired, dry-humoured brown owl with a cream chest, round black glasses, yellow eyes and a white coffee mug. He uses his wings as arms. The first attached image is the approved character sheet. Keep the design, proportions, colours, clothes and level of detail exactly as there. The running figure at the bottom right of that sheet shows the direction and the look.

The second attached image is a pose guide only. It shows the leg and arm position for each of the six frames: the red limbs are the ones nearest the viewer, the blue limbs are the far ones. Follow the leg positions exactly, cell by cell. Do not copy the guide's colours, its round head, its pointed nose or its grey ground lines.

The character runs to the RIGHT in side view in all six frames, on the spot, leaning slightly forward:
1. Contact: the near leg stretched forward, heel just touching the ground. The far leg stretched out behind, toes leaving the ground.
2. Squash: all weight on the near leg, knee deeply bent under the body, foot flat. The far foot is lifted behind. The body is at its LOWEST and slightly squashed.
3. Flight: pushed off, the near leg stretched out behind, the far knee lifted high in front. BOTH feet are off the ground. The body is at its HIGHEST and slightly stretched.
4. Contact with the legs swapped: the FAR leg stretched forward, heel just touching the ground. The NEAR leg stretched out behind.
5. Squash with the legs swapped: all weight on the FAR leg, knee deeply bent. The NEAR foot is lifted behind. The body is low again.
6. Flight with the legs swapped: the FAR leg stretched out behind, the NEAR knee lifted high in front. Both feet are off the ground. The body is high again.
The arms or wings swing opposite to the legs, unless something else is said below. The far leg is drawn slightly darker than the near leg, so that they can be told apart.

Funny details, small movements that make the run come alive:
- He carries the full coffee mug in the near wing, held out in front of him in all six frames, and tries not to spill. Only the far wing swings.
- The coffee: a wave leaning backwards in frames 1 and 4, level in frames 2 and 5, one single big drop hopping just above the mug in frames 3 and 6.
- The eyes stare at the mug: half-closed in frames 2 and 5, wide open with worry in frames 3 and 6.
- The glasses bounce slightly and the ear tufts flap.

It must be six clearly DIFFERENT leg positions. Never draw the same leg position twice. The head, the body, the clothes, the colours and the drawing size are identical in all six: copy the same drawing and move only legs, arms and the details listed. Do not make any figure bigger or smaller to fill its cell. Every figure shows the full body from top to toe, in the middle of its own cell, about three quarters of the cell height, with empty space on all sides, never touching another figure or the image edge. The figures in a row share the same invisible ground line: feet touch it in frames 1, 2, 4 and 5, and hang above it in frames 3 and 6.

Style: Exactly the same detailed pixel art style as the first attached image: same pixel size, same dark plum outline, same soft pixel shading with light from the upper left, same warm, slightly humorous look for the whole family. Crisp visible pixels, no blur, no motion blur, not 3D, not vector.

Background: The entire background is one single perfectly flat magenta colour, #FF00FF, with no gradient, no floor, no shadow, no glow, no grid lines and no frames. Magenta is not used anywhere in the drawing itself.

No ground line, no shadows on the ground, no dust, no speed lines, no text, letters, numbers, labels, watermark, logo or extra characters.
```

### 4. spring_nova (Pixel springer)

Spara som: `bilder/spring_nova` · Format: 3:2 · Referens: `bilder/figur_nova`, `referens/ref_spring.png`

```text
Animation sprite sheet, landscape 3:2, showing the SAME character six times in a tidy grid of 3 columns and 2 rows. The six drawings are the six frames of ONE running cycle, to be played as a loop: top row frames 1, 2, 3 from left to right, bottom row frames 4, 5, 6 from left to right.

Character: a cool young gamer with a silver helmet with one antenna fin, a glowing cyan visor that hides the eyes, a purple hoodie with cyan details, dark trousers and chunky grey and cyan shoes. The first attached image is the approved character sheet. Keep the design, proportions, colours, clothes and level of detail exactly as there. The running figure at the bottom right of that sheet shows the direction and the look.

The second attached image is a pose guide only. It shows the leg and arm position for each of the six frames: the red limbs are the ones nearest the viewer, the blue limbs are the far ones. Follow the leg positions exactly, cell by cell. Do not copy the guide's colours, its round head, its pointed nose or its grey ground lines.

The character runs to the RIGHT in side view in all six frames, on the spot, leaning slightly forward:
1. Contact: the near leg stretched forward, heel just touching the ground. The far leg stretched out behind, toes leaving the ground.
2. Squash: all weight on the near leg, knee deeply bent under the body, foot flat. The far foot is lifted behind. The body is at its LOWEST and slightly squashed.
3. Flight: pushed off, the near leg stretched out behind, the far knee lifted high in front. BOTH feet are off the ground. The body is at its HIGHEST and slightly stretched.
4. Contact with the legs swapped: the FAR leg stretched forward, heel just touching the ground. The NEAR leg stretched out behind.
5. Squash with the legs swapped: all weight on the FAR leg, knee deeply bent. The NEAR foot is lifted behind. The body is low again.
6. Flight with the legs swapped: the FAR leg stretched out behind, the NEAR knee lifted high in front. Both feet are off the ground. The body is high again.
The arms or wings swing opposite to the legs, unless something else is said below. The far leg is drawn slightly darker than the near leg, so that they can be told apart.

Funny details, small movements that make the run come alive:
- One long cyan shoelace has come undone on the near shoe and whips around like a tail.
- The hood on the back is thrown upwards in frames 3 and 6 and lies flat in frames 2 and 5.
- A tiny cyan jet flame shoots out under the pushing shoe in frames 3 and 6 only, close to the sole.
- Cool half-smile that turns into a big open grin in frames 3 and 6.

It must be six clearly DIFFERENT leg positions. Never draw the same leg position twice. The head, the body, the clothes, the colours and the drawing size are identical in all six: copy the same drawing and move only legs, arms and the details listed. Do not make any figure bigger or smaller to fill its cell. Every figure shows the full body from top to toe, in the middle of its own cell, about three quarters of the cell height, with empty space on all sides, never touching another figure or the image edge. The figures in a row share the same invisible ground line: feet touch it in frames 1, 2, 4 and 5, and hang above it in frames 3 and 6.

Style: Exactly the same detailed pixel art style as the first attached image: same pixel size, same dark plum outline, same soft pixel shading with light from the upper left, same warm, slightly humorous look for the whole family. Crisp visible pixels, no blur, no motion blur, not 3D, not vector.

Background: The entire background is one single perfectly flat green colour, #00FF00, with no gradient, no floor, no shadow, no glow, no grid lines and no frames. Green is not used anywhere in the drawing itself.

No ground line, no shadows on the ground, no dust, no speed lines, no text, letters, numbers, labels, watermark, logo or extra characters.
```

### 5. spring_gosta (Gösta springer)

Spara som: `bilder/spring_gosta` · Format: 3:2 · Referens: `bilder/figur_gosta`, `referens/ref_spring.png`

```text
Animation sprite sheet, landscape 3:2, showing the SAME character six times in a tidy grid of 3 columns and 2 rows. The six drawings are the six frames of ONE running cycle, to be played as a loop: top row frames 1, 2, 3 from left to right, bottom row frames 4, 5, 6 from left to right.

Character: Gösta, a grumpy white goose with a brown tweed flat cap, a red bow tie, orange beak and orange webbed feet. He is grumpy in a funny way and uses his wings as arms. The first attached image is the approved character sheet. Keep the design, proportions, colours, clothes and level of detail exactly as there. The running figure at the bottom right of that sheet shows the direction and the look.

The second attached image is a pose guide only. It shows the leg and arm position for each of the six frames: the red limbs are the ones nearest the viewer, the blue limbs are the far ones. Follow the leg positions exactly, cell by cell. Do not copy the guide's colours, its round head, its pointed nose or its grey ground lines.

The character runs to the RIGHT in side view in all six frames, on the spot, leaning slightly forward:
1. Contact: the near leg stretched forward, heel just touching the ground. The far leg stretched out behind, toes leaving the ground.
2. Squash: all weight on the near leg, knee deeply bent under the body, foot flat. The far foot is lifted behind. The body is at its LOWEST and slightly squashed.
3. Flight: pushed off, the near leg stretched out behind, the far knee lifted high in front. BOTH feet are off the ground. The body is at its HIGHEST and slightly stretched.
4. Contact with the legs swapped: the FAR leg stretched forward, heel just touching the ground. The NEAR leg stretched out behind.
5. Squash with the legs swapped: all weight on the FAR leg, knee deeply bent. The NEAR foot is lifted behind. The body is low again.
6. Flight with the legs swapped: the FAR leg stretched out behind, the NEAR knee lifted high in front. Both feet are off the ground. The body is high again.
The arms or wings swing opposite to the legs, unless something else is said below. The far leg is drawn slightly darker than the near leg, so that they can be told apart.

Funny details, small movements that make the run come alive:
- He holds the cap on his head with the far wing in all six frames. Only the near wing swings.
- The cap lifts a little from his head in frames 3 and 6, still under the wing, and is squashed down over his eyebrows in frames 2 and 5.
- The long neck works like a spring: stretched forward in frames 1 and 4, pulled in to a short S in frames 2 and 5, stretched up in frames 3 and 6.
- The beak is open in an angry honk in frames 1 and 4 and closed in the others. One loose white feather just behind the tail in frames 3 and 6.

It must be six clearly DIFFERENT leg positions. Never draw the same leg position twice. The head, the body, the clothes, the colours and the drawing size are identical in all six: copy the same drawing and move only legs, arms and the details listed. Do not make any figure bigger or smaller to fill its cell. Every figure shows the full body from top to toe, in the middle of its own cell, about three quarters of the cell height, with empty space on all sides, never touching another figure or the image edge. The figures in a row share the same invisible ground line: feet touch it in frames 1, 2, 4 and 5, and hang above it in frames 3 and 6.

Style: Exactly the same detailed pixel art style as the first attached image: same pixel size, same dark plum outline, same soft pixel shading with light from the upper left, same warm, slightly humorous look for the whole family. Crisp visible pixels, no blur, no motion blur, not 3D, not vector.

Background: The entire background is one single perfectly flat magenta colour, #FF00FF, with no gradient, no floor, no shadow, no glow, no grid lines and no frames. Magenta is not used anywhere in the drawing itself.

No ground line, no shadows on the ground, no dust, no speed lines, no text, letters, numbers, labels, watermark, logo or extra characters.
```

### 6. spring_bubu (Bubu springer)

Spara som: `bilder/spring_bubu` · Format: 3:2 · Referens: `bilder/figur_bubu`, `referens/ref_spring.png`

```text
Animation sprite sheet, landscape 3:2, showing the SAME character six times in a tidy grid of 3 columns and 2 rows. The six drawings are the six frames of ONE running cycle, to be played as a loop: top row frames 1, 2, 3 from left to right, bottom row frames 4, 5, 6 from left to right.

Character: Bubu, a happy, solid (not see-through) pale blue-white ghost with rosy cheeks, short arm-like sleeves, big yellow rubber boots and a small golden crown worn at an angle. The first attached image is the approved character sheet. Keep the design, proportions, colours, clothes and level of detail exactly as there. The running figure at the bottom right of that sheet shows the direction and the look.

The second attached image is a pose guide only. It shows the leg and arm position for each of the six frames: the red limbs are the ones nearest the viewer, the blue limbs are the far ones. Follow the leg positions exactly, cell by cell. Do not copy the guide's colours, its round head, its pointed nose or its grey ground lines.

The character runs to the RIGHT in side view in all six frames, on the spot, leaning slightly forward:
1. Contact: the near leg stretched forward, heel just touching the ground. The far leg stretched out behind, toes leaving the ground.
2. Squash: all weight on the near leg, knee deeply bent under the body, foot flat. The far foot is lifted behind. The body is at its LOWEST and slightly squashed.
3. Flight: pushed off, the near leg stretched out behind, the far knee lifted high in front. BOTH feet are off the ground. The body is at its HIGHEST and slightly stretched.
4. Contact with the legs swapped: the FAR leg stretched forward, heel just touching the ground. The NEAR leg stretched out behind.
5. Squash with the legs swapped: all weight on the FAR leg, knee deeply bent. The NEAR foot is lifted behind. The body is low again.
6. Flight with the legs swapped: the FAR leg stretched out behind, the NEAR knee lifted high in front. Both feet are off the ground. The body is high again.
The arms or wings swing opposite to the legs, unless something else is said below. The far leg is drawn slightly darker than the near leg, so that they can be told apart.

Funny details, small movements that make the run come alive:
- The golden crown bounces: clear off the head in frames 3 and 6 with a small gap below it, landing crooked over one eyebrow in frames 2 and 5.
- The sheet behaves like cloth: streaming out behind in frames 1 and 4, bunched up like a pudding in frames 2 and 5, lifted like a skirt in frames 3 and 6.
- The rubber boots are too big: the boot of the back leg is halfway off in frames 3 and 6.
- Delighted face, laughing out loud in frames 3 and 6.

It must be six clearly DIFFERENT leg positions. Never draw the same leg position twice. The head, the body, the clothes, the colours and the drawing size are identical in all six: copy the same drawing and move only legs, arms and the details listed. Do not make any figure bigger or smaller to fill its cell. Every figure shows the full body from top to toe, in the middle of its own cell, about three quarters of the cell height, with empty space on all sides, never touching another figure or the image edge. The figures in a row share the same invisible ground line: feet touch it in frames 1, 2, 4 and 5, and hang above it in frames 3 and 6.

Style: Exactly the same detailed pixel art style as the first attached image: same pixel size, same dark plum outline, same soft pixel shading with light from the upper left, same warm, slightly humorous look for the whole family. Crisp visible pixels, no blur, no motion blur, not 3D, not vector.

Background: The entire background is one single perfectly flat magenta colour, #FF00FF, with no gradient, no floor, no shadow, no glow, no grid lines and no frames. Magenta is not used anywhere in the drawing itself.

No ground line, no shadows on the ground, no dust, no speed lines, no text, letters, numbers, labels, watermark, logo or extra characters.
```

### 7. spring_klant (Skrammel springer)

Spara som: `bilder/spring_klant` · Format: 3:2 · Referens: `bilder/figur_klant`, `referens/ref_spring.png`

```text
Animation sprite sheet, landscape 3:2, showing the SAME character six times in a tidy grid of 3 columns and 2 rows. The six drawings are the six frames of ONE running cycle, to be played as a loop: top row frames 1, 2, 3 from left to right, bottom row frames 4, 5, 6 from left to right.

Character: a small, clumsy knight in silver armour with a big helmet, a red plume, two round white eyes in the dark helmet opening, a wooden toy sword in the belt and a small wooden shield on the back. There is no visible mouth: all feelings are shown with the eyes, the plume and the body. The first attached image is the approved character sheet. Keep the design, proportions, colours, clothes and level of detail exactly as there. The running figure at the bottom right of that sheet shows the direction and the look.

The second attached image is a pose guide only. It shows the leg and arm position for each of the six frames: the red limbs are the ones nearest the viewer, the blue limbs are the far ones. Follow the leg positions exactly, cell by cell. Do not copy the guide's colours, its round head, its pointed nose or its grey ground lines.

The character runs to the RIGHT in side view in all six frames, on the spot, leaning slightly forward:
1. Contact: the near leg stretched forward, heel just touching the ground. The far leg stretched out behind, toes leaving the ground.
2. Squash: all weight on the near leg, knee deeply bent under the body, foot flat. The far foot is lifted behind. The body is at its LOWEST and slightly squashed.
3. Flight: pushed off, the near leg stretched out behind, the far knee lifted high in front. BOTH feet are off the ground. The body is at its HIGHEST and slightly stretched.
4. Contact with the legs swapped: the FAR leg stretched forward, heel just touching the ground. The NEAR leg stretched out behind.
5. Squash with the legs swapped: all weight on the FAR leg, knee deeply bent. The NEAR foot is lifted behind. The body is low again.
6. Flight with the legs swapped: the FAR leg stretched out behind, the NEAR knee lifted high in front. Both feet are off the ground. The body is high again.
The arms or wings swing opposite to the legs, unless something else is said below. The far leg is drawn slightly darker than the near leg, so that they can be told apart.

Funny details, small movements that make the run come alive:
- The helmet is far too big and bounces: sunk down so that only the lower half of the eyes is visible in frames 2 and 5, lifted off the shoulders with a small gap in frames 3 and 6.
- The red plume whips: backwards in frames 1 and 4, flat in frames 2 and 5, straight up in frames 3 and 6.
- The shield on the back flaps, and the wooden sword in the belt swings between his legs.
- One small loose screw pops out near the shoulder in frames 3 and 6.

It must be six clearly DIFFERENT leg positions. Never draw the same leg position twice. The head, the body, the clothes, the colours and the drawing size are identical in all six: copy the same drawing and move only legs, arms and the details listed. Do not make any figure bigger or smaller to fill its cell. Every figure shows the full body from top to toe, in the middle of its own cell, about three quarters of the cell height, with empty space on all sides, never touching another figure or the image edge. The figures in a row share the same invisible ground line: feet touch it in frames 1, 2, 4 and 5, and hang above it in frames 3 and 6.

Style: Exactly the same detailed pixel art style as the first attached image: same pixel size, same dark plum outline, same soft pixel shading with light from the upper left, same warm, slightly humorous look for the whole family. Crisp visible pixels, no blur, no motion blur, not 3D, not vector.

Background: The entire background is one single perfectly flat green colour, #00FF00, with no gradient, no floor, no shadow, no glow, no grid lines and no frames. Green is not used anywhere in the drawing itself.

No ground line, no shadows on the ground, no dust, no speed lines, no text, letters, numbers, labels, watermark, logo or extra characters.
```

### 8. spring_micke (Måns springer)

Spara som: `bilder/spring_micke` · Format: 3:2 · Referens: `bilder/figur_micke`, `referens/ref_spring.png`

```text
Animation sprite sheet, landscape 3:2, showing the SAME character six times in a tidy grid of 3 columns and 2 rows. The six drawings are the six frames of ONE running cycle, to be played as a loop: top row frames 1, 2, 3 from left to right, bottom row frames 4, 5, 6 from left to right.

Character: a cheeky, self-satisfied white seagull with grey wings, black sunglasses, an orange beak and orange feet. He uses his wings as arms. The first attached image is the approved character sheet. Keep the design, proportions, colours, clothes and level of detail exactly as there. The running figure at the bottom right of that sheet shows the direction and the look.

The second attached image is a pose guide only. It shows the leg and arm position for each of the six frames: the red limbs are the ones nearest the viewer, the blue limbs are the far ones. Follow the leg positions exactly, cell by cell. Do not copy the guide's colours, its round head, its pointed nose or its grey ground lines.

The character runs to the RIGHT in side view in all six frames, on the spot, leaning slightly forward:
1. Contact: the near leg stretched forward, heel just touching the ground. The far leg stretched out behind, toes leaving the ground.
2. Squash: all weight on the near leg, knee deeply bent under the body, foot flat. The far foot is lifted behind. The body is at its LOWEST and slightly squashed.
3. Flight: pushed off, the near leg stretched out behind, the far knee lifted high in front. BOTH feet are off the ground. The body is at its HIGHEST and slightly stretched.
4. Contact with the legs swapped: the FAR leg stretched forward, heel just touching the ground. The NEAR leg stretched out behind.
5. Squash with the legs swapped: all weight on the FAR leg, knee deeply bent. The NEAR foot is lifted behind. The body is low again.
6. Flight with the legs swapped: the FAR leg stretched out behind, the NEAR knee lifted high in front. Both feet are off the ground. The body is high again.
The arms or wings swing opposite to the legs, unless something else is said below. The far leg is drawn slightly darker than the near leg, so that they can be told apart.

Funny details, small movements that make the run come alive:
- He is running away with stolen food: a small red and white striped paper cone of French fries, held tight against the chest with the far wing in all six frames. Only the near wing swings.
- One fry hops up just above the cone in frames 3 and 6 and is back in the cone in the other frames.
- One fry sticks out of the beak like a toothpick: pointing up in frames 3 and 6, pointing down in frames 2 and 5.
- The sunglasses bounce up in frames 3 and 6 so that one eyebrow and one cheeky eye show below them.

It must be six clearly DIFFERENT leg positions. Never draw the same leg position twice. The head, the body, the clothes, the colours and the drawing size are identical in all six: copy the same drawing and move only legs, arms and the details listed. Do not make any figure bigger or smaller to fill its cell. Every figure shows the full body from top to toe, in the middle of its own cell, about three quarters of the cell height, with empty space on all sides, never touching another figure or the image edge. The figures in a row share the same invisible ground line: feet touch it in frames 1, 2, 4 and 5, and hang above it in frames 3 and 6.

Style: Exactly the same detailed pixel art style as the first attached image: same pixel size, same dark plum outline, same soft pixel shading with light from the upper left, same warm, slightly humorous look for the whole family. Crisp visible pixels, no blur, no motion blur, not 3D, not vector.

Background: The entire background is one single perfectly flat magenta colour, #FF00FF, with no gradient, no floor, no shadow, no glow, no grid lines and no frames. Magenta is not used anywhere in the drawing itself.

No ground line, no shadows on the ground, no dust, no speed lines, no text, letters, numbers, labels, watermark, logo or extra characters.
```

### 9. spring_struts (Strutsen springer)

Spara som: `bilder/spring_struts` · Format: 3:2 · Referens: `bilder/djur_struts_ny`, `referens/ref_spring.png`

```text
Animation sprite sheet, landscape 3:2, showing the SAME ostrich six times in a tidy grid of 3 columns and 2 rows. The six drawings are the six frames of ONE running cycle, to be played as a loop: top row frames 1, 2, 3 from left to right, bottom row frames 4, 5, 6 from left to right.

Character: a large, funny, stern mother ostrich with teal blue body feathers, white and coral tail feathers, a long peach neck and long peach legs. The first attached image is the approved ostrich. Keep her design, proportions, colours and level of detail exactly as there.

The second attached image is a pose guide only. It shows the leg positions for the six frames, but the guide runs to the right and the ostrich runs to the LEFT, so mirror it. The red limbs are the ones nearest the viewer, the blue limbs are the far ones. Do not copy the guide's colours, its head, its arms or its grey ground lines.

She chases somebody to the LEFT in side view in all six frames, on the spot, leaning forward, with very long, comical strides:
1. Contact: the near leg stretched forward, heel just touching the ground. The far leg stretched out behind, toes leaving the ground.
2. Squash: all weight on the near leg, knee deeply bent under the body, foot flat. The far foot is lifted behind. The body is at its LOWEST and slightly squashed.
3. Flight: pushed off, the near leg stretched out behind, the far knee lifted high in front. BOTH feet are off the ground. The body is at its HIGHEST and slightly stretched.
4. Contact with the legs swapped: the FAR leg stretched forward, heel just touching the ground. The NEAR leg stretched out behind.
5. Squash with the legs swapped: all weight on the FAR leg, knee deeply bent. The NEAR foot is lifted behind. The body is low again.
6. Flight with the legs swapped: the FAR leg stretched out behind, the NEAR knee lifted high in front. Both feet are off the ground. The body is high again.
The far leg is drawn slightly darker than the near leg, so that they can be told apart.

Funny details, small movements that make the run come alive:
- The long neck works like a spring: shooting forward in frames 1 and 4, pulled back to an S in frames 2 and 5, stretched up in frames 3 and 6.
- She scolds while running: beak wide open in frames 1 and 4, shut tight in frames 2 and 5, half open in frames 3 and 6.
- The small wings flap angrily: down in frames 2 and 5, up in frames 3 and 6.
- The tail feathers bounce, and one loose coral feather hangs just behind the tail in frames 3 and 6.
- Indignant eyes that never leave the thief in front of her. Comical, not scary.

It must be six clearly DIFFERENT leg positions. Never draw the same leg position twice. The head, the body, the clothes, the colours and the drawing size are identical in all six: copy the same drawing and move only legs, neck, wings and the details listed. Do not make any figure bigger or smaller to fill its cell. Every figure shows the full body from top to toe, in the middle of its own cell, about three quarters of the cell height, with empty space on all sides, never touching another figure or the image edge. The figures in a row share the same invisible ground line: feet touch it in frames 1, 2, 4 and 5, and hang above it in frames 3 and 6.

Style: Exactly the same detailed pixel art style as the first attached image: same pixel size, same dark plum outline, same soft pixel shading with light from the upper left, same warm, slightly humorous look for the whole family. Crisp visible pixels, no blur, no motion blur, not 3D, not vector.

Background: The entire background is one single perfectly flat green colour, #00FF00, with no gradient, no floor, no shadow, no glow, no grid lines and no frames. Green is not used anywhere in the drawing itself.

No ground line, no shadows on the ground, no dust, no speed lines, no text, letters, numbers, labels, watermark, logo or extra characters.
```

### 10. kul_rut (Rut smyger, bromsar, snubblar och dansar)

Spara som: `bilder/kul_rut` · Format: 3:2 · Referens: `bilder/figur_rut`, `bilder/spring_rut`

```text
Character sprite sheet, landscape 3:2, showing the SAME character six times in a tidy grid of 3 columns and 2 rows.

Character: Rut, an elderly rock musician with lilac hair in a messy bun, pink star-shaped sunglasses, a black leather jacket, black trousers, black and white sneakers and a red electric guitar worn on her back in its strap. The first attached image is the approved character sheet. Keep the design, proportions, colours, clothes and level of detail exactly as there, and only change pose and expression. The second attached image shows the same character running and is there for the same reason: same character, same size.

Top row, left to right. In these three the character is seen from the side and faces RIGHT:
1. Sneaking on tiptoe, near knee lifted very high, one finger on her lips, looking sideways over the sunglasses.
2. The next sneaking step: the other knee lifted very high, finger still on her lips.
3. Braking hard: leaning far back, both heels dug in, hair and sunglasses flying forward.
Bottom row, left to right. Number 4 faces RIGHT, numbers 5 and 6 face the viewer:
4. Tripping: falling forwards in the air, arms stretched out, mouth wide open, the guitar flipping up over her head.
5. Victory: leaning back on both knees and playing a wild guitar solo, tongue out.
6. Victory: same place, now standing with legs wide apart, one arm swung straight up after a big strum, hair flying.

The poses are big, clear and funny, easy to read when the figure is small. The size of the head and the body, the proportions, the clothes and the colours are identical in all six. Do not make any figure bigger or smaller to fill its cell. Every figure shows the full body from top to toe, in the middle of its own cell, about three quarters of the cell height when standing, with empty space on all sides, never touching another figure or the image edge. Loose objects stay close to the body, inside the same cell. The figures in a row share the same invisible ground line; only a falling figure is above it.

Style: Exactly the same detailed pixel art style as the first attached image: same pixel size, same dark plum outline, same soft pixel shading with light from the upper left, same warm, slightly humorous look for the whole family. Crisp visible pixels, no blur, no motion blur, not 3D, not vector.

Background: The entire background is one single perfectly flat green colour, #00FF00, with no gradient, no floor, no shadow, no glow, no grid lines and no frames. Green is not used anywhere in the drawing itself.

No ground line, no shadows on the ground, no dust, no speed lines, no text, letters, numbers, labels, watermark, logo or extra characters.
```

### 11. kul_beep (Beep smyger, bromsar, snubblar och dansar)

Spara som: `bilder/kul_beep` · Format: 3:2 · Referens: `bilder/figur_beep`, `bilder/spring_beep`

```text
Character sprite sheet, landscape 3:2, showing the SAME character six times in a tidy grid of 3 columns and 2 rows.

Character: Beep, a friendly robot whose body is an old yellow and teal television set with two antennas, grey jointed arms and legs and yellow boots. The face is made of glowing cyan pixels on the dark screen. The body is turned three-quarters to the right so the screen is always visible. The first attached image is the approved character sheet. Keep the design, proportions, colours, clothes and level of detail exactly as there, and only change pose and expression. The second attached image shows the same character running and is there for the same reason: same character, same size.

Top row, left to right. In these three the character is seen from the side and faces RIGHT:
1. Sneaking on tiptoe, near leg lifted very high, antennas folded down flat, screen dark except for two small eyes looking sideways.
2. The next sneaking step: the other leg lifted very high, the two small eyes looking the other way.
3. Braking hard: leaning far back, both boots dug in, antennas bent forward, screen shows two wide round eyes.
Bottom row, left to right. Number 4 faces RIGHT, numbers 5 and 6 face the viewer:
4. Tripping: falling forwards in the air, arms stretched out, screen shows two crosses as eyes and a wavy mouth, one spring popping out of the back hatch.
5. Victory robot dance: one forearm bent up, the other bent down, stiff, one boot lifted, screen shows one big pink heart.
6. Victory robot dance, mirrored: the arms have changed places, the other boot is lifted, screen shows happy closed eyes and a huge smile.

The poses are big, clear and funny, easy to read when the figure is small. The size of the head and the body, the proportions, the clothes and the colours are identical in all six. Do not make any figure bigger or smaller to fill its cell. Every figure shows the full body from top to toe, in the middle of its own cell, about three quarters of the cell height when standing, with empty space on all sides, never touching another figure or the image edge. Loose objects stay close to the body, inside the same cell. The figures in a row share the same invisible ground line; only a falling figure is above it.

Style: Exactly the same detailed pixel art style as the first attached image: same pixel size, same dark plum outline, same soft pixel shading with light from the upper left, same warm, slightly humorous look for the whole family. Crisp visible pixels, no blur, no motion blur, not 3D, not vector.

Background: The entire background is one single perfectly flat magenta colour, #FF00FF, with no gradient, no floor, no shadow, no glow, no grid lines and no frames. Magenta is not used anywhere in the drawing itself.

No ground line, no shadows on the ground, no dust, no speed lines, no text, letters, numbers, labels, watermark, logo or extra characters.
```

### 12. kul_uffe (Uffe smyger, bromsar, snubblar och dansar)

Spara som: `bilder/kul_uffe` · Format: 3:2 · Referens: `bilder/figur_uffe`, `bilder/spring_uffe`

```text
Character sprite sheet, landscape 3:2, showing the SAME character six times in a tidy grid of 3 columns and 2 rows.

Character: Uffe, a tired, dry-humoured brown owl with a cream chest, round black glasses, yellow eyes and a white coffee mug. He uses his wings as arms. The first attached image is the approved character sheet. Keep the design, proportions, colours, clothes and level of detail exactly as there, and only change pose and expression. The second attached image shows the same character running and is there for the same reason: same character, same size.

Top row, left to right. In these three the character is seen from the side and faces RIGHT:
1. Sneaking on tiptoe, near foot lifted very high, holding the mug close with one wing and covering it like a lid with the other, eyes to the side.
2. The next sneaking step: the other foot lifted very high, mug still covered.
3. Braking hard: leaning far back, both feet dug in, a splash of coffee leaving the mug forwards, eyes huge.
Bottom row, left to right. Number 4 faces RIGHT, numbers 5 and 6 face the viewer:
4. Tripping: falling forwards in the air, belly down, but stretching the mug up high so that not a drop is spilled, heroic look.
5. Victory in his own way: eyes closed, content smile, the mug balanced on top of his head, hips swung to the left, wings out.
6. Victory: mug still balanced on his head, hips swung to the right, one eye open.

The poses are big, clear and funny, easy to read when the figure is small. The size of the head and the body, the proportions, the clothes and the colours are identical in all six. Do not make any figure bigger or smaller to fill its cell. Every figure shows the full body from top to toe, in the middle of its own cell, about three quarters of the cell height when standing, with empty space on all sides, never touching another figure or the image edge. Loose objects stay close to the body, inside the same cell. The figures in a row share the same invisible ground line; only a falling figure is above it.

Style: Exactly the same detailed pixel art style as the first attached image: same pixel size, same dark plum outline, same soft pixel shading with light from the upper left, same warm, slightly humorous look for the whole family. Crisp visible pixels, no blur, no motion blur, not 3D, not vector.

Background: The entire background is one single perfectly flat magenta colour, #FF00FF, with no gradient, no floor, no shadow, no glow, no grid lines and no frames. Magenta is not used anywhere in the drawing itself.

No ground line, no shadows on the ground, no dust, no speed lines, no text, letters, numbers, labels, watermark, logo or extra characters.
```

### 13. kul_nova (Pixel smyger, bromsar, snubblar och dansar)

Spara som: `bilder/kul_nova` · Format: 3:2 · Referens: `bilder/figur_nova`, `bilder/spring_nova`

```text
Character sprite sheet, landscape 3:2, showing the SAME character six times in a tidy grid of 3 columns and 2 rows.

Character: a cool young gamer with a silver helmet with one antenna fin, a glowing cyan visor that hides the eyes, a purple hoodie with cyan details, dark trousers and chunky grey and cyan shoes. The first attached image is the approved character sheet. Keep the design, proportions, colours, clothes and level of detail exactly as there, and only change pose and expression. The second attached image shows the same character running and is there for the same reason: same character, same size.

Top row, left to right. In these three the character is seen from the side and faces RIGHT:
1. Sneaking like a secret agent, near knee lifted very high, hood pulled up over the helmet, both hands held up in front.
2. The next sneaking step: the other knee lifted very high, hood still up.
3. Braking hard, sideways like on a skateboard: leaning far back, both shoes dug in, one arm up for balance.
Bottom row, left to right. Number 4 faces RIGHT, numbers 5 and 6 face the viewer:
4. Tripping over the long shoelace: falling forwards in the air, arms stretched out, mouth wide open.
5. Victory dance: both straight arms swung to the left, hips to the right, big grin.
6. Victory dance, mirrored: both straight arms swung to the right, hips to the left, big grin.

The poses are big, clear and funny, easy to read when the figure is small. The size of the head and the body, the proportions, the clothes and the colours are identical in all six. Do not make any figure bigger or smaller to fill its cell. Every figure shows the full body from top to toe, in the middle of its own cell, about three quarters of the cell height when standing, with empty space on all sides, never touching another figure or the image edge. Loose objects stay close to the body, inside the same cell. The figures in a row share the same invisible ground line; only a falling figure is above it.

Style: Exactly the same detailed pixel art style as the first attached image: same pixel size, same dark plum outline, same soft pixel shading with light from the upper left, same warm, slightly humorous look for the whole family. Crisp visible pixels, no blur, no motion blur, not 3D, not vector.

Background: The entire background is one single perfectly flat green colour, #00FF00, with no gradient, no floor, no shadow, no glow, no grid lines and no frames. Green is not used anywhere in the drawing itself.

No ground line, no shadows on the ground, no dust, no speed lines, no text, letters, numbers, labels, watermark, logo or extra characters.
```

### 14. kul_gosta (Gösta smyger, bromsar, snubblar och dansar)

Spara som: `bilder/kul_gosta` · Format: 3:2 · Referens: `bilder/figur_gosta`, `bilder/spring_gosta`

```text
Character sprite sheet, landscape 3:2, showing the SAME character six times in a tidy grid of 3 columns and 2 rows.

Character: Gösta, a grumpy white goose with a brown tweed flat cap, a red bow tie, orange beak and orange webbed feet. He is grumpy in a funny way and uses his wings as arms. The first attached image is the approved character sheet. Keep the design, proportions, colours, clothes and level of detail exactly as there, and only change pose and expression. The second attached image shows the same character running and is there for the same reason: same character, same size.

Top row, left to right. In these three the character is seen from the side and faces RIGHT:
1. Sneaking on tiptoe, near webbed foot lifted very high, neck stretched low and far forward, wings folded behind his back.
2. The next sneaking step: the other webbed foot lifted very high, neck still low, one eye looking at the viewer.
3. Braking hard: leaning far back, both webbed feet flat in front of him with toes up, the neck swinging forward in a big curve.
Bottom row, left to right. Number 4 faces RIGHT, numbers 5 and 6 face the viewer:
4. Tripping: falling forwards in the air, neck stretched, beak wide open, the cap just above his head, wings out.
5. Victory dance against his will: one leg kicked up high, the cap held out in one wing, the face still completely grumpy.
6. Victory dance, mirrored: the other leg kicked up high, the cap in the other wing, one tiny hint of a smile.

The poses are big, clear and funny, easy to read when the figure is small. The size of the head and the body, the proportions, the clothes and the colours are identical in all six. Do not make any figure bigger or smaller to fill its cell. Every figure shows the full body from top to toe, in the middle of its own cell, about three quarters of the cell height when standing, with empty space on all sides, never touching another figure or the image edge. Loose objects stay close to the body, inside the same cell. The figures in a row share the same invisible ground line; only a falling figure is above it.

Style: Exactly the same detailed pixel art style as the first attached image: same pixel size, same dark plum outline, same soft pixel shading with light from the upper left, same warm, slightly humorous look for the whole family. Crisp visible pixels, no blur, no motion blur, not 3D, not vector.

Background: The entire background is one single perfectly flat magenta colour, #FF00FF, with no gradient, no floor, no shadow, no glow, no grid lines and no frames. Magenta is not used anywhere in the drawing itself.

No ground line, no shadows on the ground, no dust, no speed lines, no text, letters, numbers, labels, watermark, logo or extra characters.
```

### 15. kul_bubu (Bubu smyger, bromsar, snubblar och dansar)

Spara som: `bilder/kul_bubu` · Format: 3:2 · Referens: `bilder/figur_bubu`, `bilder/spring_bubu`

```text
Character sprite sheet, landscape 3:2, showing the SAME character six times in a tidy grid of 3 columns and 2 rows.

Character: Bubu, a happy, solid (not see-through) pale blue-white ghost with rosy cheeks, short arm-like sleeves, big yellow rubber boots and a small golden crown worn at an angle. The first attached image is the approved character sheet. Keep the design, proportions, colours, clothes and level of detail exactly as there, and only change pose and expression. The second attached image shows the same character running and is there for the same reason: same character, same size.

Top row, left to right. In these three the character is seen from the side and faces RIGHT:
1. Sneaking on tiptoe, near boot lifted very high, holding up the hem of the sheet with both hands like a long dress, looking sideways.
2. The next sneaking step: the other boot lifted very high, still holding up the hem.
3. Braking hard: both boots dug in, while the soft body swings forward past the boots like jelly, crown tipping over the forehead.
Bottom row, left to right. Number 4 faces RIGHT, numbers 5 and 6 face the viewer:
4. Tripping: falling forwards in the air, stretched out long and flat, one boot off just behind the foot, crown just in front of the head.
5. Victory: throws the crown up in the air, both arms up, looking up at it, laughing.
6. Victory: a deep royal bow, one arm across the belly, the crown held out in the other hand.

The poses are big, clear and funny, easy to read when the figure is small. The size of the head and the body, the proportions, the clothes and the colours are identical in all six. Do not make any figure bigger or smaller to fill its cell. Every figure shows the full body from top to toe, in the middle of its own cell, about three quarters of the cell height when standing, with empty space on all sides, never touching another figure or the image edge. Loose objects stay close to the body, inside the same cell. The figures in a row share the same invisible ground line; only a falling figure is above it.

Style: Exactly the same detailed pixel art style as the first attached image: same pixel size, same dark plum outline, same soft pixel shading with light from the upper left, same warm, slightly humorous look for the whole family. Crisp visible pixels, no blur, no motion blur, not 3D, not vector.

Background: The entire background is one single perfectly flat magenta colour, #FF00FF, with no gradient, no floor, no shadow, no glow, no grid lines and no frames. Magenta is not used anywhere in the drawing itself.

No ground line, no shadows on the ground, no dust, no speed lines, no text, letters, numbers, labels, watermark, logo or extra characters.
```

### 16. kul_klant (Skrammel smyger, bromsar, snubblar och dansar)

Spara som: `bilder/kul_klant` · Format: 3:2 · Referens: `bilder/figur_klant`, `bilder/spring_klant`

```text
Character sprite sheet, landscape 3:2, showing the SAME character six times in a tidy grid of 3 columns and 2 rows.

Character: a small, clumsy knight in silver armour with a big helmet, a red plume, two round white eyes in the dark helmet opening, a wooden toy sword in the belt and a small wooden shield on the back. There is no visible mouth: all feelings are shown with the eyes, the plume and the body. The first attached image is the approved character sheet. Keep the design, proportions, colours, clothes and level of detail exactly as there, and only change pose and expression. The second attached image shows the same character running and is there for the same reason: same character, same size.

Top row, left to right. In these three the character is seen from the side and faces RIGHT:
1. Sneaking on tiptoe, near knee lifted very high, pressing the plume down with one hand, eyes looking sideways.
2. The next sneaking step: the other knee lifted very high, the plume popping up again between his fingers.
3. Braking hard: leaning far back, both heels dug in, the helmet has turned so that only one eye is visible.
Bottom row, left to right. Number 4 faces RIGHT, numbers 5 and 6 face the viewer:
4. Tripping over his own sword: falling forwards in the air, arms stretched out, helmet slightly off, eyes very wide.
5. Victory: a proud knight dance, one knee up, wooden sword raised high in one hand, happy curved eyes.
6. Victory: same dance, the other knee up, now the shield raised high, the helmet crooked, happy curved eyes.

The poses are big, clear and funny, easy to read when the figure is small. The size of the head and the body, the proportions, the clothes and the colours are identical in all six. Do not make any figure bigger or smaller to fill its cell. Every figure shows the full body from top to toe, in the middle of its own cell, about three quarters of the cell height when standing, with empty space on all sides, never touching another figure or the image edge. Loose objects stay close to the body, inside the same cell. The figures in a row share the same invisible ground line; only a falling figure is above it.

Style: Exactly the same detailed pixel art style as the first attached image: same pixel size, same dark plum outline, same soft pixel shading with light from the upper left, same warm, slightly humorous look for the whole family. Crisp visible pixels, no blur, no motion blur, not 3D, not vector.

Background: The entire background is one single perfectly flat green colour, #00FF00, with no gradient, no floor, no shadow, no glow, no grid lines and no frames. Green is not used anywhere in the drawing itself.

No ground line, no shadows on the ground, no dust, no speed lines, no text, letters, numbers, labels, watermark, logo or extra characters.
```

### 17. kul_micke (Måns smyger, bromsar, snubblar och dansar)

Spara som: `bilder/kul_micke` · Format: 3:2 · Referens: `bilder/figur_micke`, `bilder/spring_micke`

```text
Character sprite sheet, landscape 3:2, showing the SAME character six times in a tidy grid of 3 columns and 2 rows.

Character: a cheeky, self-satisfied white seagull with grey wings, black sunglasses, an orange beak and orange feet. He uses his wings as arms. The first attached image is the approved character sheet. Keep the design, proportions, colours, clothes and level of detail exactly as there, and only change pose and expression. The second attached image shows the same character running and is there for the same reason: same character, same size.

Top row, left to right. In these three the character is seen from the side and faces RIGHT:
1. Sneaking on tiptoe, near foot lifted very high, hiding the paper cone of fries behind his back, innocent look over the sunglasses.
2. The next sneaking step: the other foot lifted very high, still hiding the cone, whistling.
3. Braking hard: leaning far back, both feet dug in, three fries leaving the cone forwards.
Bottom row, left to right. Number 4 faces RIGHT, numbers 5 and 6 face the viewer:
4. Tripping: falling forwards in the air, wings stretched out, beak wide open, sunglasses off the eyes, a few fries close around him.
5. Victory: throws one fry up in the air and looks up with the beak wide open.
6. Victory: has caught the fry in the beak, both wings spread out, chest out, enormously pleased with himself.

The poses are big, clear and funny, easy to read when the figure is small. The size of the head and the body, the proportions, the clothes and the colours are identical in all six. Do not make any figure bigger or smaller to fill its cell. Every figure shows the full body from top to toe, in the middle of its own cell, about three quarters of the cell height when standing, with empty space on all sides, never touching another figure or the image edge. Loose objects stay close to the body, inside the same cell. The figures in a row share the same invisible ground line; only a falling figure is above it.

Style: Exactly the same detailed pixel art style as the first attached image: same pixel size, same dark plum outline, same soft pixel shading with light from the upper left, same warm, slightly humorous look for the whole family. Crisp visible pixels, no blur, no motion blur, not 3D, not vector.

Background: The entire background is one single perfectly flat magenta colour, #FF00FF, with no gradient, no floor, no shadow, no glow, no grid lines and no frames. Magenta is not used anywhere in the drawing itself.

No ground line, no shadows on the ground, no dust, no speed lines, no text, letters, numbers, labels, watermark, logo or extra characters.
```
