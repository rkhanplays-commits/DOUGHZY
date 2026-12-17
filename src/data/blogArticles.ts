import {
  BROWN_BUTTER_IMAGE,
  DOUBLE_FUDGE_IMAGE,
  EXPERIENCE_POUR_IMAGE,
} from './cookies.ts';

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  pullQuote?: string;
}

export interface BlogArticle {
  id: string;
  slug: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  title: string;
  subtitle: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  ctaLabel: string;
  featuredCookies: string[];
  handwrittenNote: string;
  intro: string[];
  sections: ArticleSection[];
  closingNote: string;
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'brown-butter-chocolate-chip-craft',
    slug: 'the-art-of-brown-butter-chocolate-chip-cookies',
    category: 'Bakehouse Craft',
    readTime: '6 min read',
    date: 'December 2026',
    author: 'DOUGHZY Kitchen',
    title: 'The Art of the Brown Butter Chocolate Chip Cookie (and Why Patience Makes the Crumb)',
    subtitle: 'From toasted milk solids and 24-hour rested dough to the joy of a warm Single Serve Cookie.',
    excerpt:
      'Every cookie boutique has a signature heartbeat. For DOUGHZY, it starts with butter simmering in a heavy pan until it smells like toasted hazelnuts, transforming our Brown Butter Chocolate Chip and Single Serve Cookies into pure golden comfort.',
    coverImage: BROWN_BUTTER_IMAGE,
    coverAlt: 'Brown butter chocolate chip cookie with glossy dark chocolate and sea salt',
    ctaLabel: 'Read brown butter cookie story',
    featuredCookies: ['Brown Butter Chocolate Chip', 'Single Serve Cookie', 'Salted Caramel Cookie'],
    handwrittenNote: 'Toasted butter changes everything ♡',
    intro: [
      'A classic chocolate chip cookie looks deceptively simple on paper: butter, sugar, flour, eggs, vanilla, and chocolate. Yet anyone who has pulled a mediocre tray out of the oven knows how wide the gulf is between a biscuit that merely satisfies a sweet tooth and one that stops an entire room mid-sentence.',
      'At DOUGHZY, our Brown Butter Chocolate Chip cookie is the benchmark by which every other flavour in our boutique is measured. Before a single scoop of flour hits the bowl, we spend ten quiet minutes standing over the stove watching real cultured butter foam, crackle, and turn the colour of warm amber.',
    ],
    sections: [
      {
        heading: 'Why Does Browning the Butter Change the Flavour Forever?',
        paragraphs: [
          'Standard butter is roughly eighty percent fat and nearly twenty percent water and milk solids. When you cream cold or softened butter straight with sugar, you get lift and lightness, which has its place. When you melt butter slowly and keep cooking it past the boil, two magical things happen: the water evaporates, concentrating the richness, and the tiny milk solids sink to the bottom of the pan and toast.',
          'Those golden-brown specks carry notes of roasted hazelnut, butterscotch, and warm toffee. Folded into dark brown sugar and a whisper of flaky sea salt, browned butter gives our Brown Butter Chocolate Chip cookie a depth that tastes almost caramelised—even before it touches the oven.',
        ],
        pullQuote:
          'We pull the pan off the heat the exact second the kitchen smells like toasted hazelnuts—never a moment later.',
      },
      {
        heading: 'What Ingredients Go Into Every DOUGHZY Brown Butter Chocolate Chip Cookie?',
        paragraphs: [
          'Every batch starts with real cultured European-style butter, unbleached pastry flour, dark muscovado brown sugar, farm-fresh eggs, pure Madagascar vanilla, flaky Maldon sea salt, and hand-chopped 70% dark couverture chocolate. Commercial chocolate chips are formulated with stabilizers so they keep their conical shape under heat, whereas chopped chocolate bars surrender to the oven.',
          'In our kitchen, we hand-chop bittersweet dark chocolate so every batch has a mix of thick jagged chunks and delicate shards. The shards melt right into the dough, marbling the crumb, while the larger chunks settle into generous, glossy pools that stay soft long after the tray cools.',
        ],
      },
      {
        heading: "Why Choose Our 24-Hour Cold-Rested Dough and Single Serve Cookie?",
        paragraphs: [
          'Freshly mixed cookie dough is eager, pale, and slightly chaotic. Give that same dough twenty-four hours in a cold chill box, and flour proteins hydrate evenly while the starches break down into simpler sugars. The result when baked at high heat is our signature contrast: crisp, lacy caramelised edges guarding a thick, chewy centre.',
          'That exact dough philosophy also inspired our Single Serve Cookie—one giant, generously proportioned bake made purely for one. Sometimes you do not want to negotiate over the last piece on a plate or portion out a dozen treats for the week. You want one warm, golden cookie with crispy edges, a deeply tender middle, and zero obligation to share. Paired with a sprinkle of Maldon salt—or echoed in our Salted Caramel Cookie—it turns an ordinary Tuesday evening into a small ritual.',
        ],
      },
    ],
    closingNote:
      'Next time you break open a DOUGHZY Brown Butter Chocolate Chip cookie, look closely at the tiny toasted amber flecks inside the golden crumb. That is patience you can taste.',
  },
  {
    id: 'molten-nutella-double-fudge-brookies',
    slug: 'from-molten-nutella-to-double-chocolate-fudgy-cocoa-cravings',
    category: 'Chocolate Notes',
    readTime: '7 min read',
    date: 'December 2026',
    author: 'DOUGHZY Kitchen',
    title: 'From Molten Nutella to Double Chocolate Fudgy: Inside Our Deepest Cocoa Cravings',
    subtitle: 'How we balance fudge-like centres, stuffed hazelnut cores, and half-brownie Brookies without ever tasting overly sweet.',
    excerpt:
      'Some days call for golden brown sugar, and other days demand unapologetic chocolate in every layer. Here is how we craft our Double Chocolate Fudgy, Nutella Stuffed Cookie, Triple Chocolate, and Brookie favourites.',
    coverImage: DOUBLE_FUDGE_IMAGE,
    coverAlt: 'Broken dark chocolate cookie revealing a soft fudgy centre on parchment',
    ctaLabel: 'Read molten chocolate & brookie guide',
    featuredCookies: [
      'Double Chocolate Fudgy',
      'Nutella Stuffed Cookie',
      'Brookie',
      'Triple Chocolate Cookie',
    ],
    handwrittenNote: 'Made for the chocolate obsessed ♡',
    intro: [
      'Chocolate desserts fail for one common reason: they mistake sweetness for richness. Too much white sugar masks the complexity of real cocoa, leaving you with a one-note bite that feels heavy instead of indulgent.',
      'Across DOUGHZY’s dark chocolate collection—from our Double Chocolate Fudgy and Triple Chocolate Cookie to our molten Nutella Stuffed Cookie and classic Brookie—we treat chocolate like espresso or fine olive oil. We layer different cocoa percentages, roast notes, and textures so every bite feels balanced, velvety, and dangerously easy to finish.',
    ],
    sections: [
      {
        heading: 'Building the Intensely Fudgy Centre',
        paragraphs: [
          'Our Double Chocolate Fudgy cookie walks a fine line between a crinkled bakery cookie and the centre square of a warm fudge brownie. We use deeply alkalised Dutch-process cocoa for its dark mahogany hue and smooth, mellow roundness, paired with melted dark chocolate folded straight into the batter.',
          'The secret is timing: we underbake by roughly ninety seconds compared to a classic dough. As the cookie rests on the warm stone tray outside the oven, the outer rim sets into a delicate brownie-like crust while the interior stays glossy, dense, and spoonably soft.',
        ],
        pullQuote:
          'A great chocolate cookie should never taste chalky—it should melt on the tongue like warm truffle ganache.',
      },
      {
        heading: 'The Secret to an Oozing Nutella Stuffed Cookie',
        paragraphs: [
          'Stuffing a cookie sounds effortless until you try baking hazelnut spread directly inside warm dough—more often than not, it dries out or bubbles through the crust. In our bakehouse, generous domes of hazelnut-chocolate cream are scooped onto parchment and frozen solid before they ever meet the dough.',
          'We wrap each frozen dome in thick, buttery vanilla-brown-sugar dough loaded with dark chocolate flecks, then chill the whole parcel a second time. In the oven, the outer dough bakes into a sturdy golden shell just as the cold centre softens into a warm, flowing river of molten Nutella.',
        ],
      },
      {
        heading: 'Brookies & Triple Chocolate: Why Texture Matters',
        paragraphs: [
          'Every baker eventually faces the eternal dessert dilemma: brownie or cookie? Our Brookie refuses to choose. By marrying two distinct batters—a shiny, crackle-topped dark fudge brownie batter alongside our chewy chocolate chip dough—each cookie delivers chewy edges, fudgy density, and buttery crunch in a single bite.',
          'And when even two chocolates are not enough, our Triple Chocolate Cookie layers 70% dark chunks, creamy milk chocolate squares, and caramelised white chocolate drops into one cocoa-rich dough. Each chocolate melts at a slightly different temperature, creating pockets of bittersweet snap beside ribbons of milky warmth.',
        ],
      },
    ],
    closingNote:
      'Break any of our chocolate bakes in half while still slightly warm, and watch the steam rise from the cocoa crumb—that is our favourite view in the kitchen.',
  },
  {
    id: 'inside-a-cookie-boutique-dessert-flavours',
    slug: 'inside-a-small-batch-cookie-boutique-red-velvet-tiramisu-and-beyond',
    category: 'Boutique Stories',
    readTime: '6 min read',
    date: 'December 2026',
    author: 'DOUGHZY Kitchen',
    title: 'Inside a Small-Batch Cookie Boutique: Turning Classic Desserts into Handheld Joy',
    subtitle: 'Why Red Velvet, Tiramisu, Biscoff, Cookies & Cream, and Strawberry Cheesecake belong in cookie form.',
    excerpt:
      'An independent cookie boutique should feel like a cosy patisserie crossed with a home kitchen. Step behind our counter to see how beloved café desserts inspire Red Velvet, Tiramisu, Biscoff, and Strawberry Cheesecake cookies.',
    coverImage: EXPERIENCE_POUR_IMAGE,
    coverAlt: 'Open bakery box of assorted cookies drizzled with melted dark chocolate',
    ctaLabel: 'Read cookie boutique flavour story',
    featuredCookies: [
      'Red Velvet Cookie',
      'Tiramisu Cookie',
      'Biscoff Cookie',
      'Cookies & Cream',
      'Strawberry Cheesecake Cookie',
    ],
    handwrittenNote: 'Happiness comes in cookie-shaped packages ♡',
    intro: [
      'When we imagined DOUGHZY, we never wanted a sterile bakery counter with rows of identical, assembly-line pastries. We pictured the warmth of a vintage patisserie where someone remembers your favourite flavour, ties every kraft box by hand, and greets you with the scent of vanilla bean and warm butter.',
      'Part of the magic of a cookie boutique is creative playfulness—taking iconic plated desserts that usually require a fork and a quiet table, and reimagining them inside a soft, thick, handheld cookie you can enjoy on a sunny walk.',
    ],
    sections: [
      {
        heading: 'Why Choose Our Cookie Boutique Over Ordinary Factory Cookies?',
        paragraphs: [
          'Baking in small trays means we notice the details machines miss: whether the afternoon humidity calls for five extra minutes in the chiller, whether a batch of Red Velvet needs an extra pinch of sea salt, or whether a fresh ribbon of melted chocolate looks just right drizzled across an assorted gift box.',
          'At DOUGHZY, there are no preservatives, artificial shortcuts, or flat factory biscuits—just honest patisserie ingredients, thoughtful dessert inspiration, and warm cookies baked with a whole lot of love.',
        ],
        pullQuote:
          'We want every specialty flavour to taste unmistakably like the dessert that inspired it—never artificial, always homemade.',
      },
      {
        heading: "What's Inside Our Red Velvet, Tiramisu & Strawberry Cheesecake Cookies?",
        paragraphs: [
          'True Red Velvet has never been about food colouring; it is about that unmistakable balance between gentle buttermilk tang, light cocoa warmth, and sweet vanilla cream. Our Red Velvet Cookie pairs a plush, velvety crumb with real white chocolate chunks and a cream-cheese-inspired centre that melts gently in the middle.',
          'Our Tiramisu Cookie is crafted with finely ground dark roast espresso, silky mascarpone-inspired cream, and bitter-sweet Dutch cocoa dusting, while our Strawberry Cheesecake Cookie blends sun-ripened berry preserve, tangy cream filling, and a buttery biscuit-dough base.',
        ],
      },
      {
        heading: 'How Do Small-Batch Bakes Keep Biscoff and Cookies & Cream So Fresh?',
        paragraphs: [
          'Every tray is scooped, stuffed, and baked in timed waves throughout the day rather than stored for days in plastic wrap. That keeps our Biscoff Cookie—loaded with warm cinnamon-caramel speculoos butter and a crisp biscuit crown—soft inside with toasted edges.',
          'The same rhythm protects the crunch in our Cookies & Cream: folding dark cocoa sandwich wafer pieces into fresh vanilla bean dough right before baking preserves their snappy texture inside a pillowy-soft crumb.',
        ],
      },
    ],
    closingNote:
      'Whether you come in for a timeless Brown Butter Chocolate Chip or leave with a box tucked full of Tiramisu, Biscoff, and Red Velvet, there is always something warm waiting on our rack.',
  },
];
