# Super Hop 3D

A 3D platformer that runs in any mobile or desktop browser. Plain HTML with
WebGL via Three.js 0.186 (ES modules from jsDelivr), no build step: the whole game lives in `index.html`, and the
main hero's model in `models/sentinel.glb`, Mario's in `models/mario.glb`, the other characters' in `models/chars/` and the cars' in
`models/cars/` (see Credits).

Rendering uses PBR materials with a soft rim light on characters, an image-based sky environment
(horizon glow, a low sun on the evening levels, stars in the dark ones), neutral tone mapping, soft
shadows, and bloom with FXAA on the Ultra setting. Effects are shader particles (sparks, glow, smoke), shock rings,
impact flashes, a short hit-stop and screen shake; every world has its own weather (pollen, petals,
drifting sand, snow, sprinkles, ash). The Graphics button on the title and in the pause picks Auto, Fast,
Normal, Fine or Ultra (pixel density 1 / 1.5 / 2, shadow map 1024 or 2048, bloom only on Ultra, its code
fetched when first picked). Auto starts computers at Fine and touch screens at Normal, steps down while the
frame rate stays under 45 fps and remembers where it settled. Needs Safari 16.4+ or a current Chrome/Firefox.

Sound is synthesised with WebAudio: a compressor and reverb on the mix, sound effects panned and
attenuated by where they happen, footsteps per surface, chiptune music with drums, an arpeggio and an
echo on the lead (it speeds up when time runs low and as a boss loses health), and an ambience bed
per world (birdsong, wind, lava bubbles, candy chimes, the sea, the beeps of a moon base, birds and distant calls in the
jungle, a woodpecker by day and crickets and an owl by night in the Dark Forest). Every open world has a tune of its own (the
survival game, the dragons' cup and the tank battle have their own too, Leviathan comes with the bosses' tune, the Dark
Forest's nights have a slow one over a heartbeat, and the Duel Arena a showdown with a gallop in the drums),
the kart, the race cars, the jet ski and the moon rover hum louder and higher as they speed up, a tank's tracks clatter, the wind roars past
a flying dragon, every gun of the Duel Arena has a voice of its own (the sniper's crack, the shotgun's boom, a bow's twang,
the minigun's rattle), and under the water every sound is muffled.

- Fourteen open worlds with no timer and no game over; a fall only sends the hero back to the last flag he touched.
  Promo Island sits between them: a village with a fountain, houses and a windmill, a beach with a pier, a lake under
  a waterfall cliff (with a cave behind the water), a vegetable garden, a lighthouse on a plateau, a forest on terraces
  and a sky island above it. The hero swims (the action button is a stroke forward, a jump leaps out of the water) and
  walks up and down slopes
- Behind the island's gates lie thirteen more worlds, each with its own folk and quests; the first four have ten stars and
  doors to their levels, the next two are open worlds of ten quests each, and the last seven are open from the start:
  - the Desert: an oasis and a bazaar, the Sphinx, the Great Pyramid with a tomb inside, a mesa climbed by riding a
    wandering dust devil, a field of quicksand (the hero sinks and has to jump out), dunes and a melon patch
  - Ice Peaks: a penguin village of igloos, a skating rink, a steaming hot spring, the Ice Mountain with a crystal cave,
    a trail up to the summit and a slippery ski slope that pulls the hero downhill, and the Fire Mountain with a crater
    of lava (it burns and throws the hero up) and the doors to the Lava Fortress and the Fire Shell
  - Candy Land: a gingerbread town round a chocolate fountain on an island in a sea of strawberry milk, a giant layered
    cake, a chocolate lake under a chocolate waterfall with a cave behind it, a lollipop forest, and a jelly field that
    bounces the hero up to candy-floss clouds and a floating island
  - the Sky Factory: steel decks over a sea of clouds with conveyor belts, a crane, a landing stage reached over blinking
    tiles, a tower climbed on fans, a warehouse full of bugs and a great hall with a corridor of presses
  - the Coral Sea: a lagoon deep enough to dive in, inside a ring of rocky islets. A harbour with a long pier, Turtle
    Beach, a lighthouse rock, a sandbar, floating jet ski ramps, and under the water a coral reef with an octopus's
    garden, Captain Claw's sunken ship with a hold to swim into, a kelp forest and a tunnel along the sea floor up into a
    dry grotto. A jet ski is lent free at every pier. In deep water the action button dives: held it swims down, the jump
    swims up, a tap is a stroke that knocks out jellyfish; the hero wears a snorkel mask and the view turns blue
  - the Moon Station: a crater plain under a black sky with the Earth in it. Everyone wears a glass helmet; gravity is
    weak, so jumps go twice as high, and the air tank's jets give one more jump in the air. A base of glass domes, a rocket
    on its launch pad (five fuel cells and it takes off), the aliens' flying saucers, a crater with a gravity lift up to a
    belt of floating asteroids, the Moon Mountain with a crystal cave, an observatory and a dark lunar sea. A moon rover
    is lent at the base
  - Dino Valley: a green valley in a ring of red earth cliffs under a smoking volcano. A stone village of the cave folk
    (huts round a campfire, the chief Uga and the girl Ula), stone cars lent at a blue pad, the rideable Dino in his
    paddock, a lake under a waterfall with a beach, mama Bronti the brontosaurus and her nest, Ula's berry patch taken over
    by raptors, a volcano with a crater of lava, and the survival clearing in the middle (below). The wild ones roam the
    valley too: raptors that run the hero down and pounce, a triceratops that snorts and charges, a pterodactyl that dives
  - Dragon Peaks: islands in the sky over a sea of clouds, reached only by dragon. Five dragons stand on their perches at the
    roost; stepping on the ring in front of one puts the hero on its back (the golden one sleeps until the dragons' cup is
    won). Further off: an island with a stone ring to fly through, the Wind Spire nearly a hundred metres high, a canyon
    between two cliffs, an island with a waterfall pouring off into the clouds, the ruins of a cloud castle. Falling into
    the clouds brings the hero back to the last flag, still on the dragon
  - the Tank Range: a training ground on a grassy plain ringed by cliffs. A base with two hangars, a shop and a pad that
    lends tanks, three KV-44s standing by the hangars (the hero can climb onto them, and a blue pad next to them lends one
    to drive), a watchtower climbed on platforms
    round its column, the tank ground in the middle (earth walls, concrete blocks, sandbags and tank traps to hide behind,
    hangar doors the grumpy tanks roll out of) where Commander Mishka runs the tank battles and the battle with Leviathan
    (below), a shooting range with eight targets that only a shell lights, a pond with Captain Claw's treasure on its
    shore, and Ping's tank race round the tank ground
  - the Dark Forest: a camp in a clearing of dark pines, the campfire in its middle, the children's tent, a workbench, a shop
    and ranger Fyr the hedgehog; all round it the forest in rings behind a wall of fog, four wolves' dens out in the rings
    with a trail of ribboned posts to each, chests, berry bushes and bunnies. The whole world is the game of the 99 nights
    (below)
  - the Duel Arena: a western plain of sand in a ring of red canyon rock, where the hero carries guns (below) and rides
    only between the duels. A lobby with the gate home, the gun shop of Kurok the cat and a sniper tower climbed on platforms; the arena in
    the middle (steel walls round a steel floor, a raised deck with two ramps, pillars, low walls, crates, sandbags and
    barrels to hide behind, a barrier across the way in) where Sergeant Toptygin runs the duels against the bots; the sniper
    canyon to the west, two walled ledges about seventy metres apart across a gorge with a dry creek, three blocks of cover
    along each edge, where Меткий the hedgehog runs the sniper duels; and a shooting range to the east with eight targets
    out to seventy metres, run by Zork the alien
- The survival game (Dino Valley): a red pad in the middle of a clearing ringed with rock. A boulder closes the way in and
  the dinosaurs come in waves out of the ferns, more of them and more kinds each time: raptors, pterodactyls, a triceratops,
  and from the fourth wave a tyrannosaur that cannot be knocked over (its stamp sends a ring along the ground to jump
  over; a stomp on its back only bounces off, a ground pound next to it dazes it) and meteors that land on red circles.
  The hero has hearts instead of lives (three, four with the spare heart), a ride only takes a hit for him, hearts turn up
  on the grass now and then, and every wave lived through gives a heart back and ten badges. Three waves and five waves
  bring a star each; the best game is kept. "🦖 Выживание" on the title goes straight there
- Flying dragons: in the air a dragon flies on by itself; the stick turns it and tips its nose up and down (let go and it
  levels out), the jump button beats the wings for speed and height (held, it keeps climbing), the action button breathes
  fire, ice, leaves, lightning or stars: held, a stream out of the dragon's open jaws, hot and narrow at the mouth and
  wider further out, with smoke (snowflakes, leaves, sparks) at its end, whose shots pop balloons, knock enemies over and
  light beacons; friends see the stream too. The dragons are a rigged wyvern (models/dragons/wyvern.glb) in each one's
  colours with a saddle on its back, posed by the game: its wings spread and flap in the air and fold on the ground, its
  legs tuck in, its tail sways. Diving speeds
  it up, it lands when it comes down slowly and only touches the ground when fast. A hit only slows it. The camera swings
  round behind it. Five dragons with their own speed, turning and climbing; each can be bought in the shops and then
  flies everywhere, in every world and level. "🐉 Драконы" on the title goes straight to the roost
- The dragons' cup (Dragon Peaks): two laps of a ring course high among the islands, round the Wind Spire and through the
  canyon, against three dragons ridden by Ping, Kvak and Murr, who follow the rings by themselves (a little faster when
  behind, slower when well ahead). Every ring gives a gust of speed; first place brings a star and wakes the golden dragon
- The tank: slow, it turns on the spot and drives the way it faces, and its armour shrugs hits off. The action button fires
  its gun; the turret turns by itself to whatever is in front of the camera (or of the tank): enemies, balloons, targets,
  a friend's tank in a tank battle, marked with a red ring and a chevron, and with nothing there it points where the
  camera looks. A sight (a ring with ticks where the shell would burst, and a dotted line out of the gun to it) shows the
  aim all the time: red on a target, dim while the gun reloads. A shell bursts on whatever it meets and knocks over what
  stands close by, and it shoots cannonballs down
- The KV-44: the long tank of the cartoons, battle-worn: riveted olive and grey armour with rust and shell dents, stepped
  up in blocks like a fortress, angry yellow eyes on the block under the big turret, a white 44 and a crown on its sides,
  a very long gun with a muzzle brake and twelve small turrets on the steps, every one turning with the big turret and
  firing. The hero stands in the hatch of the big turret. It is
  slower and turns more slowly than the tank, and its whole hull keeps clear of walls (where it cannot turn it backs up a
  little). The action button fires a salvo: the big gun, then all twelve small turrets one after another (they all turn
  with the big one; theirs are light shells, four of which do to a tank what one of the big gun's does, so the salvo
  hits as hard as it did with four turrets), and loading them all again takes a while. It also carries a grenade launcher on the roof of the big turret
  and a rocket pod on each side of it, each on a button of its own (C and R on desktop) that darkens while it loads: the
  grenade launcher lobs four grenades in a high arc onto the target (over walls, too) or onto the ground ahead, and the
  pods send off eight rockets that turn by themselves to the targets round the tank and burst on them. Its thick armour
  gives a heart more in a tank battle, and the tank's upgrades work on it too. It is lent on a blue pad by the hangars,
  bought in the shops, and it is what the hero drives against Leviathan
- Upgrading the tank: medals come for victories (one for every wave of a tank battle knocked out, three for Leviathan,
  three for a tank battle with friends won, one for a draw) and buy upgrades in the shops' "Tank" tab, three levels each: the gun reloads faster
  and grows longer and thicker; the shells burst wider, then come out of a pair of guns, then turn fiery and hit twice as
  hard; the armour gives the tank battle more hearts and puts skirts, plates and golden stars on the tank; the engine
  drives faster, turns faster, then gets rocket boosters. Friends see each other's upgraded tanks, but in games with
  friends every tank fights the same
- The tank battle (Tank Range): a red pad on the tank ground puts the hero in a tank (one already on a KV-44 fights on
  it) and a striped barrier closes the way in. Grumpy tanks with eyes over their guns roll out of the hangar doors in waves; each keeps its distance, drives from
  cover to cover, and fires a cannonball once its gun points at the hero with nothing in between (it glows first). They
  take two shells, the big one from the fourth wave takes six and fires three at once. The armour counts hearts (three,
  four with the spare heart), hearts turn up on the ground, every wave knocked out gives one back and ten badges, three and
  five waves bring a star each, and the best battle is kept. Every sixth wave is Leviathan's. "💥 Танки" on the title goes
  straight to the tank ground
- The battle with Leviathan (Tank Range): the purple pad on the tank ground puts the hero in a KV-44 of his own and wakes
  Leviathan, a huge dark tank with angry
  glowing eyes, spikes on its nose, a big turret with a pair of guns and three small turrets. It rises out of an
  underground hangar by the far wall (once the hero has made room) and three KV-44s roll in to help: the same
  battle-worn KV-44s, which drive round it by themselves and fire salvos at it and at
  the grumpy tanks, and whose armour cannonballs clang off, so they make good cover. Leviathan turns to the hero, fires
  fans of five cannonballs (glowing first), its small turrets fire at the hero and at the KV-44s, and its mortar drops
  shells round the hero on red rings. At two thirds and a third of its armour (the bar at the top) it calls up two
  grumpy tanks, the second time angrily, firing faster. It goes up in a string of bursts with its turret flying off,
  the grumpy tanks still about run away and the KV-44s cheer. The hero gets two hearts more for it; beating it brings a
  star, three medals and fifty badges
- The 99 nights (the Dark Forest), after the Roblox game "99 Nights in the Forest": survive 99 nights by a campfire.
  - Days and nights go by on a clock (a day of 75 seconds, the first one longer, dusk, a night of 55 seconds, dawn); the
    light fades, the sky turns to stars and a moon, the fog closes in and the edges of the screen darken, the music and the
    ambience change, fireflies come out. A panel under the HUD shows the day or night and its clock, hearts and hunger, the
    fire's level and fuel, the skills' levels and the children brought home; a bar along the bottom of the screen has a
    place for each thing the sack holds, filled with what is in it (it turns red when the sack is full)
  - The campfire burns down (faster at night) and goes out without fuel. Walking up to it throws in the logs, coal and cans
    of fuel from the sack; everything that goes in also grows it, through five levels, and every level pushes the wall of
    fog further back. The fog can be walked into: out there the view closes in to a few metres (grey by day, black at
    night) and the wolves roam. Its light makes a circle round the camp, marked on the ground at night; resting in it with
    a full belly brings a heart back. Trees standing between the camera and the hero turn see-through
  - Trees are felled with the spin (three blows, two with a better axe, one with the strong one) and leave logs and a stump;
    everything lying about (logs, scrap, coal, cans of fuel, meat) goes in the sack by walking over it, five things at a time
    (three and seven more with bigger sacks, more with the gatherer's skill). Chests open when walked up to
  - A tap on the sack's bar (B or I on a keyboard) opens the sack and the game waits. Each kind of thing in it has its
    uses right there: into the fire (when close to it, even a full one, since all that goes in still grows it), onto the
    workbench (when close to it), roasted at the fire, eaten (roasted meat, or raw for less), or thrown out a few steps
    ahead to make room (walking over it picks it up again). What cannot be done here says why ("Костёр далеко")
  - Hunger runs down: berry bushes (they grow back every morning) and meat from bunnies and wolves, roasted by walking up to
    the fire with it; food in the sack is eaten by itself when the belly runs low, and an empty one costs a heart now and then
  - The workbench (its gold ring takes the logs and scrap from the sack) makes a bigger sack, better axes, a brighter
    flashlight, torches that widen the firelight, a bed and a soft bed, a map whose arrow leads to the nearest den, a fur
    hat for one more heart (wolf pelts and bunny feet) and a first-aid kit; "Взять дрова" takes logs back for the fire
  - At night the Deer comes out of the fog: a tall dark shape with antlers and glowing eyes, a little faster every night.
    It never steps into the firelight and waits at its edge; the flashlight comes on by itself at dusk, shines the way the
    hero faces (and finds the Deer when it is roughly ahead), and held on it makes it slow down, screech and run back into
    the fog for a while. The first night it only watches from the edge. Its touch costs a heart
  - Wolves come out of the fog at night, more every night (alphas from the seventh, bears from the fourteenth), and roam the
    fog and the rings beyond it by day; a wolf takes two hits, an alpha three, a bear four, and each leaves meat, a pelt or a
    bunny foot and a badge
  - Four children are held in cages in the wolves' dens (Dino, Kraken, Squid and Koala, each in an animal hoodie), each den
    further out in the fog and more strongly guarded (wolves, then an alpha, then bears). With its guards gone the cage
    opens and the child follows the hero home to the tent. Every child makes each night count for two more, a bed for one or
    two more: with all of them a night goes by as eleven
  - Skills grow with what the hero does and stay from one run to the next, five levels each: the lumberjack (trees felled:
    stronger blows, a log more from each tree, a wider reach), the hunter (animals beaten: twice the meat, harder hits, more
    pelts and feet), the gatherer (things picked up and chests opened: more places in the sack, and things fly to the hero)
    and the brave (nights lived through and the Deer scared off: the flashlight works faster, two more hearts, slower
    hunger). A new level is celebrated with what it brings; the pause card lists every skill, what it gives and what the
    next level brings
  - Hearts: three (four with the spare heart, one more with the fur hat, two more with the brave's skill); one comes back
    every dawn. With the last one the run
    is over, its results (and the best run) are shown and a new one starts on the first morning. A run is kept at every dawn
    and on the way out of the forest, and goes on from that morning; "Новый поход" in the pause card starts over
  - Eight stars: five nights, scaring the Deer, the fire at its fifth level, all four children home, 25, 50 and 99 nights, and
    the forest's red badges. "🌲 99 ночей" on the title goes straight to the camp
- The guns, as in the Roblox shooters: always in hand in the Duel Arena, and in every other open world and every level the
  "Оружие" button at the bottom of the screen draws them (X on a keyboard, or 1–4 straight to a slot); the ✋ at the end of
  the gun bar puts them away. They go away by themselves on a ride or the dino, in the water, with a delivery held over the
  head, in hide and seek and at a level's flag, and come back out after. The camera comes in over the right shoulder with a
  crosshair in the middle of the screen, the hero turns to where it points, and a shot goes where the crosshair is (the
  barrel kicks up only after it). A head takes about twice as much as a body, and the crosshair opens up on the move and in
  the air. Outside the arena the shots knock the worlds' foes over as a stomp does (a walker takes one revolver shot or
  three of the rifle; a wolf or a bear flinches at each hit, and a rocket or a grenade bowls over a whole group), bosses
  shrug them off (it still takes a stomp), and they hurt the friends who are there (below). Four slots:
  - the main gun: the Sentinel's blaster (purple bolts in a stream while the button is held), the sniper rifle (a scope that brings things about five times closer and sways with the breath; a body shot
    takes 90 of 100, a head shot knocks out at once; wild without the scope), the assault rifle (automatic), the shotgun
    (eight pellets, weaker further off), the minigun (spins up, then a hail of bullets; the hero walks slower), the bow (held
    to draw, stronger the longer; the arrow drops), the crossbow (a fast straight bolt), the grenade launcher (a rocket that
    bursts on whoever is near; its own blast throws the hero up, a rocket jump), the flamethrower (a jet of fire close up
    that goes on burning) and the paintball gun (balls of paint in bursts)
  - the spare gun: the revolver, the uzi, the slingshot (pebbles in an arc, never runs out)
  - close combat: the katana (a lunge at whoever is ahead), the scythe (a wide swing), the hammer (throws the opponent up)
  - the special thing, a few uses that come back with time: grenades that bounce and burst, a smoke can whose cloud nobody
    can see through (the bots included), three shurikens in a fan, a first-aid kit (+50), a jetpack for a leap high up, and
    the Sentinel's core (a ball of purple light that bursts on whoever is near, like a rocket)
  Guns have rounds and reload by themselves when empty (R, or the reload button); a streak shows each bullet's path, a hit
  shows a mark on the crosshair (red for a head) and the damage over the opponent. The sniper rifle, the assault rifle, the
  shotgun, the revolver, the bow and the crossbow have a scope (the right mouse button, C, or the scope button). The sniper
  rifle, the assault rifle, the revolver, the katana, the grenade, the blaster and the core are there from the start (the
  blaster and the core in the set; on the Neon Sentinel they are part of him: the blaster on his right forearm fires from
  its muzzle, the core from his chest, and his fist holds nothing for them); the rest are bought in the
  shops' "Оружие" tab, which also puts them in the set taken into a duel. On a phone the fire button also aims when the thumb
  slides over it, the crosshair slows down over an opponent, and a shot that only just misses the middle goes in; on a
  computer a click takes the mouse for aiming (Esc gives it back), the left button fires, 1–4 or the wheel pick a slot
- Fights between friends anywhere: outside the duels every friend in the same world or level can be shot, stabbed or blown
  up, as in the Duel Arena's duels (whether a shot hit is for the shooter's screen to say). Everything that fights counts:
  the guns, a tank's shells, a KV-44's salvo, grenades and rockets (the gun and the launchers turn to friends too), a
  dragon's breath, the pepper's fireballs, and a ride that bowls enemies over driven fast into a friend (it knocks them
  flying). Friends see the shells, grenades, rockets, breath and fire fly. Friends on a ride or the dino are hit too: the
  shots go for the ride as well as the rider, and a tank's armour takes half of a hit (a KV-44's two thirds). While a
  friend is near and the hero has the guns out or sits on a tank or a dragon (or health is short), a bar above the gun
  bar shows the hero's 100 of health, coming back by itself five seconds after the last hit, and how many friends he has
  knocked out. At none left the hero is knocked out (a puff of smoke, a burst for the ride he was on, which is gone;
  everyone there hears who did it), waits unseen where he was, and three seconds later is back at the last flag he
  touched, whole, with a moment when nothing can hurt him. Friends with the game paused cannot be hit; nor anyone in a
  game with friends, a duel with a bot, the survival game, the dragons' cup or a tank battle
- Duels against the bots (the Duel Arena): a red pad starts one, a barrier closes the way in and the hero and the opponent
  stand at their spots with 100 health each. A knock-out wins a round (a puff of smoke; so does more health left when the
  round's minute and a half is up; leaving the arena loses it); three rounds win the duel. The opponents look like players
  in costumes and fight with guns of their own, one after another, each stronger than the last: Нубик with an assault
  rifle, Ковбой Джо with a shotgun and grenades, Лучница Ника with a bow and smoke, Ниндзя Кэн with a katana and shurikens,
  Капитан Бах with a grenade launcher, and Чемпион Макс with a minigun and a scythe. They strafe, jump, look for the hero where
  they saw him last, hide to reload when hurt, throw grenades behind cover and switch to a sword up close; a better one
  sees sooner, turns faster and aims closer. After the champion any of them comes back for a rematch, sharper
  - the sniper duel (the canyon): sniper rifles only, the hero on the near ledge, Снайпер Ястреб on the far one. He waits
    behind a block, steps out beside one (the best of him jump out), takes aim with his scope glinting in the sun (the
    warning to hide), fires and goes back behind cover; he gets sharper with every win against him. Falling off the ledge
    loses the round
  - a panel at the top shows both health bars, the score and the round; the results the score, the hits and the head
    shots; a win pays badges (more for a stronger opponent), a loss a few. Eight stars: the first win on the arena, a win
    3:0, beating the champion, a sniper duel won, a head shot in a sniper duel, all eight targets of the range in 40
    seconds, the top of the sniper tower and the red badges. "🎯 Дуэли" on the title goes straight to the arena's gate
  - the Roblox world (Мир Роблокс): a green baseplate floating in the sky, everything built of bricks with studs on top
    (a normal-mapped stud texture, a quarter metre per stud), block trees, brick houses with stepped roofs, other
    baseplates drifting far off. Everyone there is blocky, the hero and friends too: whatever the costume (Mario's model
    included), the rig wears Roblox-style blocks on its own joints (upper and lower arms and legs, hands, feet, two torso
    blocks, a round head with a drawn face that smiles, grins, says "oof" and blinks, a block cap in the cap's colours), and
    the folk are blocky too (a noob, Mama Noobie, Brick the builder, DJ Blok, Speedy, Professor Spring). The Roblox
    mechanics:
    - the obby: twelve stages over the void, each starting on a grey spawn pad with its number (cubes going up, strips of
      glowing red kill brick, bricks swinging over a gap, a truss to climb, fading bricks, a kill bar sweeping a square, a
      conveyor running back, a launch pad, narrow beams, sliding kill walls, steps with lava and a last truss to the gold
      finish). A kill brick or the void makes the hero fall apart into his blocks with an "oof", and he is back on the last
      spawn pad touched; the furthest stage is kept (the HUD's "Этап"), and a blue pad at the obby's start goes straight to
      it
    - trusses: walk into one to climb it
    - gear givers: the gravity coil (jumps more than twice as high, slow falls) and the speed coil (half as fast again),
      held in the hand; walking into the giver again puts it back
    - Color Block (Цветные плитки): a colour lights up on the board, every tile of another colour drops into the void after
      a countdown that shrinks each round; five bots with Roblox-ish names play too and fall apart when they miss
    - Brick's tower: platforms round a column two laps up (fading ones, lava thirds), a spawn pad halfway, the star on top
    - Seven stars: the obby, the tower, eight rounds of Color Block, the sky platform (only with the gravity coil), Speedy's
      rings, Mama Noobie's five little noobs and the red badges. "🧱 Роблокс" on the title goes straight to the spawn
  - the Speedway (Автодром): three race tracks round a paddock on a wide green plain, each a long loop of tarmac with
    white lines, red and white kerbs round the bends and arches over the road: the Sunny Ring (about 650 m a lap, three
    laps) round a lake with an island, stands full of fans along its straight; the Figure Eight (about 700 m, three laps),
    whose loops cross on a bridge, one way over it and the other under it; and the Forest Track (about 1050 m, two laps)
    through the pines, up a hill that ends in a kicker and a jump. The paddock's garage has fourteen cars on turntables:
    the kart, a Ferrari F40, a formula car, the monster truck, the moon rover and the stone car in the back row, and in
    a row by the gate a Lamborghini Aventador, a Nissan GT-R, a Chevrolet Camaro, a Dodge Challenger, a Toyota AE86, a
    DeLorean, a Mazda RX-7 and a Cybertruck: a blue pad before one puts the hero in it, lent for free there, and the
    ride button calls it
    - a grand prix on each track, from the red pad by its start: a grid of six behind a gantry with start lights that go
      red one by one and then green, the hero against five of the folk in other cars (Ping, Kvak, Murr, Foma and
      Mishka; a different line-up on each track). They drive the track's line on their own, slow for the bends, change
      lanes to get past, fly off the jump, and like the dragons of the cup go a little faster when behind; they also
      drive to the hero's car, quicker against a supercar and easier on the DeLorean, so any car can win. Bumping into
      one pushes the cars apart. The arches
      are taken in turn (the next one glows yellow, an arrow over the hero points to it), the line under the buttons
      shows the place, the lap and the arch, and in a race every car but the monster truck is slow on the grass. A
      win brings the track's star; the first three get badges, and the best time on each track is kept
    - Five stars: the three grands prix, a star in the air over the jump (only a jump off the kicker reaches it) and the
      red badges. "🏁 Гонки" on the title goes straight to the garage
    - racing friends: a green pad beside each red one calls everyone in the room to a race on that track, each in the car
      they picked, on the grid under the start lights (with nobody to call, it opens the friends card)
- the Neon Bay (Неоновый залив): a seaside city at sunset, at human size. A beach with lifeguard towers and the ocean to
  the west (the sun sets over the water), a promenade of palms, the ocean drive, and blocks of pastel Art Deco hotels and
  shops with neon names, eyebrow ledges, round corner turrets and stepped towers, split by avenues and cross streets with
  crosswalks and traffic lights; a glass skyline across the bay. The sky is a photo panorama, the walls, pavements, sand
  and asphalt are photo textures, the sea mirrors the sky. Any garage car can be driven there. One star so far: on the
  middle lifeguard tower
  - traffic: cars drive loops round the blocks on the right, keep to their lanes and to the speed of the bends, stop at
    the lights (every crossing runs its own cycle, staggered into a green wave) and behind whatever is in front of them,
    the hero included; on foot a car at speed knocks the hero flying (no harm done), in a car the two bump
  - people: walkers both ways round every block, people talking by the shop windows, strollers, joggers and people on
    the benches along the promenade, and on the beach joggers by the water, people standing about and dancing, people
    on the loungers. Two base bodies (three hairstyles for him, two for her) dressed by a shader in many outfits and skin
    tones; they step aside for the hero on foot, run from a car coming at them, and a car (the hero's or the traffic)
    knocks them flying: they lie a while, get up and walk back. Jumping on a head is a bounce. Fewer of them at the
    lower graphics settings. At a corner a walker now and then goes straight on over the crosswalk to the next block
    (or between the first blocks and the promenade): it waits at the kerb until the cars on that road have had red a
    moment, then hurries over (running if a car comes at it). The traffic cars nearest the camera have drivers at the
    wheel
  - taking cars: on foot by a traffic car going slowly or standing at a light, the ride key (V) or button pulls the
    driver out (who falls, gets up and runs off) and the hero drives away in it; police nearby see it (a star). A car
    he leaves in the bay stays where he left it and he can get back in (the last six stay)
  - police: knocking people over raises a wanted level of one to five stars (an officer or a rammed patrol car more).
    Patrol cars (black with white stripes, the light bar flashing, the siren wailing) come out of the streets out of
    sight, chase along the grid of streets and straight at the hero once they see him close; stopped by him, the
    officers get out and run to catch him (caught: «Повязали!», back at the start). From three stars they shoot (a
    knock-out sends him back too). Kept out of their sight long enough, the stars go out and the police drive off
  - HUD: the wanted stars under the buttons; a round map turned with the camera (streets, blocks, beach and sea, the
    hero's arrow, the patrol cars, the star still to find, north), its ring flashing red and blue while wanted, the
    hero's health under it (bottom left; on a phone under the top row); the name of the street or place he comes to
- Stars: 127 in the worlds and one for every level cleared, 141 in all. They come from folk and secrets: lost ones to bring
  home (froglets, camel calves, penguin chicks, gingerbread kids, little robots, baby turtles that swim under the water,
  little aliens follow the hero once found), eight red badges in every world, gardens, warehouses and a reef to clear of
  enemies, ring races against the clock (on foot, on jet skis over the ramps, on moon rovers), treasure dug up with a
  ground pound on an X, magic blocks that last twelve seconds after a blue button, collections for someone (the baker's
  five ingredients, the rocket's fuel cells), big switches (the factory, the moon's antennas), summits, caves and towers,
  and three newer kinds:
  - deliveries: carry something from one of the folk to another, held over the head: a basket, a letter, a jug of water,
    hot cocoa, a pie, an oil can, a telescope lens. Some are chains (the one who gets it hands over the next thing), some
    have a clock (the water evaporates, the cocoa cools). A hit, a fall or a dip in the water loses it, and it goes back to
    whoever gave it
  - runaways to catch: a froglet round the fountain, a penguin chick on the rink, the Gingerbread Man, a dolphin you only
    catch on a jet ski. They run off when the hero comes near and stop for breath now and then
  - beacons to light before the time runs out, in any order: caravan lanterns, signal lights, buoys at sea, solar panels,
    dragon fires, targets on the shooting range that only a shell lights, and the Duel Arena's range, lit by any shot
  Quests follow one another: some open only after another is done (the post after the garden is saved, the chase on
  the rink after the spiky shells are gone) or once the one who needs help has asked for it. Every finished quest also pays 20
  badges. A line under the buttons shows the quest in hand (what is carried and to whom, the rings or beacons so far, who
  is following), with a clock for the timed ones. The pause card lists a world's stars with a hint for each one still
  missing; on the island it also sums up every world and says where the gates are
- The World Gates open with stars: five on the island's square (the first leads to the Green levels, the others into the
  worlds at 3, 8, 15 and 24 stars), the Sea Gate at the end of the pier (30) and the Star Gate on a cloud islet above the
  forest (42), and on the cape past Foma's garden the Ancient Gate to Dino Valley, the Dragon Gate, the Tank Gate and, at the
  cape by the sea, the Forest Gate, the Duel Gate, the Roblox Gate and, at its very end, the Racing Gate, open from the start.
  Every world has a gate home and a door for each of its levels; a cleared level returns the hero in front of its door
- Every badge goes into a wallet the shops take (Murr's on the island, his cousins' in every world), in five tabs (the Tank
  tab is under the tank, below, and the Guns tab under the guns, above):
  - perks to switch on and off: a coin magnet, spring boots with a jump in the air, faster sneakers, a star compass over
    the hero's head, Iskra always along, a spare heart and a mushroom in the pocket for the levels, an hourglass with
    a minute more; and goods for right now (a shield, a mushroom, the fire pepper, one star on the island)
  - skins: eighteen costumes, caps in eight colours, and hats and glasses (a crown, a cowboy hat, a tricorn, a Viking
    helmet, a top hat, a bobble hat, cat ears, sunglasses, headphones, a halo, a flower). Five costumes are free from the
    start: the Neon Sentinel (below), the Noob (yellow, blue and green, as on Roblox), the Grinch (green fur, yellow eyes, Santa's coat, belt and floppy hat) and the Chicken Gun chicken (white
    feathers, a red comb, a beak and a tail), whose hat and comb take the cap's place, and Mario. Mario is
    a textured model of his own (`models/mario.glb`, about 0.9 MB, loaded when first worn), skinned at load onto the
    built hero's joints, so he runs, jumps, swims, rides, holds the guns and shows to friends like the built one. His
    fingers have joints of their own too: they close into a fist round a gun, handlebars, a wheel or a delivery and hang
    a little bent otherwise. On the rides with bars or a steering wheel the arms reach the grips by themselves, so
    any hero's hands, whatever the arms' length, hold them. A shop hat that takes the cap's place hides his cap and sits on his hair; ears and a flower go
    on the cap, glasses on his eyes. Until the model has loaded, or if it cannot, the built hero stands in for him in his
    colours
  - the Neon Sentinel is the main hero a new game starts with (a save in Mario or the classic costume puts him on once,
    with his blaster and core in its set of guns): a black robot with a TV for a head, a purple core in the chest, TVs on
    the shoulders, spikes on the back, a cape and a blaster on the right forearm (`models/sentinel.glb`, about 0.35 MB).
    He stands as tall as the built hero but longer in the leg and the arm, so the model carries a rig of its own (where
    every joint is and how its arms and legs lie, with the weights baked in); the hero's joints move there while he is on,
    so every pose, ride, gun and friend's view works as for the others. His screen shows a face that changes with the
    hero's (eyes and a little mouth, a smile, an "oh", a blink); shop hats sit on the TV
  - rides, called with the ride button (V on a keyboard) in every open world and every level, and in the Duel Arena
    between the duels (a duel is fought on foot; in a level the hero gets off at the flag, and on a ride that flies or
    floats down only the bottom of the level is a fall): a scooter, a go-kart that bowls enemies
    over (a red racing kart with a number 1 on its nose, twin chrome exhausts, wheels that roll and steer and a
    steering wheel that turns into the corners), a snowboard that flies on snow, ice and sand, a jet ski for the water, a pogo stick that bounces by itself and
    squashes spiky shells, a little cloud that glides, jumps in the air and skims water, a six-wheeled moon rover, skis,
    a UFO whose beam pulls in badges, a helicopter, the stone car of the cave folk (no floor: the driver's feet run along
    the ground under it, its stone rollers bowl enemies over), a tank with a gun, the KV-44 with twelve turrets, real
    cars (models in `models/cars/`: a Ferrari F40, a formula car, a monster truck, a Lamborghini Aventador, a Nissan
    GT-R, a Chevrolet Camaro, a Dodge Challenger, a Toyota AE86, a DeLorean, a Mazda RX-7 and a Cybertruck; the kart too)
    with wheels that roll and front wheels that steer, bodies that lean in the bends and squat and dive on their springs,
    and five dragons that fly (listed last). In a closed car the hero is out of sight; he shows only in the kart.
    The real cars drive as a simulation of a car (a bicycle model with tyre slip): W and S are the throttle and the
    brake (held at a stop, reverse), A and D turn the wheel, and Shift is the handbrake that throws the car into a
    drift. On a phone a car has buttons of its own: two arrows for the wheel under the left thumb (anywhere on the left
    half steers to the side of the arrow it is nearer), and gas, brake and drift under the right one, which slides from
    one to the next without lifting; the drift button is the handbrake with the throttle down, as W with Shift.
    Every car has nitro (N, or the blue pedal over the gas): held, it burns a bottle in 2.6 seconds with flames out of the
    exhaust, the engine gives 1.9 times its power and the car runs about a sixth past its top speed. The bottle fills by
    itself in 18 seconds and faster in a drift; the speedometer shows how full it is. The folk of the grand prix have
    nitro too and burn it on the straights. Each has its own top speed, pull and grip from the real
    car: an all-wheel-drive Lamborghini or GT-R hooks up and corners flat, a rear-driven Challenger, Camaro, RX-7 or
    AE86 steps its tail out under power and drifts, the kart and the formula car grip hardest. The tyres hold about twice
    their real grip (the tracks and the folk of the grand prix want quick cornering), the wheel turns less at speed and
    never further than the tyres can follow, and the car steadies itself in a slide past 15 degrees, so it stays easy to
    drive. Gears change by themselves with the engine note, tyres smoke and squeal when they slide or spin, and a
    speedometer (under the picture on a computer, at the top on a phone, clear of the car) shows the car's real top speed at the top of the game's and the gear. The camera rides
    low behind a car, as in a racing game (dragging still turns it). The moon rover and the stone car keep the simpler
    driving: they turn only while they roll, round a circle the wheel's angle gives.
    Every real car has its own tuning, free: the tuning shop (Master Gaika's bay by the Speedway's east road, a yellow pad,
    or "Тюнинг машин" in the pause card wherever a car can be driven) shows the car on a turntable and offers sixteen
    colours in four finishes (gloss, metallic, matte, chrome), stickers (racing stripes, flames, lightning, checkers,
    stars, tiger, camouflage) in eight colours and a racing number on the doors, any other car's wheels and nine rim
    colours, and parts: three spoilers, a hood scoop or a blower, twin, quad or fire-spitting exhausts (flames at each
    change up), a sports kit, a police light bar, a roof rack, a taxi sign or a spotlight bar, a lowered or lifted stance
    and neon underneath, and the nitro flame's colour. Only the car's paint takes the colour and the stickers (the glass, lights and trim stay as they
    are): each car's model has its body split into the paint and the rest by the car's own colour (`car.paint`), the
    stickers are drawn on a canvas and laid on in the shader from the side and from above, and the parts are placed by
    rays cast at the body. A car's tuning is a short code kept in the save and sent to the friends, who see our cars as we
    made them; the Speedway's garage shows them too.
    "Транспорт и оружие" in the pause card, in any world or level, opens a garage with the rides the hero has (a tap puts
    him on one, and the ride button calls it from then on; in Dragon Peaks the button still calls the dragon, and on the
    Speedway the car from its garage) and the
    guns' set.
    A hit knocks the hero off (a dragon only slows down, a tank's armour takes it). Blue pads lend a ride for free (the jet
    ski at the piers, the rover on the Moon, the stone car in Dino Valley, the dragons at their perches, tanks and KV-44s on
    the Tank Range, the cars of the Speedway's garage) until the hero gets off it
- Progress is saved in the browser: stars, finished quests, what every collection has found, the wallet and the shop
- Friends online: "С друзьями" on the title (or "Играть с друзьями" in the pause card) makes a room with a five-letter
  code and a link to send. Friends in the same room see each other's heroes whenever they are in the same world or level:
  they run, jump, swim, ride and wave (G, or the hand button on a phone) on each other's screens, in their own costumes
  and hats, with a name over the head, or an arrow and the distance at the screen's edge when out of view. Everyone
  keeps their own world, stars, quests and wallet; only the pose travels (and, with the guns out, what is in hand, every
  shot's streak and flying thing, the hits and the knock-outs). While they play together, a world gate or a level
  door open for one of them is open for all (the hello carries each player's stars and cleared levels). The friends list
  says where each one is, and "К другу" jumps into their open world right next to them (a race stops and a delivery drops,
  as after a fall). The browsers talk directly over WebRTC (Trystero, loaded from jsDelivr only when a room is joined),
  meeting through public Nostr relays, so there is still no server. Some mobile networks do not let two phones connect
  directly; Wi-Fi usually does
- Games with friends, started from the friends card for everyone in the room, wherever they are (each one says yes or
  no). The game is played in the host's open world, or on Promo Island from the title or a level, and whoever says yes
  is taken there:
  - a ring race: everyone gets the same ride (a kart, the stone car in Dino Valley, a tank on the Tank Range, the snowboard down the ice slalom,
    the jet ski on the lagoon, the rover on the Moon; in Dragon Peaks each flies the dragon they picked, high up round
    the dragons' cup course; on the Speedway each drives the car they picked in its garage, through the arches of the
    track whose start is nearest to whoever starts it (or whose green pad they stepped on), with that track's laps; a race
    asked for from the title, a level or Promo Island is held on the Speedway) and races the rings of the world's own race quest (the factory has a course round its oven),
    two or three laps on a loop, with a countdown, an arrow to the next ring, places on the fly and a fall putting the
    racer back at the last ring. The others have 25 seconds after the first finish
  - hide and seek: one player seeks (never the same one twice running), blindfolded for 25 seconds while the others hide;
    the name tags of everyone still hidden disappear, the seeker finds someone by running right up to them, and in the
    last minute the hidden ones call out "Ку-ку!" with their tags back on the seeker's screen for a moment
  - a tank battle, always on the Tank Range's tank ground: everyone gets a tank at a spot round its middle, the barrier
    closes, and for two minutes every hit on a friend's tank is a point. Shots travel to the others, who see the shell fly
    and burst; whether it hit is for the shooter's screen to say. A tank just hit cannot be hit again for a moment; most
    hits wins
  - a duel, always on the Duel Arena: everyone with the guns of their own set, at a spot of their own on the arena. Whether
    a shot hit is for the shooter's screen to say; it tells the one it hit, who loses health, and at none left is knocked
    out, tells everyone who did it and is back at the spot furthest from the others three seconds later. Five knock-outs
    win, or the most in three minutes. Friends see each other's guns, every shot's streak, arrows, rockets, grenades and
    smoke, and a sniper's scope glinting
  - a sniper duel, the same across the canyon: sniper rifles only, the players on the two ledges in turn
  - gates are shut until the game ends, rides are off in hide and seek, nobody gets out of a tank in a battle, and a
    winner gets 20 badges
- Fourteen levels: Green Hills, Sky Trail, King Chestnut (Green world); Sunny Dunes (Desert); Ice Peaks, Lava Fortress,
  Fire Shell (Ice Peaks); Candy Valley, Jelly Bridges, Grumble (Candy Land); Gear Works, Cloud Heights, Storm Tower,
  Megabot (Sky Factory)
- World 4 brings conveyor belts (with you, against you, or hanging over a drop), hydraulic presses with a warning
  circle (ride on top of them or slip underneath), tiles that light up in turns, and fans whose wind lifts the hero
- A boss at the end of every world: King Chestnut (1-3), Fire Shell (2-4), Grumble the storm cloud (3-3) and Megabot (4-4),
  who fires fans of cannonballs, leaps with a shockwave and then overheats.
  Dodge the attack, then stomp or ground-pound the boss while it is dazed (stars circle its head); three hits
  win the fight, and each hit calls in help (chestnuts, hoppers or bugs)
- The hero is a jointed puppet: knees, elbows, ankles, waist and neck bend in the run cycle and every pose, the hips
  dip so planted feet stay on the ground, eyes blink and follow nearby enemies and coins, the mouth has several shapes,
  and a scarf and a cowlick swing with the motion. Idle time brings fidgets (look around, stretch, tap a foot, wave at
  the camera) and eventually a nap; on a ledge the hero teeters and windmills
- Moves: a triple jump (land and jump again while running, the third one flips), a skid when reversing at speed with a
  side flip out of it, wall slides and wall kicks, plus the spin, ground pound and fireballs below
- Blocks, bricks, shields, springs, jelly bounce pads, moving and falling platforms, slippery ice, lava, rotating fire bars, checkpoints, flagpole finish
- Action button: a spin attack on the ground (a small hop in the air), a ground pound when high in the air.
  The pound's shockwave flattens everything nearby, spiky shells included, smashes bricks when big,
  super-bounces off springs and jelly, and a jump right after it springs higher with a flip
- Kicked enemies fly off and bowl over the ones they hit; defeats in quick succession build a combo with a bonus
- Enemies: walkers (they spot the hero and hurry), spiky shells, bouncing hoppers, Buzz the diving bug
  (buzzes, then dives at where you stood), cannons that fire cannonballs (jump, stomp or spin them away)
- Power-ups from "?" blocks: the mushroom (grow, smash bricks, survive one hit), then the fire pepper for the
  big hero (the action button throws bouncing fireballs that aim at the nearest enemy ahead; a hit costs the
  pepper, not the size), then a shield
- Friendly NPCs (Promobot, Kvak the frog, Ping the penguin, Foma the hedgehog, Murr the cat, Captain Claw the crab, Gorbi
  the camel, the snowman Plombir, granny Pryanya and the gingerbread kids, the gummy-bear baker, grandpa Turtle, Inka the
  octopus, Splash the dolphin, mama Zyuzya the alien and more) give hints and quests in speech bubbles, some hand out a
  shield
- Dino: a rideable companion (faster, higher jump, one extra jump in the air, stomps spiky enemies; runs off when you get hit)
- Iskra: a helper star that pulls in nearby coins and catches one fall into a pit or lava per checkpoint
- Lira: a fairy who flies out of every castle and thanks the hero in the last one
- Collectibles are the Promobile mark
- Touch controls on phones (left thumb stick, jump and action buttons, swipe to turn the camera; in a car, arrows for
  the wheel on the left and gas, brake, drift and nitro on the right);
  on desktop WASD or arrows, Space to jump, Shift or F for the action button (in a tank, the gun; on a KV-44,
  a salvo, with C for its grenade launcher and R for its rockets), mouse drag or Q/E for the
  camera, V for a ride, N for a car's nitro, G to wave to friends, X for the guns in any world; with the guns a click to aim with the mouse, the
  left button to fire, the right one or C for the scope, 1–4 or the wheel for a slot, R to reload

## Play

Open the GitHub Pages site on a phone. On iPhone use Safari → Share → Add to Home Screen
to launch it full screen like an app.

A home-screen app keeps the page it loaded once, so it can miss a new version. The title screen looks for a newer one
(on start, when the app comes back to the front and when a game returns to the title) and then lights up its
"Обновить игру" button in gold; the button always downloads the page past every cache and restarts it. Progress stays,
it lives in the browser's storage.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Credits

The Neon Sentinel (`models/sentinel.glb`) was generated in [Meshy](https://www.meshy.ai) from a photo of a toy and given to
the game by its author. Changes: simplified from two million triangles to forty thousand, painted in vertex colours from
that photo (laid over the faces it can see; black armour where it cannot), the screens and the core split off to glow,
weights for the game's rig baked in, meshopt compression. His look follows the TV Men of Skibidi Toilet (DaFuq!?Boom!).

The Mario model is ["Mario obj"](https://sketchfab.com/3d-models/mario-obj-c549d24b60f74d8f85c7a5cbd2f55d0f) by
[MatiasH290](https://sketchfab.com/matias029), licensed under
[CC BY 4.0](http://creativecommons.org/licenses/by/4.0/). Changes: turned to stand y up in metres, textures shrunk to
512 px JPEG, positions and normals quantized. Mario is a character of Nintendo.

The other characters (`models/chars/*.glb`) are low-poly models from [Poly Pizza](https://poly.pizza). Changes to every
one: parts joined into one mesh with the material colours moved into vertex colours, parts held in a hand or worn on the
head bound to that joint, only the animations the game plays kept, heavy ones simplified, textures shrunk to 256 px
WebP, meshopt compression; the frog recoloured green and the spiky blob purple, the penguin's ice floe removed.

| In the game | Model | Author | Licence |
|---|---|---|---|
| Квак and the frogs | [Frog](https://poly.pizza/m/37wofOCOzG) | Quaternius | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Пинг and the penguins | [Peppermint Penguin](https://poly.pizza/m/dLdYN_-2dlE) | Damon Pidhajecky | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| Фома and the hedgehogs | [Hedgehog](https://poly.pizza/m/8UNni5IvK_c) | Poly by Google | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| Мурр and the cats | [Cat](https://poly.pizza/m/4Pp1CY3bC43) | jeremy | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| Капитан Клешня and the crabs | [Crab](https://poly.pizza/m/bmZ6-LnPmp0) | jeremy | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| the camels | [Camel](https://poly.pizza/m/9mu4MbU4QtJ) | jeremy | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| Пломбир the snowman | [Snowman](https://poly.pizza/m/aVl3UrWiDg1) | jeremy | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| the gingerbread folk | [Gingerbread](https://poly.pizza/m/AoZ5bbpoqh) | Polygonal Mind | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| the gummy-bear bakers | [Gummy Bear](https://poly.pizza/m/5zl16PPAItW) | Poly by Google | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| Командир Мишка | [Panda](https://poly.pizza/m/q1uJ28Hs8T) | Quaternius | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| the sea turtles | [Turtle](https://poly.pizza/m/0Sylqo1dCfu) | jeremy | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| Инка the octopus | [Octopus](https://poly.pizza/m/6KQsV8qo5E0) | jeremy | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| Брызга the dolphin | [Dolphin](https://poly.pizza/m/7wJMjOLO72P) | jeremy | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| the aliens | [Alien](https://poly.pizza/m/HYUUkdugoP) | Quaternius | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Вождь Уга | [Characters Shaun](https://poly.pizza/m/eJFT9MxzOM) | Quaternius | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Ула | [Anne](https://poly.pizza/m/tZYaOQ4l94) | Quaternius | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Мама Бронти | [Apatosaurus](https://poly.pizza/m/fvo0x8Zk3z) | Quaternius | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| the baby dinos | [Cute Red Dino](https://poly.pizza/m/WAkBnE6ydO) | Exceptional_3D | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Дымок and Зарянка | [Dragon Evolved](https://poly.pizza/m/LlwD0QNUPj) | Quaternius | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| the dragons to ride (models/dragons, recoloured, posed by the game) | [Dragon Rigged](https://poly.pizza/m/WIOTISRjeX) | na3ee1 | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| the baby dragons | [Dragon](https://poly.pizza/m/3rUm1cN3yp) | Quaternius | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| the chestnut walkers | [Mushnub](https://poly.pizza/m/LWKmS30Xxl) | Quaternius | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Король Каштан | [Mushroom King](https://poly.pizza/m/grnFTziU8u) | Quaternius | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Колючка | [Green Spiky Blob](https://poly.pizza/m/IoWG5F9WUc) | Quaternius | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Попрыгун | [Pink Slime](https://poly.pizza/m/AyP8sQmDLh) | Quaternius | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Жужа | [Armabee](https://poly.pizza/m/42djT5zJnx) | Quaternius | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| the jellyfish | [Jellyfish](https://poly.pizza/m/dA5osnS0Rzj) | Poly by Google | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| the raptors | [Velociraptor](https://poly.pizza/m/cnlGH2UcDd) | Quaternius | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| the triceratops | [Triceratops](https://poly.pizza/m/IGvrUqGrRM) | Quaternius | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| the T-rex | [T-Rex](https://poly.pizza/m/UYtneO5FpF) | Quaternius | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| the wolves | [Wolf](https://poly.pizza/m/P1gU3Qkr9r) | Quaternius | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| the forest rabbits | [Rabbit](https://poly.pizza/m/eIA8cNdEn-4) | jeremy | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| Мегабот | [Robot Enemy Large Gun](https://poly.pizza/m/mWojM4i2IH) | Quaternius | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| the Dino kid | [Animated Platformer Character](https://poly.pizza/m/kKtL4zvS3n) | Quaternius | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |

The cars (`models/cars/*.glb`) are low-poly models from [Poly Pizza](https://poly.pizza), most of them fan models of real
cars; the names and looks of those cars belong to their makers. Changes to every one: turned to face forward and scaled
to the real car's length, its four wheels found and split off round their own axles, the rest joined into one mesh with
the material colours moved into vertex colours, heavy wheels simplified, textures shrunk to WebP, meshopt compression.

| In the game | Model | Author | Licence |
|---|---|---|---|
| the kart | [Go Kart](https://poly.pizza/m/MkByxZCSMA) | Zsky | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| Ferrari F40 | [Ferrari F40](https://poly.pizza/m/RTwim9bhNd) | PuKkBuMXDD | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| the formula car | [Racing car](https://poly.pizza/m/EMcTJiXibv) | scaranto | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| the monster truck | [Jeep](https://poly.pizza/m/etWba3RYzmi) | Gilang Romadhan | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| Lamborghini Aventador | [CAR Model](https://poly.pizza/m/5zUWP5UsLg-) | Ignition Labs | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| Nissan GT-R | [Nissan GTR](https://poly.pizza/m/a_HKCtYAv2W) | David Sirera | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| Chevrolet Camaro | [Chevrolet Camaro](https://poly.pizza/m/kVcKsd2dEk) | PuKkBuMXDD | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| Dodge Challenger | [2015 Dodge Challenger](https://poly.pizza/m/1jB8I4t5w4) | Grzybek | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| Toyota AE86 | [Toyota AE86](https://poly.pizza/m/ZEFWmOPSgh) | IvOfficial | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| DeLorean | [DeLorean DMC-12](https://poly.pizza/m/1uZKezeldGG) | David Sirera | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| Mazda RX-7 | [Mazda RX-7](https://poly.pizza/m/SnIoWlh7S2) | IvOfficial | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| Cybertruck | [Cybertruck](https://poly.pizza/m/Jpar3f32mt) | Mobolaji | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |

The Neon Bay's textures (`textures/city/`): the sky is [Kloppenheim 06 (Pure Sky)](https://polyhaven.com/a/kloppenheim_06_puresky)
by Greg Zaal; the asphalt, pavers, sand and stucco are [Asphalt 02](https://polyhaven.com/a/asphalt_02),
[Concrete Pavers 02](https://polyhaven.com/a/concrete_pavers_02), [Coast Sand 01](https://polyhaven.com/a/coast_sand_01) and
[White Stucco 02](https://polyhaven.com/a/white_stucco_02) from [Poly Haven](https://polyhaven.com); the kerbstones and the
rooms behind the windows come from the [Downtown City MegaKit](https://quaternius.itch.io/downtown-city-megakit) by
Quaternius. All are [CC0](https://creativecommons.org/publicdomain/zero/1.0/). Changes: the sky graded warmer and saved
as a 2048 px WebP, the textures shrunk to 512 px WebP (the pavers and the sand made paler), the three rooms put side by
side in one strip. The palms, buildings, ripples and neon signs are drawn by the game's code.

The Neon Bay's people (`models/chars/folk_m.glb`, `folk_f.glb`, `folk_anims.glb`) are the two superhero bodies and five
hairstyles of the [Universal Base Characters](https://quaternius.itch.io/universal-base-characters) and thirteen clips of
the [Universal Animation Library](https://quaternius.itch.io/universal-animation-library) (idle, walk, jog, sprint,
talking, sitting, driving, dance, a fall, a hit, pistol idle and shot, swim), both by Quaternius,
[CC0](https://creativecommons.org/publicdomain/zero/1.0/). Changes: the bodies simplified to about 1,900 triangles, the
eyebrow and eye meshes dropped, the hairstyles simplified and added to each body on the head bone, every vertex given
its height and distance from the middle at rest (which the game's shader dresses), only the colour textures kept
(512 px WebP); the clips cut to the body bones (no fingers), resampled, meshopt compression.
