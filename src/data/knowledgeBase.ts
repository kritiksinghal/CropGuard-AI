import { KnowledgeArticle, KnowledgeCategory } from "../types";

export const categories: KnowledgeCategory[] = [
  { 
    id: "ipm-basics", 
    name: "IPM Basics", 
    description: "Foundational strategies for Integrated Pest Management.",
    icon: "BookOpen", 
    count: 12, 
    theme: "bg-blue-50 text-brand-primary" 
  },
  { 
    id: "pest-library", 
    name: "Pest Library", 
    description: "Identification and biology of common agricultural pests.",
    icon: "Leaf", 
    count: 15, 
    theme: "bg-emerald-50 text-brand-secondary" 
  },
  { 
    id: "organic-control", 
    name: "Organic Control", 
    description: "Non-synthetic intervention protocols and substances.",
    icon: "Star", 
    count: 10, 
    theme: "bg-amber-50 text-amber-700" 
  },
  { 
    id: "weather-impact", 
    name: "Weather Impact", 
    description: "How climatic conditions drive pest cycles.",
    icon: "Compass", 
    count: 5, 
    theme: "bg-bg-muted text-text-dark" 
  },
];

export const articles: KnowledgeArticle[] = [
  // IPM BASICS (12 items)
  {
    id: "biological-control-setup",
    title: "Setting Up Biological Control Agents",
    category: "IPM Basics",
    type: "protocol",
    summary: "How to introduce and sustain beneficial insects in your organic farm ecosystem.",
    readTime: "15 min",
    rating: 4.8,
    views: "3.1k",
    tags: ["Biocontrol", "Beneficials", "Predators"],
    lastUpdated: "2024-05-02",
    content: `
# Biological Control Setup Protocol

Biological control involves releasing natural enemies of pests. Follow this sequence for maximum establishment:

## 1. Habitat Preparation
- **Refugia:** Plant flowering borders (Alyssum, Dill, Coriander) to provide nectar for adult beneficials.
- **Pesticide-Free Window:** Ensure no broad-spectrum sprays have been used for at least 14 days.

## 2. Release Sequence
- **Step 1:** Order agents to arrive at the start of the pest cycle (first sighting).
- **Step 2:** Release in the evening to allow insects to acclimate without immediate UV stress.
- **Step 3:** Place containers low in the canopy or on specialized release cards.

## 3. Maintenance
- Mist the area lightly if the humidity is low.
- Monitor for 'mummies' (parasitized pests) after 10 days.
    `
  },
  {
    id: "crop-rotation-101",
    title: "Crop Rotation & Soil Health",
    category: "IPM Basics",
    type: "article",
    summary: "Breaking pest cycles effectively through strategic seasonal planting.",
    readTime: "10 min",
    rating: 4.9,
    views: "5.2k",
    tags: ["Soil", "Disease", "Planning"],
    lastUpdated: "2024-02-28",
    content: `
# Breaking Cycles with Rotation

Crop rotation is the backbone of sustainable IPM. By changing the host plant, you starve specialized pests.

## Core Families to Rotate:
1. **Solanaceae:** Tomatoes, Peppers, Potatoes (High nutrient demand, prone to blights).
2. **Fabaceae:** Beans, Peas, Lentils (Nitrogen fixers, builds soil health).
3. **Poaceae:** Maize, Sorghum, Wheat (High carbon residue, suppresses some broadleaf weeds).
4. **Brassicaceae:** Cabbage, Kale, Mustard (Bio-fumigant properties).

## Typical 4-Year Schedule:
- **Year 1:** Heavy feeders (Maize/Tomato).
- **Year 2:** Legumes (Beans) to restore Nitrogen.
- **Year 3:** Grains or roots.
- **Year 4:** Cover crops or 'Green Manure'.
    `
  },
  {
    id: "ipm-pillar-1",
    title: "Prevention First: Cultural Controls",
    category: "IPM Basics",
    type: "article",
    summary: "How farm hygiene and planting dates prevent 60% of pest outbreaks.",
    readTime: "6 min",
    rating: 4.6,
    views: "1.5k",
    tags: ["Prevention", "Hygiene"],
    lastUpdated: "2024-01-15",
    content: `
# The Pillar of Prevention

Cultural controls are adjustments to standard farming practices that make the environment less favorable to pests.

## Key Strategies:
- **Sanitation:** Remove "volunteer" plants and crop debris that harbor pests over winter.
- **Planting Dates:** Shift planting by 2 weeks to miss the peak migration of moths or aphids.
- **Spacing:** Optimize air flow to reduce the leaf wetness that drives fungal infections.
- **Variety Selection:** Use seeds certified for resistance to regional viruses (e.g., CMD-resistant cassava).
    `
  },
  {
    id: "ipm-pillar-2",
    title: "Economic Thresholds: When to Act",
    category: "IPM Basics",
    type: "article",
    summary: "Learn the scientific point where pest damage justifies the cost of intervention.",
    readTime: "8 min",
    rating: 4.4,
    views: "2.1k",
    tags: ["Economics", "Scouting"],
    lastUpdated: "2024-03-05",
    content: `
# Understanding Action Thresholds

IPM is not about zero pests; it is about keeping pests below the level where they cause significant financial loss.

## Two Critical Levels:
1. **Economic Threshold (ET):** The pest density at which management action should be taken to prevent reaching the EIL.
2. **Economic Injury Level (EIL):** The lowest pest population density that will cause economic damage.

## Application:
If the cost of spraying is $50/ha and the potential loss is $200/ha, the threshold is met. If the loss is only $10/ha, intervention is an economic loss for the farmer.
    `
  },
  {
    id: "ipm-pillar-3",
    title: "The Scouting Routine",
    category: "IPM Basics",
    type: "protocol",
    summary: "Weekly field walk protocol for optimized early detection.",
    readTime: "5 min",
    rating: 4.7,
    views: "4.2k",
    tags: ["Scouting", "Monitoring"],
    lastUpdated: "2024-04-12",
    content: `
# Precision Scouting Protocol

Scouting must be consistent and systematic. Random checks are often too late.

## Procedure:
1. **The Pattern:** Use a 'W' or 'Z' shaped path across the field to ensure edge and center coverage.
2. **The Sample:** Inspect 10 plants in 5 different locations (50 plants total per hectare).
3. **The Check:** Look at the upper and lower leaf surfaces, the terminal bud, and the base of the stem.
4. **Recording:** Log findings in the AgroPulse app immediately, even if pest levels are zero.
    `
  },
  {
    id: "ipm-pillar-4",
    title: "Physical Barriers in IPM",
    category: "IPM Basics",
    type: "article",
    summary: "Using nets, row covers, and trenches to block pest migration.",
    readTime: "7 min",
    rating: 4.5,
    views: "1.8k",
    tags: ["Nets", "Exclusion"],
    lastUpdated: "2024-02-20",
    content: `
# Physical Exclusion Strategies

Physical barriers provide 100% protection against specific flying pests without chemistry.

## Common Barriers:
- **Floating Row Covers:** Lightweight fabric that sits on crops, allowing light and water through but blocking moths and beetles.
- **Insect Netting:** High-density mesh for nursery areas or high-value vegetables (especially peppers/tomatoes).
- **Sticky Bands:** Applied to tree trunks to stop crawling insects (like ants or caterpillars) from reaching the canopy.
- **Bird Netting:** Essential during the ripening stage of fruits.
    `
  },
  {
    id: "ipm-pillar-5",
    title: "Trap Cropping Techniques",
    category: "IPM Basics",
    type: "protocol",
    summary: "Sacrificial planting protocol to divert pests away from value crops.",
    readTime: "12 min",
    rating: 4.8,
    views: "2.9k",
    tags: ["Trap Crops", "Diversion"],
    lastUpdated: "2024-05-01",
    content: `
# Trap Cropping Implementation

A trap crop is a plant that is MORE attractive to a pest than your primary crop.

## Setup Protocol:
1. **Identification:** Identify the primary pest (e.g., Diamondback moth).
2. **Planting:** Plant the trap crop (e.g., Mustard) 2 weeks before the main crop (Cabbage).
3. **Spatial Layout:** Plant the trap crop in a "perimeter" pattern around the field.
4. **Action:** Once the trap crop is heavily infested, treat ONLY the trap crop, or harvest and destroy it to remove the pest population.
    `
  },
  {
    id: "ipm-pillar-6",
    title: "Genetic Resistance in Seeds",
    category: "IPM Basics",
    type: "article",
    summary: "Choosing cultivars with natural defenses against regional pests.",
    readTime: "9 min",
    rating: 4.6,
    views: "3.3k",
    tags: ["Seeds", "Resistance"],
    lastUpdated: "2024-03-22",
    content: `
# Breeding for Defense

Host Plant Resistance (HPR) is the most cost-effective IPM tool.

## Types of Resistance:
- **Non-preference (Antixenosis):** The plant has hairs (trichomes) or waxes that make the pest not want to land or lay eggs.
- **Antibiosis:** The plant contains natural toxins that slow down the pest's growth or reduce its fertility.
- **Tolerance:** The plant can sustain damage (lose 30% of leaves) without a reduction in final crop yield.
    `
  },
  {
    id: "ipm-pillar-7",
    title: "Soil Fertility and Pest Resilience",
    category: "IPM Basics",
    type: "article",
    summary: "The link between balanced soil nutrients and plant immune response.",
    readTime: "11 min",
    rating: 4.9,
    views: "5.5k",
    tags: ["Soil", "Nutrition"],
    lastUpdated: "2024-04-18",
    content: `
# Nutrition as Medicine

Healthy soil grows healthy plants that can "fight back" against pests through induced systemic resistance.

## Key Relationships:
- **Excess Nitrogen:** Can lead to lush, watery growth that is high in amino acids—attracting massive populations of aphids and mites.
- **Potassium (K):** Thickens cell walls, making it harder for sap-sucking insects to penetrate.
- **Silicon:** Known to physically harden leaf tissues, acting as a "glass-like" shield against chewing insects.
- **Mycorrhizal Fungi:** Boosts the plant's ability to signal for help (releasing volatiles) when attacked.
    `
  },
  {
    id: "ipm-pillar-8",
    title: "Irrigation Management and Disease",
    category: "IPM Basics",
    type: "protocol",
    summary: "Watering protocols to minimize fungal and bacterial splash-spread.",
    readTime: "6 min",
    rating: 4.3,
    views: "1.1k",
    tags: ["Water", "Disease"],
    lastUpdated: "2024-02-14",
    content: `
# Smart Watering Protocol

Improper irrigation is a leading cause of fungal disease outbreaks.

## Best Practices:
1. **Timing:** Water in the early morning so leaves dry quickly in the sun. Never water late in the evening.
2. **Method:** Use Drip Irrigation or "Soaker Hoses" to keep water at the root zone and away from leaves.
3. **Splash Prevention:** Avoid heavy overhead sprinklers that splash soil-borne pathogens onto the fruit or foliage.
4. **Field Drainage:** Ensure no standing water remains for more than 4 hours after rain.
    `
  },
  {
    id: "ipm-pillar-9",
    title: "Mulching for Pest Suppression",
    category: "IPM Basics",
    type: "article",
    summary: "Using organic and reflective mulches to break ground-based pest cycles.",
    readTime: "5 min",
    rating: 4.5,
    views: "2.2k",
    tags: ["Mulch", "Ground Pests"],
    lastUpdated: "2024-01-30",
    content: `
# Surface Management

Mulch does more than save water; it manages insect behavior.

## Types of Mulch for IPM:
- **Organic (Straw/Compost):** Provides habitat for ground beetles and spiders (predators).
- **Reflective (Silver/Aluminum):** Reflects UV light, which disorients flying pests like Thrips and Aphids, preventing them from landing.
- **Plastic (Black):** Heats the soil to kill pupating insects and weed seeds (solarization).
- **Live Mulch (Clover):** Creates a "complex" environment that makes it harder for specialized pests to find their host plant.
    `
  },
  {
    id: "ipm-pillar-10",
    title: "Post-Harvest Sanitation",
    category: "IPM Basics",
    type: "protocol",
    summary: "Protocol for cleaning fields after harvest to prevent overwintering.",
    readTime: "4 min",
    rating: 4.7,
    views: "3.8k",
    tags: ["Sanitation", "Cleanup"],
    lastUpdated: "2024-05-12",
    content: `
# End-of-Season Cleanup Protocol

Pests don't disappear; they hibernate in your leftovers. 

## Action Checklist:
1. **Stubble Removal:** Mow and incorporate or compost crop remains immediately after the last harvest.
2. **Alternative Hosts:** Clear weeds from fence lines that act as bridges for viruses.
3. **Tool Hygiene:** Dip pruning shears and boots in a 10% bleach solution to prevent transferring fungus between fields.
4. **Soil Turning:** Light tilling can expose pupating larvae to birds and the desiccating sun.
    `
  },

  // PEST LIBRARY (15 items)
  {
    id: "fall-armyworm-organic",
    title: "Managing Fall Armyworm Organically",
    category: "Pest Library",
    type: "protocol",
    summary: "A comprehensive guide to managing Spodoptera frugiperda using biological and cultural methods.",
    readTime: "8 min",
    rating: 4.9,
    views: "2.4k",
    tags: ["Armyworm", "Biological", "Maize"],
    lastUpdated: "2024-05-10",
    content: `
# Fall Armyworm (Spodoptera frugiperda)

The FAW is a migratory pest that targets over 80 species of plants, with a strong preference for maize.

## Identification:
- **Egg:** Fuzzy white masses on leaves.
- **Larvae:** Characteristic 'Y' shape on the head and four dots in a square on the tail segment.
- **Damage:** Severe "window-paning" and ragged holes in the whorl.

## Biological Control Protocol:
1. **Bacillus thuringiensis (Bt):** Apply directly into the whorl where the larvae hide.
2. **Neem Application:** Effective against early instars (1st-3rd).
3. **Pheromone Trapping:** Use 2-4 traps per hectare to monitor moth arrival.
    `
  },
  {
    id: "aphid-management-organic",
    title: "Organic Aphid Suppression Protocol",
    category: "Pest Library",
    type: "protocol",
    summary: "Dealing with aphid clusters using biologically safe sprays and predator conservation.",
    readTime: "7 min",
    rating: 4.6,
    views: "1.2k",
    tags: ["Aphids", "Biological"],
    lastUpdated: "2024-05-12",
    content: `
# Aphid Management (Organic)

Aphids are sap-sucking insects that cause leaf curling and transmit viruses.

## Management Protocol:
- **Scouting:** Look for 'sooty mold' and ants, which protect aphids.
- **Treatment 1:** Strong water jet to knock them off (daily).
- **Treatment 2:** Insecticidal soap spray (every 3 days for 2 weeks).
- **Predator Conservation:** Plant Dill and Fennel to attract Hoverflies whose larvae eat hundreds of aphids.
    `
  },
  {
    id: "whitefly-control-2024",
    title: "Whitefly Management Guide",
    category: "Pest Library",
    type: "article",
    summary: "Understanding the lifecycle and common organic treatments for Whiteflies.",
    readTime: "6 min",
    rating: 4.2,
    views: "800",
    tags: ["Whitefly", "Vegetables"],
    lastUpdated: "2024-05-01",
    content: `
# Whitefly (Aleyrodidae)

Whiteflies are tiny moths that congregate on the undersides of leaves, especially in warm, dry weather.

## Key Risks:
- They are the primary vector for Begomoviruses (e.g., Tomato Yellow Leaf Curl).
- Heavy infestations cause "Silvering" of leaves in squash and pumpkins.

## Management:
- Use yellow sticky traps for monitoring.
- Introduce *Encarsia formosa* (parasitoid wasps) in greenhouse settings.
- Apply horticultural oils to smother eggs and crawlers.
    `
  },
  {
    id: "spider-mite-mitigation",
    title: "Spider Mite Identification & Control",
    category: "Pest Library",
    type: "article",
    summary: "Spotting early signs of webbing and using predatory mites for control.",
    readTime: "7 min",
    rating: 4.4,
    views: "1.1k",
    tags: ["Mites", "Webbing"],
    lastUpdated: "2024-04-15",
    content: `
# Spider Mites (Tetranychidae)

Spider mites thrive in hot, dusty conditions. They are nearly invisible without a hand lens.

## Symptoms:
- Stippling (tiny white/yellow dots) on the upper leaf surface.
- Fine webbing on the undersides of leaves in severe cases.

## Action Plan:
- **Increase Humidity:** Mites hate moisture. Misting the canopy can slow them down.
- **Predatory Mites:** Release *Phytoseiulus persimilis*—these predators eat only spider mites and are highly effective.
- **Dust Control:** Keep farm roads wet to prevent dust from settling on plants, which encourages mite booms.
    `
  },
  {
    id: "thrips-management-protocol",
    title: "Thrips Management Protocol",
    category: "Pest Library",
    type: "protocol",
    summary: "Detection via blue sticky traps and intervention using predatory bugs.",
    readTime: "5 min",
    rating: 4.5,
    views: "2.0k",
    tags: ["Thrips", "Traps"],
    lastUpdated: "2024-05-05",
    content: `
# Thrips Protocol (Small but Destructive)

Thrips cause "silvering" or "bronzing" of leaves and scarring on fruits like peppers and mangoes.

## Specialized Protocol:
1. **Blue Traps:** Unlike most pests, Thrips are more attracted to Blue than Yellow.
2. **Monitoring:** Tap flower heads over a white piece of paper to see the tiny, cigar-shaped insects.
3. **Biocontrol:** Release *Orius* (Minute Pirate Bugs)—they are the "natural heavy hitters" for thrips.
4. **Soil Drench:** Use Beneficial Nematodes to kill thrips pupae that drop into the soil.
    `
  },
  {
    id: "stem-borer-biology",
    title: "Internal Feeders: Stem Borers",
    category: "Pest Library",
    type: "article",
    summary: "Biology and management of borers in cereal crops.",
    readTime: "10 min",
    rating: 4.6,
    views: "1.3k",
    tags: ["Cereals", "Borers"],
    lastUpdated: "2024-03-10",
    content: `
# Stem Borer (Busseola fusca)

Borers are difficult to manage because they live inside the plant stem where sprays cannot reach.

## Detection:
- **Dead Heart:** The center leaf of the maize plant turns brown and dies while the rest of the plant remains green.
- **Entrance Holes:** Tiny holes with sawdust-like frass on the side of the stalk.

## Management:
- **Push-Pull Technology:** Intercrop with Desmodium to repel the moths.
- **Early Inspection:** Kill the larvae before they bore into the stem (first 10 days of hatching).
    `
  },
  {
    id: "locust-early-warning",
    title: "Locust Early Warning Systems",
    category: "Pest Library",
    type: "protocol",
    summary: "Protocol for reporting and monitoring migratory locust swarms.",
    readTime: "8 min",
    rating: 4.7,
    views: "4.5k",
    tags: ["Locusts", "Reporting"],
    lastUpdated: "2024-05-14",
    content: `
# Anti-Locust Reporting Protocol

Locusts are an international threat. Success depends on regional communication.

## Step-by-Step Reporting:
1. **Observation:** Note the species (Desert, Migratory, or Red).
2. **Behavior:** Are they "Solitary" (green/brown, scattered) or "Gregarious" (yellow/pink, swarming)?
3. **Location:** Log GPS coordinates in the AgroPulse system.
4. **Density:** Estimate number per square meter.
5. **Local Alert:** Notify your agricultural extension officer immediately.
    `
  },
  {
    id: "fruit-fly-trapping",
    title: "Mediterranean Fruit Fly Trapping",
    category: "Pest Library",
    type: "protocol",
    summary: "Designing and placing pheromone traps for optimal fruit protection.",
    readTime: "6 min",
    rating: 4.3,
    views: "900",
    tags: ["Fruit", "Fly"],
    lastUpdated: "2024-04-28",
    content: `
# Fruit Fly Trapping Protocol

Fruit flies (Medfly) cause rot by laying eggs inside ripening fruit.

## Setup:
1. **Lure:** Use a mixture of protein bait or specific male pheromones (Methyl Eugenol).
2. **Placement:** Hang traps on the southeast side of the tree at head height, in the shade.
3. **Density:** 4-6 traps per hectare for monitoring; up to 20 for "Mass Trapping."
4. **Sanitation:** Collect and bury all "fallen fruit" daily to at least 50cm depth to break the cycle.
    `
  },
  {
    id: "cutworm-night-patrol",
    title: "Night Patrol: Cutworm Management",
    category: "Pest Library",
    type: "article",
    summary: "Managing soil-dwelling larvae that target seedlings at night.",
    readTime: "5 min",
    rating: 4.4,
    views: "1.7k",
    tags: ["Seedlings", "Soil"],
    lastUpdated: "2024-02-15",
    content: `
# The Night-Time Cutworm

Cutworms hide in the soil during the day and come out at night to "cut" the stems of young seedlings at the soil line.

## Protection:
- **Cardboard Collars:** Place a 10cm ring around your seedlings, buried 3cm deep.
- **Diatomaceous Earth:** Sprinkle around the base of plants to act as a physical deterrent.
- **Tillage:** Tilling before planting exposes the cutworms to birds and chickens.
    `
  },
  {
    id: "mealybug-hotspot-mapping",
    title: "Mealybug Hotspot Mapping",
    category: "Pest Library",
    type: "article",
    summary: "Identifying initial colonies before they spread to entire orchard rows.",
    readTime: "9 min",
    rating: 4.5,
    views: "1.4k",
    tags: ["Fruit Trees", "Colonies"],
    lastUpdated: "2024-01-20",
    content: `
# Mealybug Scouting Guide

Mealybugs are waxy, white insects that congregate in protected crevices of bark or fruit.

## Mapping Procedure:
- Focus on "indicator trees" near field boundaries.
- Inspect the graft union and fruit clusters.
- Look for "Ant Trails." Ants farm mealybugs for honeydew; follow the ants to find the mealybug colonies.
- Mark infested trees with tape to prioritize for local organic oil application.
    `
  },
  {
    id: "leafminer-cycle-breaking",
    title: "Breaking the Leafminer Cycle",
    category: "Pest Library",
    type: "protocol",
    summary: "Protocol for interrupting the pupation stage in the soil.",
    readTime: "7 min",
    rating: 4.6,
    views: "2.1k",
    tags: ["Leafminer", "Soil"],
    lastUpdated: "2024-03-30",
    content: `
# Leafminer Protocol (Liriomyza)

Leafminers live inside the leaf, making them immune to many sprays. Management must target the life cycle transition.

## Protocol Steps:
1. **Monitor:** Look for winding white "snake-like" trails on leaves.
2. **Trap:** Use yellow sticky traps to catch flying adults.
3. **Cycle Break:** When larvae are ready to pupate, they drop into the soil. Covering the ground with plastic mulch prevents them from entering the soil to pupate, ending the generation.
    `
  },
  {
    id: "root-knot-nematodes",
    title: "Nematodes: The Hidden Threat",
    category: "Pest Library",
    type: "article",
    summary: "Detection and management of root parasites using organic amendments.",
    readTime: "12 min",
    rating: 4.8,
    views: "3.2k",
    tags: ["Nematodes", "Roots"],
    lastUpdated: "2024-04-05",
    content: `
# Root-Knot Nematodes

Nematodes are microscopic worms that cause galls (swelling) on roots, severely stunting the plant.

## Symptoms:
- General wilting, even when soil is moist.
- Yellowing leaves that look like "nutrient deficiency."
- Knotted, swollen root systems.

## Control:
- **Marigolds:** Plant *Tagetes patula* as a cover crop. They produce chemicals that are toxic to nematodes.
- **Solarization:** Cover soil with clear plastic for 6 weeks in peak summer to "cook" the top 10cm of soil.
    `
  },
  {
    id: "snails-slugs-organic",
    title: "Snails & Slugs: Organic Barriers",
    category: "Pest Library",
    type: "protocol",
    summary: "Building copper and abrasive barriers for soft-bodied pest exclusion.",
    readTime: "6 min",
    rating: 4.5,
    views: "1.9k",
    tags: ["Snails", "Slugs"],
    lastUpdated: "2024-05-11",
    content: `
# Snail & Slug Exclusion Protocol

Soft-bodied pests thrive in high moisture and can devastate leafy greens overnight.

## Barriers:
- **Copper Tape:** Creates a tiny 'electric charge' that slugs will not cross.
- **Abrasives:** Crushed eggshells, lime, or wood ash around the primary crop bed.
- **Beer Traps:** Place shallow bowls weighted into the soil—the yeast attracts and drowns the pests.
    `
  },
  {
    id: "stink-bug-monitoring",
    title: "Stink Bug Field Monitoring",
    category: "Pest Library",
    type: "article",
    summary: "Visual signs of stink bug damage in legumes and fruits.",
    readTime: "7 min",
    rating: 4.3,
    views: "850",
    tags: ["Stink Bug", "Legumes"],
    lastUpdated: "2024-02-12",
    content: `
# The Brown Marmorated Stink Bug

Stink bugs pierce the fruit or seed pod, causing "cat-facing" (dimpling) or internal corky texture.

## Monitoring:
- Check for egg masses (clusters of 20-30 barrel-shaped eggs) on leaf bottoms.
- Use specialized pheromone traps in tree canopies.
- Visual inspection in the early morning when bugs are sluggish and easier to spot.
    `
  },
  {
    id: "beetle-trap-design",
    title: "Japanese Beetle Trap Optimization",
    category: "Pest Library",
    type: "protocol",
    summary: "Protocol for placing floral lures away from high-value crop targets.",
    readTime: "5 min",
    rating: 4.6,
    views: "2.8k",
    tags: ["Beetles", "Trapping"],
    lastUpdated: "2024-05-08",
    content: `
# Beetle Trap Protocol (Caution!)

Japanese beetle traps are the most attractive lures available, but if placed incorrectly, they will bring MORE beetles to your farm.

## Protocol:
1. **Distance:** Place traps at least 30 meters AWAY from your primary crops.
2. **Direction:** Place downwind of your crops.
3. **Emptying:** Empty traps daily; the smell of dead beetles can repel new arrivals (which sounds good, but they just stay in your trees instead).
    `
  },

  // ORGANIC CONTROL (10 items)
  {
    id: "neem-oil-powerhouse",
    title: "Neem Oil: The Multi-Pest Powerhouse",
    category: "Organic Control",
    type: "protocol",
    summary: "Mastering the application of Azadirachtin for effective pest suppression.",
    readTime: "5 min",
    rating: 4.7,
    views: "1.8k",
    tags: ["Neem", "Biopesticide", "Generalist"],
    lastUpdated: "2024-04-22",
    content: `
# Neem Oil Application Protocol

Derived from *Azadirachta indica*, neem oil is an antifeedant and growth regulator.

## Preparation:
- Use 100% Cold-Pressed Neem Oil.
- Emulsifier: Use 5ml of baby shampoo or castile soap per liter of water.
- Concentration: 0.5% (5ml/L) for maintenance, 1.0% (10ml/L) for infestation.

## Application:
- Spray in the early morning or late evening (UV light degrades the active Azadirachtin).
- Ensure total coverage, including the underside of leaves.
    `
  },
  {
    id: "yellow-sticky-traps",
    title: "Yellow Sticky Traps: Monitoring & Control",
    category: "Organic Control",
    type: "protocol",
    summary: "How to use visual cues to manage flying pests.",
    readTime: "4 min",
    rating: 4.4,
    views: "3.2k",
    tags: ["Traps", "Monitoring"],
    lastUpdated: "2024-04-30",
    content: `
# Sticky Trap Monitoring Protocol

Visual traps are the earliest warning system for flying pests.

## Protocol:
- **Density:** 1 trap per 50 square meters for monitoring.
- **Height:** For low crops, place 10cm above the foliage. For greenhouse tomatoes, place at head height.
- **Maintenance:** Replace once 20% of the area is covered with insects or dust.
- **ID:** Count the number of pests every Monday and enter into the Farm Journal.
    `
  },
  {
    id: "garlic-spray-recipe",
    title: "Homemade Garlic & Chili Repellent",
    category: "Organic Control",
    type: "protocol",
    summary: "Step-by-step extraction protocol for a safe, powerful general repellent.",
    readTime: "6 min",
    rating: 4.5,
    views: "1.2k",
    tags: ["Repellent", "DIY"],
    lastUpdated: "2024-03-12",
    content: `
# DIY Garlic/Chili Spray Protocol

A powerful generalist repellent for soft-bodied insects.

## Recipe:
1. Crush 10 cloves of garlic and 2 large hot chilies.
2. Steep in 500ml of hot water for 24 hours.
3. Strain through a fine cloth.
4. Add 2.5ml of liquid soap.
5. Dilute with 1 liter of fresh water.

## Note:
Test on a few leaves first, as the "heat" from chilies can sometimes scorch delicate crops.
    `
  },
  {
    id: "compost-tea-foliar",
    title: "Compost Tea as Foliar Defense",
    category: "Organic Control",
    type: "article",
    summary: "How microbes in tea compete with pathogenic fungi on leaf surfaces.",
    readTime: "11 min",
    rating: 4.9,
    views: "4.1k",
    tags: ["Compost", "Fungi"],
    lastUpdated: "2024-04-10",
    content: `
# Biotic Defenses with Compost Tea

When you spray actively aerated compost tea (AACT), you saturate the phyllosphere (leaf surface) with "good" bacteria.

## How it works:
- **Niche Competition:** Beneficial microbes occupy the spaces where pathogens like Powdery Mildew would land.
- **Chitinase Production:** Some beneficials produce enzymes that dissolve the cell walls of fungi.
- **Sooty Mold Cleanup:** Tea helps break down the honeydew that allows mold to flourish.
    `
  },
  {
    id: "diatomaceous-earth-use",
    title: "Using Diatomaceous Earth Safely",
    category: "Organic Control",
    type: "protocol",
    summary: "Protocol for treating crawling insects with mechanical desiccants.",
    readTime: "5 min",
    rating: 4.6,
    views: "2.4k",
    tags: ["DE", "Desiccant"],
    lastUpdated: "2023-12-05",
    content: `
# DE Application Protocol

Diatomaceous Earth (DE) is made of fossilized diatoms that act like microscopic glass on insect shells.

## Proper Usage:
1. **Safety:** Always wear a N95 mask. DE is a lung irritant.
2. **Conditions:** Apply only when leaves are dry. It is ineffective when wet.
3. **Target:** Dust the base of plants and the stems of fruit trees to stop crawling ants and beetles.
4. **Re-application:** Re-dust after every rain or heavy dew event.
    `
  },
  {
    id: "bt-application-guide",
    title: "Targeted Bt Application",
    category: "Organic Control",
    type: "article",
    summary: "Understanding the different strains of Bacillus thuringiensis.",
    readTime: "8 min",
    rating: 4.7,
    views: "3.5k",
    tags: ["Bacteria", "Targeted"],
    lastUpdated: "2024-05-14",
    content: `
# The Bacillus thuringiensis (Bt) Guide

Bt is a bacteria that produces a toxin specific to certain insect digestive tracts. It is 100% safe for humans and bees.

## Strains:
- **Bt-kurstaki:** Best for Diamondback moth and Armyworms.
- **Bt-israelensis:** Best for Fungus Gnat larvae in greenhouses.
- **Bt-tenebrionis:** Best for Potato Beetle larvae.

## Usage:** Bt dies in sunlight. Always apply after 4:00 PM for maximum longevity.
    `
  },
  {
    id: "essential-oil-repellents",
    title: "Essential Oils in Pest Management",
    category: "Organic Control",
    type: "article",
    summary: "Clove, peppermint, and rosemary oils as aromatic deterrents.",
    readTime: "7 min",
    rating: 4.4,
    views: "1.8k",
    tags: ["Oils", "Deterrent"],
    lastUpdated: "2024-03-18",
    content: `
# Aromatic Deterrents

Essential oils (EOs) provide a "chemical shield" that hides the scent of the host crop.

## Effective Pairings:
- **Peppermint Oil:** Repels ants and aphids.
- **Clove Oil:** High eugenol content kills small caterpillars on contact.
- **Rosemary Oil:** Repels Spider Mites.
- **Cedar Oil:** Repels beetles and moths.

Mix at a rate of 1-2 drops per liter of water with a soap emulsifier.
    `
  },
  {
    id: "beneficial-nematode-release",
    title: "Beneficial Nematode Release",
    category: "Organic Control",
    type: "protocol",
    summary: "Protocol for night-time soil inoculation during rain events.",
    readTime: "9 min",
    rating: 4.8,
    views: "2.2k",
    tags: ["Nematodes", "Soil"],
    lastUpdated: "2024-05-10",
    content: `
# Soil-Borne Predator Protocol

Beneficial Nematodes (*Steinernema*) hunt larvae (like Thrips and Scarab Beetles) in the soil.

## Inoculation Protocol:
1. **Soil Prep:** Ensure the soil is moist and between 15-28°C.
2. **Mixing:** Gently stir the nematode sponge/powder into a bucket of dechlorinated water.
3. **Application:** Apply with a watering can or sprayer (remove filters first!).
4. **Follow-up:** Keep the soil moist for 2 weeks to allow the nematodes to move through the soil profile.
    `
  },
  {
    id: "puffer-traps-pheromones",
    title: "Mating Disruption with Pheromones",
    category: "Organic Control",
    type: "article",
    summary: "Using pheromone buzzers to confuse male moths in orchards.",
    readTime: "10 min",
    rating: 4.5,
    views: "1.1k",
    tags: ["Pheromones", "Orchards"],
    lastUpdated: "2024-02-25",
    content: `
# Mating Disruption Strategy

By flooding an orchard with female pheromones, we confuse the males so they cannot find a mate.

## How to use:
- **Dispensers:** Hang "twist-ties" containing the pheromone every 5-10 meters throughout the orchard.
- **High Density:** This works best in large, continuous blocks (minimum 1 hectare) to prevent "edge mating" from outside.
- **Monitoring:** Still use standard monitoring traps to ensure the disruption is working.
    `
  },
  {
    id: "copper-sulfate-limits",
    title: "Limits of Organic Copper Sprays",
    category: "Organic Control",
    type: "article",
    summary: "Environmental considerations and drift management for copper-based controls.",
    readTime: "6 min",
    rating: 4.2,
    views: "950",
    tags: ["Copper", "Safety"],
    lastUpdated: "2024-01-10",
    content: `
# Copper: The "Last Resort" Organic

Copper is a powerful fungicide used for Blight and Downy Mildew, but it is a heavy metal that can build up in the soil.

## Safety Rules:
- Only use when other cultural practices (spacing/irrigation) have failed.
- Do not exceed 6 applications per year.
- Always check the pH of your water. Acidic water makes copper MORE toxic to the plant (scorch).
- Avoid applying during bloom to minimize impact on bees.
    `
  },

  // WEATHER IMPACT (5 items)
  {
    id: "weather-pest-cycles",
    title: "Weather Patterns & Pest Cycles",
    category: "Weather Impact",
    type: "article",
    summary: "Predicting outbreaks based on humidity, temperature, and seasonal shifts.",
    readTime: "12 min",
    rating: 4.5,
    views: "940",
    tags: ["Climate", "Forecasting", "Disease"],
    lastUpdated: "2024-03-15",
    content: `
# Temperature-Driven Pest Booms

Temperature is the "throttle" for insect development. Each degree of heat speeds up the biological clock of a pest.

## Key Observations:
- **Mild Winters:** Mean survival of "overwintering" pests (like Armyworm moths) is higher, leading to early spring infestations.
- **Heat Waves:** Spider mites can go from egg to adult in 5 days instead of 14, causing "population explosions" that overwhelm biocontrols.
- **Degree Days:** Calculating Growing Degree Days (GDD) allows farmers to predict exactly when eggs will hatch.
    `
  },
  {
    id: "humidity-fungal-risk",
    title: "Humidity & Fungal Infection Protocol",
    category: "Weather Impact",
    type: "protocol",
    summary: "Monitoring leaf wetness hours for blight prevention.",
    readTime: "6 min",
    rating: 4.7,
    views: "1.5k",
    tags: ["Humidity", "Blight"],
    lastUpdated: "2024-05-08",
    content: `
# Fungal Risk Monitoring Protocol

Fungal spores require consistent moisture to germinate. We measure this in "Leaf Wetness Hours."

## Risk Protocol:
1. **The Threshold:** If leaves remain wet for more than 10 consecutive hours (via rain or heavy dew) and the temp is 18-25°C, blight risk is HIGH.
2. **Action:** Apply a preventive organic spray (e.g., Horsetail tea or Neem) immediately after the drying period.
3. **Ventilation:** Open greenhouse vents or prune lower leaves to increase airflow during high humidity weeks.
    `
  },
  {
    id: "heatwave-mite-alerts",
    title: "Heatwave Alerts: Mite Booms",
    category: "Weather Impact",
    type: "article",
    summary: "Why mites explode during high-heat, low-humidity periods.",
    readTime: "5 min",
    rating: 4.4,
    views: "2.1k",
    tags: ["Heatwave", "Mites"],
    lastUpdated: "2024-05-12",
    content: `
# Mite Outbreaks & Heat

Spider mites are desert-adapted. When humidity drops below 30% and temp rises above 32°C, their predator cousins die out, but the mites thrive.

## Warning Signs:
- Dusty leaves on field edges.
- "Bronzing" of upper leaves.
- Presence of ants moving between "hot spots."

## Mitigation:
- Overhead "cooling" misting during the peak of the heat wave.
- Mulching to retain ground moisture and keep local soil humidity high.
    `
  },
  {
    id: "wind-drift-management",
    title: "Wind Speed & Spray Drift Protocol",
    category: "Weather Impact",
    type: "protocol",
    summary: "Safety protocol for applying biopesticides during breezy conditions.",
    readTime: "4 min",
    rating: 4.6,
    views: "1.3k",
    tags: ["Wind", "Drift"],
    lastUpdated: "2024-04-20",
    content: `
# Safe Spraying (Wind Protocol)

Even organic sprays can be wasted or cause "phyto-toxicity" if they drift into non-target areas.

## Protocol:
- **Ideal Wind:** 2-6 km/h (a gentle breeze helps the spray move through the canopy).
- **Dangerous Wind:** >15 km/h. STOP all spraying.
- **No Wind (Inversion):** Avoid spraying in "dead calm" morning air; the spray may sit in a cloud and then drift miles away when the sun comes up.
- **Droplet Size:** Use coarser nozzles when wind is rising to minimize fine-mist drift.
    `
  },
  {
    id: "early-rain-slug-watch",
    title: "Unseasonal Rain: Snail Watch",
    category: "Weather Impact",
    type: "article",
    summary: "Managing slug migration during unexpected wet spells.",
    readTime: "7 min",
    rating: 4.3,
    views: "800",
    tags: ["Rain", "Snails"],
    lastUpdated: "2024-03-05",
    content: `
# Rain-Triggered Migration

Early or unseasonal rains "wake up" hibernating mollusks from the surrounding brush into your crop field.

## The 24-Hour Watch:
- Within 12 hours of rainfall, slugs will begin moving toward succulent vegetation.
- **Intervention:** Check low-lying rows. Apply a fresh perimeter of wood ash or set beer traps immediately after the rain ceases.
- **Sanitation:** Remove wet boards or cardboard from the field edges, as these act as staging grounds for the migration.
    `
  },
];
