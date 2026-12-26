import {platforms} from './platforms.mjs'
// Each ID has one home. Related sections reuse the same tile when filtered.
export const catalog = {
  "Interface": {
    "Navigation": "home search menu more breadcrumbs external-link back forward up down chevron-left chevron-right chevron-up chevron-down double-left double-right refresh",
    "Controls": "pointer hand undo redo filter clear-filter sort zoom-in zoom-out expand fullscreen-exit close plus minus caret-down drag-handle toggle-off toggle-on checkbox checkbox-checked radio-button radio-selected dropdown sliders settings",
    "Gallery views": "grid compact-grid mosaic masonry list details cards table columns split-view carousel filmstrip",
    "Status & alerts": "info alert bell warning yield stop-sign no-entry prohibited caution red-flag success error question exclamation new",
    "Accessibility": "contrast text-size wheelchair hearing braille sign-language audio-description reduced-motion hearing-aid white-cane guide-dog accessible-parking keyboard-focus read-aloud captions"
  },
  "Files & Editing": {
    "Files & folders": "folder folder-open save copy trash document pdf zip spreadsheet code-file image-file new-folder new-file rename duplicate move restore empty-trash",
    "Text editing": "bold italic underline strikethrough align-left align-center align-right align-justify indent-increase indent-decrease"
  },
  "Computers & Technology": {
    "Hardware": "chip motherboard ram computer-fan computer-tower keyboard mouse printer ethernet-plug webcam usb-stick server-rack hard-drive network-drive",
    "Devices": "robot smartphone tablet smartwatch",
    "Web & connectivity": "earth browser share rss link upload download cloud wi-fi router qr-code bluetooth airplane-mode signal-none signal-low signal-medium signal-high offline cloud-upload cloud-download cloud-sync hotspot disconnected vpn",
    "Power": "battery-empty battery-low battery-half battery battery-full battery-charging",
    "Development": "terminal git-branch git-commit git-merge database api bug brackets html css javascript json pull-request code-fork command-key",
    "Security & privacy": "lock unlocked key eye eye-off shield incognito fingerprint"
  },
  "Retro Computing": {
    "Classic hardware": "pc crt-monitor floppy-drive cd-rom fax-machine pager macintosh laptop test-pattern joystick floppy-525 computer-virus screensaver recycle-bin trackball wired-mouse dot-matrix disk-drive cassette-player boombox camcorder pocket-calculator handheld-console pda flip-phone",
    "Classic operating systems": "desktop window-minimize window-maximize window-restore window-close control-panel task-manager system-preferences command-prompt blue-screen sad-computer happy-computer bomb-error beach-ball",
    "Old internet": "guestbook modem dial-up guest-counter web-ring construction www error-404 broken-link download-manager popup-window chatroom payphone homepage-badge gif jpg jpeg maintenance site-award hyperlink visitor-pass web-directory search-engine popup-blocker buddy-list pixel-heart download-disk",
    "Internet culture": "flying-toaster troll lurker spam-can broken-image busy-cursor blinking-cursor captcha smiley-badge web-crawler loading-bar spider-web"
  },
  "Communication": {
    "Mail": "mail open-mail unread-mail inbox outbox reply reply-all forward-mail attachment send spam postcard",
    "Messaging": "chat chat-bubbles thought-bubble typing phone video-call broadcast notifications-off",
    "People & accounts": "profile readers login logout add-user remove-user user-settings verified-account"
  },
  "Publishing & Creativity": {
    "Writing": "note pencil type typewriter draft quote fountain-pen pen",
    "Publishing": "subscribe newspaper archive tag bookmark published sources correction breaking pushpin",
    "Books & reading": "books open-book hardcover reading-list e-reader audiobook library ribbon-marker page-turn reading-time",
    "Art & design": "paintbrush palette picture-frame museum sculpture eraser eyedropper paint-bucket spray-can ruler crop layers selection-marquee transparency color-wheel lasso anchor-point gradient rotate-left rotate-right flip-horizontal flip-vertical swatches pixel-grid opacity",
    "Photography": "camera aperture focus camera-flash instant-camera negative tripod photo-album panorama self-timer lens"
  },
  "Music & Entertainment": {
    "Instruments": "guitar piano grand-piano electric-guitar bass-guitar banjo accordion flute harmonica tambourine maracas bongos drums trumpet saxophone violin synthesizer",
    "Music notation": "musical-note musical-notes treble-clef bass-clef sheet-music sharp flat natural quarter-rest",
    "Audio": "headphones microphone cassette radio vinyl-record speaker equalizer waveform mixing-console turntable jukebox mp3-player studio-microphone reel-to-reel audio-plug drum-machine microphone-off tuning-fork earbuds amplifier",
    "Playback": "mute volume-low volume-medium volume-high play pause stop record fast-forward rewind skip-backward skip-forward replay repeat shuffle eject playlist",
    "Film, TV & theater": "tv film remote watchlist popcorn clapperboard vhs-tape theater-masks ticket-stub"
  },
  "Games & Sports": {
    "Video games": "gamepad arcade-cabinet pixel-invader treasure-chest extra-life",
    "Board games": "dice-1 dice-2 dice-3 dice-4 dice-5 dice-6 chess-pawn chess-knight chess-rook chess-bishop chess-queen chess-king puzzle-piece domino",
    "Cards & casino": "playing-cards suit-spades suit-hearts suit-diamonds suit-clubs poker-chip",
    "Sports & athletics": "baseball baseball-glove home-plate football football-helmet field-goal basketball soccer-ball scoreboard standings pennant whistle jersey eight-ball target trophy bowling ping-pong skateboard"
  },
  "Business & Finance": {
    "Commerce": "wallet shopping-cart shopping-bag credit-card cash coins receipt price-tag package storefront bank",
    "Currency": "dollar euro pound yen rupee won peso ruble",
    "Cryptocurrency": "bitcoin ethereum solana xrp dogecoin litecoin tether usd-coin",
    "Data & charts": "bar-chart trend pie-chart line-graph histogram funnel percentage trending-down",
    "Productivity": "calculator clipboard checklist filing-cabinet briefcase paper-stack binder sticky-tape paper-shredder push-button stamp"
  },
  "Faces & Expressions": {
    "Faces": "smile wink joy heart-eyes cool surprised sad angry grin thinking nervous sleeping neutral tongue halo devilish facepalm shrug rolling-eyes melting-face nerd clown scream pleading upside-down zipper-mouth salute monocle mind-blown raised-eyebrow",
    "Gestures": "thumbs-up thumbs-down peace wave point-right point-left point-up point-down folded-hands muscle devil-horns fist clap ok-hand raised-hands handshake love-you fingers-crossed",
    "Reactions": "heart eyes fire hundred broken-heart balloon party-popper gem",
    "Fantasy": "alien wizard dragon unicorn fairy vampire zombie magic-wand crystal-ball"
  },
  "Nature & Animals": {
    "Animals": "cat dog elephant gorilla goat fox frog snake dinosaur paw bee butterfly pig cow rabbit bear panda ladybug",
    "Birds": "owl duck chicken penguin bird eagle parrot swan flamingo peacock chick rooster dove crow",
    "Marine life": "whale turtle octopus shark crab fish tropical-fish dolphin pufferfish jellyfish squid lobster shell seal coral",
    "Plants & garden": "flower sunflower leaf tree plant mushroom seedling cactus tulip rose blossom pine-tree palm-tree maple-leaf watering-can sunflower-seeds",
    "Weather & sky": "wave-crest sun sunrise sunset storm lightning-bolt rain snow fog partly-sunny cloudy-night wind temperature humidity umbrella snowflake rainbow tornado hurricane hail freezing-rain heat-wave cold-snap wind-sock rain-gauge aurora"
  },
  "Science & Health": {
    "Science": "microscope atom dna test-tube magnet petri-dish flask robot-arm",
    "Space & astronomy": "telescope satellite satellite-dish planet moon rocket eclipse astronaut ufo comet meteor galaxy black-hole shooting-star",
    "Moon phases": "new-moon waxing-crescent first-quarter waxing-gibbous full-moon waning-gibbous last-quarter waning-crescent",
    "Health": "brain pill syringe bandage stethoscope heart-pulse blood-drop tooth medical-kit crutch face-mask"
  },
  "Food & Drink": {
    "Meals & snacks": "fortune-cookie pizza-slice hamburger hot-dog takeout-box taco fries sushi egg cheese sandwich bread croissant ramen pancakes pretzel donut cake cookie ice-cream chocolate",
    "Drinks": "coffee tea milk bubble-tea soda-can beer-mug wine-glass cocktail",
    "Fruit": "apple strawberry banana orange lemon grapes watermelon pear cherries pineapple peach kiwi",
    "Vegetables": "avocado tomato carrot corn eggplant hot-pepper potato broccoli garlic onion",
    "Kitchen": "fork-and-knife spoon kitchen-knife frying-pan cooking-pot tea-kettle salt pepper chopsticks bowl-with-spoon plate"
  },
  "Travel & Places": {
    "Transportation": "car car-front airplane train bicycle sailboat subway motorcycle pickup-truck taxi ambulance fire-engine helicopter ship bus truck tractor scooter canoe hot-air-balloon cable-car police-car bullet-train",
    "Buildings & landmarks": "office-building hospital school factory castle church hotel post-office cottage abandoned-house courthouse department-store city-skyline night-skyline cabin lighthouse stadium radio-tower statue-of-liberty moai fountain bridge ferris-wheel circus-tent",
    "Places": "mountain desert-island campsite train-station gas-station crosswalk barber-pole bus-stop",
    "Maps & directions": "globe location traffic-light treasure-map compass map directions street-map waypoint road tunnel north rail-crossing traffic-cone signpost milestone coordinates",
    "Flags": "argentina australia belgium brazil canada china denmark finland france germany greece iceland india ireland israel italy jamaica japan mexico netherlands new-zealand nigeria norway pakistan philippines poland portugal puerto-rico singapore south-africa south-korea spain sweden switzerland taiwan turkey ukraine united-kingdom united-states vietnam"
  },
  "Objects & Everyday Life": {
    "Household": "light-switch rubber-duck lava-lamp washing-machine fridge microwave coffee-maker blender floor-lamp vacuum alarm-radio",
    "Clothing & accessories": "backpack sunglasses t-shirt sneakers crown top-hat graduation-cap necktie watch",
    "Office supplies": "scissors stapler index-cards pushpin-board highlighter binder-clip desk-calendar glue",
    "Workshop": "wrench hammer screwdriver flashlight ladder toolbox saw axe pickaxe nut-and-bolt pliers drill brick tool-belt level safety-vest",
    "Crafts": "yarn thread sewing-needle safety-pin knot buttons measuring-tape origami paint-tube embroidery",
    "Time": "clock calendar alarm-clock hourglass hourglass-full hourglass-empty clock-1 clock-2 clock-3 clock-4 clock-5 clock-6 clock-7 clock-8 clock-9 clock-10 clock-11 clock-12 stopwatch timer",
    "Outdoor gear": "binoculars anchor lifebuoy"
  },
  "Symbols & Celebrations": {
    "Shapes": "square square-outline square-dashed circle circle-outline circle-dashed",
    "Symbols": "star shamrock sparkles infinity idea keyhole checkered-flag",
    "Celebrations": "gift disco-ball fireworks",
    "Halloween": "ghost skull jack-o-lantern pumpkin bat witch-hat cauldron coffin tombstone mummy black-cat candy potion skull-and-bones",
    "Christmas": "christmas-tree snowman candy-cane santa santa-hat reindeer stocking ornament wreath gingerbread sleigh holiday-lights snow-globe"
  }
}

const platformSections = {}
for (const {id,section} of platforms) (platformSections[section]??=[]).push(id)
catalog['Social & Platforms']=Object.fromEntries(Object.entries(platformSections).map(([key,ids])=>[key,ids.join(' ')]))

const crossListings = {
  "Navigation": "directions compass signpost",
  "Controls": "window-minimize window-maximize window-close window-restore move flip-horizontal flip-vertical",
  "Status & alerts": "notifications-off verified-account loading-bar error-404 maintenance",
  "Accessibility": "keyboard headphones microphone microphone-off",
  "Files & folders": "download upload archive clipboard",
  "Text editing": "type pencil pen eraser copy undo redo",
  "Hardware": "floppy-drive floppy-525 cd-rom laptop trackball wired-mouse dot-matrix disk-drive",
  "Devices": "laptop desktop macintosh pc pda flip-phone pager camera watch mp3-player headphones",
  "Web & connectivity": "modem dial-up satellite-dish radio-tower",
  "Development": "command-prompt qr-code",
  "Security & privacy": "vpn login logout captcha keyhole",
  "Classic hardware": "keyboard mouse printer terminal hard-drive cassette radio vinyl-record typewriter",
  "Old internet": "netscape-navigator internet-explorer myspace aim icq msn-messenger rss browser link earth globe spam web-crawler broken-image outbox fax-machine",
  "Internet culture": "ghost alien robot pc rubber-duck",
  "Mail": "subscribe fax-machine pager",
  "Messaging": "chatroom buddy-list guestbook reply reply-all send pager",
  "People & accounts": "visitor-pass fingerprint",
  "Writing": "clipboard highlighter page-turn",
  "Publishing": "rss mail share books typewriter",
  "Books & reading": "bookmark",
  "Art & design": "origami paint-tube embroidery scissors camera",
  "Photography": "film camcorder clapperboard",
  "Instruments": "tuning-fork microphone headphones",
  "Audio": "boombox cassette-player musical-notes musical-note synthesizer guitar mute volume-low volume-medium volume-high",
  "Playback": "remote tv radio cassette-player mp3-player",
  "Film, TV & theater": "camcorder captions camera play cassette-player",
  "Video games": "joystick handheld-console trophy",
  "Cards & casino": "dice-1 dice-2 dice-3 dice-4 dice-5 dice-6",
  "Sports & athletics": "checkered-flag stadium bar-chart trend",
  "Commerce": "dollar bitcoin",
  "Productivity": "calendar alarm-clock pen note folder desk-calendar",
  "Faces": "ghost skull alien robot troll",
  "Reactions": "alert thumbs-up thumbs-down muscle thought-bubble",
  "Fantasy": "ghost skull bat witch-hat black-cat cauldron potion troll",
  "Animals": "bat reindeer black-cat guide-dog web-crawler",
  "Birds": "rubber-duck",
  "Marine life": "wave-crest",
  "Plants & garden": "pumpkin apple carrot",
  "Weather & sky": "moon eclipse full-moon snowman snow-globe",
  "Science": "telescope brain syringe pill satellite rocket",
  "Space & astronomy": "alien earth globe full-moon",
  "Health": "hospital ambulance hearing-aid wheelchair",
  "Meals & snacks": "candy gingerbread popcorn",
  "Kitchen": "microwave fridge coffee-maker blender",
  "Transportation": "bus-stop train-station gas-station",
  "Buildings & landmarks": "museum library bank storefront",
  "Maps & directions": "earth",
  "Flags": "red-flag checkered-flag pennant",
  "Clothing & accessories": "santa-hat smartwatch safety-vest",
  "Office supplies": "pencil note pushpin stamp clipboard sticky-tape binder paper-stack",
  "Workshop": "ruler scissors",
  "Time": "watch smartwatch desk-calendar alarm-radio reading-time",
  "Celebrations": "balloon party-popper heart cake crown",
  "Halloween": "zombie vampire wizard web-crawler spider-web troll",
  "Christmas": "gift snow snowflake bell candy"
}

// IDs introduced in the most recent batch, independent of their browsing order.
const recent = new Set([
  "trackball wired-mouse dot-matrix computer-tower disk-drive computer-fan smiley-badge web-crawler loading-bar fax-machine",
  "spider-web smartphone tablet smartwatch router qr-code brain petri-dish flask satellite-dish",
  "robot-arm salute monocle mind-blown raised-eyebrow thought-bubble rubber-duck disco-ball fortune-cookie treasure-map",
  "flying-toaster electric-guitar bass-guitar banjo accordion flute harmonica tambourine maracas bongos",
  "grand-piano musical-notes treble-clef bass-clef sheet-music equalizer waveform mixing-console turntable jukebox",
  "mp3-player sharp flat natural quarter-rest bat witch-hat cauldron coffin tombstone",
  "mummy black-cat candy potion skull-and-bones santa santa-hat reindeer stocking ornament",
  "wreath gingerbread sleigh holiday-lights snow-globe united-states canada mexico brazil argentina",
  "united-kingdom france germany italy spain japan india china south-korea australia",
  "new-zealand portugal ireland belgium netherlands sweden norway finland denmark iceland",
  "switzerland greece ukraine poland turkey israel south-africa jamaica puerto-rico taiwan",
  "philippines singapore pakistan vietnam nigeria braille sign-language audio-description reduced-motion hearing-aid",
  "white-cane guide-dog accessible-parking keyboard-focus read-aloud aperture focus camera-flash instant-camera negative",
  "tripod photo-album panorama self-timer lens studio-microphone reel-to-reel audio-plug synthesizer drum-machine",
  "microphone-off tuning-fork earbuds amplifier lasso anchor-point gradient rotate-left rotate-right flip-horizontal",
  "flip-vertical swatches pixel-grid opacity banana orange lemon grapes watermelon pear",
  "cherries pineapple peach kiwi avocado tomato carrot corn eggplant hot-pepper",
  "potato broccoli garlic onion fork-and-knife spoon kitchen-knife frying-pan cooking-pot tea-kettle",
  "salt pepper chopsticks bowl-with-spoon plate sandwich bread croissant ramen chocolate pancakes",
  "pretzel milk bubble-tea tea fish tropical-fish dolphin pufferfish jellyfish squid",
  "lobster shell seal coral bird eagle parrot swan flamingo peacock",
  "chick rooster dove crow seedling cactus tulip rose blossom pine-tree",
  "palm-tree maple-leaf watering-can sunflower-seeds pill syringe bandage stethoscope heart-pulse blood-drop",
  "tooth medical-kit crutch face-mask bus truck tractor scooter skateboard canoe",
  "hot-air-balloon cable-car police-car bullet-train chess-king chess-rook chess-queen chess-bishop suit-spades suit-clubs",
  "suit-diamonds domino bowling ping-pong maintenance site-award hyperlink visitor-pass web-directory search-engine",
  "popup-blocker buddy-list pixel-heart download-disk stapler index-cards pushpin-board pen highlighter binder-clip",
  "desk-calendar glue lava-lamp washing-machine fridge microwave coffee-maker blender floor-lamp vacuum",
  "alarm-radio saw axe pickaxe nut-and-bolt pliers drill brick tool-belt level",
  "safety-vest yarn thread sewing-needle safety-pin knot buttons measuring-tape origami paint-tube",
  "embroidery tornado hurricane hail freezing-rain heat-wave cold-snap wind-sock eclipse rain-gauge",
  "aurora street-map waypoint road tunnel north rail-crossing traffic-cone signpost milestone",
  "coordinates point-left point-up point-down fist clap ok-hand raised-hands handshake love-you",
  "fingers-crossed jpg jpeg"
].join(' ').split(' '))

for(const {id} of platforms) recent.add(id)
export const categories = Object.entries(catalog).flatMap(([category, sections]) =>
  Object.entries(sections).flatMap(([section, list]) =>
    list.split(' ').map(id => ({id, category, section, related: [], recent: recent.has(id)}))
  )
)
const index = new Map(categories.map(item => [item.id, item]))
const sections = new Set(categories.map(item => item.section))
for (const id of recent) if (!index.has(id)) throw Error('Missing recent icon ' + id)
for (const [section, ids] of Object.entries(crossListings)) {
  if (!sections.has(section)) throw Error('Unknown section ' + section)
  for (const id of ids.split(' ')) {
    const item = index.get(id)
    if (!item || item.section === section || item.related.includes(section)) throw Error('Invalid cross-listing ' + id)
    item.related.push(section)
  }
}
