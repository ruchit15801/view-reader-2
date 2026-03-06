export type BookSentence = {
  id: string;
  text: string;
  page: number;
};

export type BookPage = {
  page: number;
  title: string;
  sentences: BookSentence[];
};

export const BOOK_PAGES: BookPage[] = [
  {
    page: 1,
    title: "The Threshold of Quiet",
    sentences: [
      { id: "p1-s1", page: 1, text: "The door slowly opened, breathing a sliver of hallway into the room." },
      { id: "p1-s2", page: 1, text: "Cold light rested on the floorboards like a thin layer of frost." },
      { id: "p1-s3", page: 1, text: "The wind moved through the empty hall as if searching for a name." },
      { id: "p1-s4", page: 1, text: "Frames on the wall tilted by a breath you could almost hear." },
      { id: "p1-s5", page: 1, text: "Dust hung in the light like quiet constellations refusing to fall." },
      { id: "p1-s6", page: 1, text: "Far off, a kettle clicked once and forgot to boil." },
      { id: "p1-s7", page: 1, text: "Every sound seemed wrapped in paper, unfolding slowly at the edges." },
      { id: "p1-s8", page: 1, text: "On the table, a single page waited, patient as a held breath." }
    ]
  },
  {
    page: 2,
    title: "Corridor of Echoes",
    sentences: [
      { id: "p2-s1", page: 2, text: "The corridor stretched ahead, thin as a line of ink on handmade paper." },
      { id: "p2-s2", page: 2, text: "Footsteps did not quite echo; they only suggested the idea of sound." },
      { id: "p2-s3", page: 2, text: "Along the walls, paint had softened into the color of forgotten letters." },
      { id: "p2-s4", page: 2, text: "A window at the far end trembled with a hesitant, silver light." },
      { id: "p2-s5", page: 2, text: "Somewhere below, porcelain chimed against porcelain, then stilled." },
      { id: "p2-s6", page: 2, text: "The air smelled faintly of rain that had not yet begun." },
      { id: "p2-s7", page: 2, text: "Each step forward felt like turning a fragile, translucent page." },
      { id: "p2-s8", page: 2, text: "Behind, the open door narrowed to a memory of its own outline." }
    ]
  },
  {
    page: 3,
    title: "Room of Unsent Letters",
    sentences: [
      { id: "p3-s1", page: 3, text: "The room beyond was stitched together from quiet and paper." },
      { id: "p3-s2", page: 3, text: "Stacks of envelopes leaned against one another, fragile architecture of maybe." },
      { id: "p3-s3", page: 3, text: "Ink stains bloomed on the desk like small, nocturnal gardens." },
      { id: "p3-s4", page: 3, text: "A pen slept beside an unfinished sentence, its nib dark with waiting." },
      { id: "p3-s5", page: 3, text: "The air carried the dry sweetness of paper left too long in the sun." },
      { id: "p3-s6", page: 3, text: "Shadows of leaves moved across the wall like thoughts changing their minds." },
      { id: "p3-s7", page: 3, text: "Nothing here had been thrown away, only postponed into forever." },
      { id: "p3-s8", page: 3, text: "On the floor, an envelope lay open, as if listening for an answer." }
    ]
  },
  {
    page: 4,
    title: "Ink Between Heartbeats",
    sentences: [
      { id: "p4-s1", page: 4, text: "You touched the desk and the dust shifted, revealing thin scars of ink." },
      { id: "p4-s2", page: 4, text: "Every line written here seemed to have bled slightly into the grain." },
      { id: "p4-s3", page: 4, text: "Some words had blurred, as though they had tried once to escape." },
      { id: "p4-s4", page: 4, text: "Others remained sharp, quiet blades still willing to cut the air." },
      { id: "p4-s5", page: 4, text: "You could almost hear the rhythm of the writer’s breath between sentences." },
      { id: "p4-s6", page: 4, text: "The silence here did not feel empty; it felt carefully underlined." },
      { id: "p4-s7", page: 4, text: "In one corner, ink had pooled into the shape of a small, dark moon." },
      { id: "p4-s8", page: 4, text: "If you listened closely, each stain told a story it refused to repeat." }
    ]
  },
  {
    page: 5,
    title: "Windows That Remember Rain",
    sentences: [
      { id: "p5-s1", page: 5, text: "By the window, glass held onto the ghosts of old storms." },
      { id: "p5-s2", page: 5, text: "Faint trails of dried water ran down like punctuation half erased." },
      { id: "p5-s3", page: 5, text: "Outside, the sky hovered in a shade between apology and confession." },
      { id: "p5-s4", page: 5, text: "Trees leaned toward the house as if pressing their ears to its stories." },
      { id: "p5-s5", page: 5, text: "Your reflection floated on the glass, thin as ink in cold water." },
      { id: "p5-s6", page: 5, text: "For a moment, you could not tell whether the world was waiting in or out." },
      { id: "p5-s7", page: 5, text: "A single leaf clung to the sill, shivering with silent determination." },
      { id: "p5-s8", page: 5, text: "Somewhere, thunder rolled over a horizon you could only imagine." }
    ]
  },
  {
    page: 6,
    title: "Shelves of Sleeping Voices",
    sentences: [
      { id: "p6-s1", page: 6, text: "Books lined the walls, spines leaning like shoulders in a crowded room." },
      { id: "p6-s2", page: 6, text: "Gold letters had faded into soft, unreadable constellations." },
      { id: "p6-s3", page: 6, text: "Pages rustled faintly when you passed, as if adjusting in their sleep." },
      { id: "p6-s4", page: 6, text: "One book lay open on the floor, a quiet mouth mid‑sentence." },
      { id: "p6-s5", page: 6, text: "The air here tasted of age and wildflowers pressed into margins." },
      { id: "p6-s6", page: 6, text: "Ink had softened from black to the color of late evening." },
      { id: "p6-s7", page: 6, text: "You felt surrounded not by stories, but by the space between them." },
      { id: "p6-s8", page: 6, text: "On the highest shelf, a volume waited, dust forming a crown along its edge." }
    ]
  },
  {
    page: 7,
    title: "The Margins We Keep",
    sentences: [
      { id: "p7-s1", page: 7, text: "You picked up a book and the spine sighed like an old violin." },
      { id: "p7-s2", page: 7, text: "Handwritten notes wandered through the margins in a softer ink." },
      { id: "p7-s3", page: 7, text: "Some comments were single words, others full weather systems of thought." },
      { id: "p7-s4", page: 7, text: "A small star marked a sentence that had once mattered more than most." },
      { id: "p7-s5", page: 7, text: "Beside it, someone had written only, 'Here' and underlined it twice." },
      { id: "p7-s6", page: 7, text: "You traced the underline and felt the echo of an unnamed feeling." },
      { id: "p7-s7", page: 7, text: "Between lines, there were pauses so honest they almost blushed." },
      { id: "p7-s8", page: 7, text: "You closed the book carefully, so as not to wake the past." }
    ]
  },
  {
    page: 8,
    title: "Staircase of Small Decisions",
    sentences: [
      { id: "p8-s1", page: 8, text: "The staircase curled upward, each step a quiet question." },
      { id: "p8-s2", page: 8, text: "Wood creaked under your weight like a sentence reconsidered." },
      { id: "p8-s3", page: 8, text: "Shadows layered on the wall, soft translations of your movement." },
      { id: "p8-s4", page: 8, text: "Halfway up, you paused, listening to the house breathe around you." },
      { id: "p8-s5", page: 8, text: "Above, a faint glow hinted at another unwritten chapter." },
      { id: "p8-s6", page: 8, text: "Below, the rooms you had crossed rearranged themselves in memory." },
      { id: "p8-s7", page: 8, text: "Your hand slid along the rail, collecting a history of fingertips." },
      { id: "p8-s8", page: 8, text: "You took the next step as if turning a page you could not un‑turn." }
    ]
  },
  {
    page: 9,
    title: "Attic of Almost",
    sentences: [
      { id: "p9-s1", page: 9, text: "The attic door stuck for a moment, then yielded with a soft surrender." },
      { id: "p9-s2", page: 9, text: "Light spilled in thin, slanting sheets, catching on dust like secrets." },
      { id: "p9-s3", page: 9, text: "Boxes lay open, their contents half‑remembered and half‑imagined." },
      { id: "p9-s4", page: 9, text: "Photographs curled at the edges, landscapes bending toward each other." },
      { id: "p9-s5", page: 9, text: "A dress hung from a nail, still holding the idea of a body." },
      { id: "p9-s6", page: 9, text: "You stepped carefully, so as not to disturb the architecture of dust." },
      { id: "p9-s7", page: 9, text: "In one corner, a typewriter waited with a single blank page ready." },
      { id: "p9-s8", page: 9, text: "The silence here did not ask questions; it simply made space for them." }
    ]
  },
  {
    page: 10,
    title: "The Page That Listens Back",
    sentences: [
      { id: "p10-s1", page: 10, text: "You sat at the small desk beneath the sloping roof." },
      { id: "p10-s2", page: 10, text: "Outside, rain finally began, soft as a fingertip on glass." },
      { id: "p10-s3", page: 10, text: "The blank page before you felt less like absence and more like invitation." },
      { id: "p10-s4", page: 10, text: "You uncapped the pen and the air seemed to lean in a little closer." },
      { id: "p10-s5", page: 10, text: "Words arrived slowly, each one carrying a small, flickering courage." },
      { id: "p10-s6", page: 10, text: "Ink settled into the fibers, turning silence into something you could touch." },
      { id: "p10-s7", page: 10, text: "For the first time, the house felt less like a memory and more like a listener." },
      { id: "p10-s8", page: 10, text: "When you paused, the page did not close; it simply waited, the way all stories do." }
    ]
  }
];

