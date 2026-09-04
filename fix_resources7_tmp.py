# -*- coding: utf-8 -*-
# Inserts a `resources` content block before each module quiz in courses 41-50.

import io

# Each entry: file -> list of 6 modules, each module = list of (label, url, note) items
DATA = {
  "extra_course_41.ts": [
    [ # M1 Irrigation Principles & Water Requirements
      ("FAO Irrigation & Drainage Paper 56 - Crop Evapotranspiration", "https://www.fao.org/4/x0490e/x0490e00.htm", "The FAO-56 Penman-Monteith standard behind the ET0/Kc math in this module - global reference for computing crop water demand."),
      ("CIMIS - California Irrigation Management Information System", "https://www.cimis.water.ca.gov/", "Free station-measured ETo data used to schedule irrigations from real local weather instead of calendar guesses."),
    ],
    [ # M2 Drip Irrigation Design
      ("UF/IFAS HS388 - Drip-Irrigation Systems for Small Vegetable Farms", "https://ask.ifas.ufl.edu/publication/HS388", "Emitter spacing, tape flow rates and block layout worked out for real vegetable acreage - the sizing numbers this module teaches."),
      ("Oregon State - An Introduction to Drip Irrigation", "https://agsci.oregonstate.edu/mes/irrigation/introduction-drip-irrigation", "How tape depth, line spacing and emitter flow must be matched to crop water needs and soil type."),
    ],
    [ # M3 Sprinkler & Micro-Irrigation Systems
      ("NDSU - Selecting a Sprinkler Irrigation System", "https://www.ndsu.edu/agriculture/extension/publications/selecting-sprinkler-irrigation-system", "System-type comparison (solid set, wheel line, center pivot) with water-application trade-offs."),
      ("NC State - Stationary Sprinkler Irrigation Systems", "https://content.ces.ncsu.edu/stationary-sprinkler-irrigation-system-1", "Spacing, operating pressure and uniformity basics for stationary/micro-sprinkler layouts."),
    ],
    [ # M4 Surface Irrigation & Water Harvesting
      ("Oklahoma State - Surface Irrigation Systems", "https://extension.okstate.edu/fact-sheets/surface-irrigation-systems", "Furrow vs basin vs border: where each wins, and the management costs of each method."),
      ("FAO - Surface Irrigation Design (chapter)", "https://www.fao.org/4/t0231e/t0231e04.htm", "Design variables that make surface irrigation efficient: stream size, field length, slope and cutoff time."),
    ],
    [ # M5 Smart Irrigation & Automation
      ("UF/IFAS AE442 - Smart Irrigation Controllers", "https://ask.ifas.ufl.edu/publication/AE442", "How ET-based and soil-moisture controllers decide when to irrigate, with measured water savings."),
      ("EPA WaterSense - Soil Moisture-Based Irrigation Controllers", "https://www.epa.gov/watersense/soil-moisture-based-irrigation-controllers", "How sensor-based controllers override schedules and earn WaterSense certification."),
    ],
    [ # M6 Pumping, Energy & Whole-System Performance
      ("Nebraska CropWatch - Is Your Pumping Plant Doing All It Can?", "https://cropwatch.unl.edu/your-pumping-plant-doing-all-it-can/", "Field pump tests consistently find 14% average energy savings from simple adjustments."),
      ("K-State MF2360 - Comparing Irrigation Energy Costs", "https://bookstore.ksre.ksu.edu/download/comparing-irrigation-energy-costs_MF2360", "The Nebraska Pumping Plant Criteria as the common yardstick for comparing energy sources and plants."),
    ],
  ],
  "extra_course_42.ts": [
    [ # M1 Introduction to BSF
      ("Purdue Extension E-276 - Black Soldier Fly Composting Guide", "https://extension.entm.purdue.edu/publications/E-276/E-276.html", "Clear introduction to the species, its biology and why it is an ideal waste-conversion insect."),
      ("CGIAR - Black soldier fly farming for feed and biofertilizer (practical guide)", "https://cgspace.cgiar.org/items/e940c11d-8082-434a-bc62-a2cc44703c8d", "A farm-level how-to covering the full BSF value chain, written for practitioners."),
    ],
    [ # M2 BSF Biology & Lifecycle
      ("Sheppard 2002 - Rearing Methods for the Black Soldier Fly", "https://academic.oup.com/jme/article/39/4/695/904029", "The founding colony-rearing paper: mating, egg hatch and larval development windows."),
      ("Chia 2018 - Threshold Temperatures & Thermal Requirements", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6211680/", "Quantified development time and survival at 27-35 C - the numbers behind lifecycle planning."),
    ],
    [ # M3 Setting Up a BSF Farm
      ("UMass - Black Soldier Fly Larvae Manual", "https://scholarworks.umass.edu/bitstreams/57381598-8fc2-471f-b3c1-e1f4ed402287/download", "Housing, colony establishment and climate parameters (27 C, 30-90% RH) for a working facility."),
      ("Steady-state modular BSF rearing system (open research)", "https://www.sciencedirect.com/science/article/pii/S0956053X25004842", "A continuous-flow facility design that converts cafeteria waste into frass and larvae around the clock."),
    ],
    [ # M4 Larval Rearing & Feeding
      ("Siddiqui 2022 - BSFL and their affinity for organic waste", "https://www.sciencedirect.com/science/article/pii/S0956053X22000010", "Waste reduction up to 84.8% and waste-to-biomass conversion rates by substrate type."),
      ("Tariq 2025 - Black Soldier Fly: A Keystone Species for the Future", "https://pmc.ncbi.nlm.nih.gov/articles/PMC12386371/", "Bioconversion efficiencies and why feedstock quality drives larval performance."),
    ],
    [ # M5 Harvesting & Processing
      ("BSF Larvae and Frass production review (open access)", "https://www.mdpi.com/2077-0472/16/3/309", "Self-harvesting, sieving, drying and the protein-meal and frass product streams that follow."),
      ("ECHO - Black Soldier Fly Larvae Production", "https://www.echocommunity.org/en/resources/86a8212a-a048-41c6-ab31-536c111e75ac", "Field note on larval biomass (37-63% protein) and practical harvesting approaches."),
    ],
    [ # M6 Business & Marketing BSF Products
      ("Munthali 2023 - Economic Cost-Benefit Analysis of BSF", "https://ageconsearch.umn.edu/record/338590/?ln=en", "Profitability assessment of BSF as animal/fish feed, including sensitivity analysis of costs and prices."),
      ("Wageningen UR - Profitability Potential of BSF Larvae", "https://edepot.wur.nl/549892", "Enterprise-level economics of rearing larvae on manure, with labor and feed-cost breakdowns."),
    ],
  ],
  "extra_course_43.ts": [
    [ # M1 Introduction to Tilapia Farming
      ("SRAC - Tilapia species & production overview", "https://srac.msstate.edu/tilapia.html", "Why tilapia dominate warm-water aquaculture: hardiness, water-quality tolerance and feeding flexibility."),
      ("AgMRC - Tilapia commodity profile", "https://www.agmrc.org/commodities-products/aquaculture/aquaculture-fin-fish-species/tilapia", "US market structure, harvest-size economics and marketing constraints to plan around."),
    ],
    [ # M2 Pond Construction & Preparation
      ("SRAC - Fact sheet library (site selection & construction series)", "https://srac.msstate.edu/FactSheets.html", "The authoritative collection covering site selection, pond construction and preparation."),
      ("Ohio State South Centers - Site Selection, Facility Design & Systems Selection", "https://southcenters.osu.edu/sites/southc/files/site-library/site-documents/abc/SiteSelectFacilityDesignSystemsSelect.pdf", "Soil permeability testing, water supply and pond layout decisions before you dig."),
    ],
    [ # M3 Tilapia Breeding & Hatchery
      ("Texas A&M - Sex Reversal of Tilapia in Earthen Ponds", "https://extension.rwfm.tamu.edu/wp-content/uploads/sites/8/2013/09/Sex-Reversal-of-Tilapia-in-Earthen-Ponds.pdf", "Brood-stock stocking and hormonal monosex fry production - the standard hatchery practice."),
      ("WorldFish - Extension Manual on Mono-sex Tilapia Production", "https://digitalarchive.worldfishcenter.org/bitstreams/41268f3e-2aaa-4c20-87ad-c10c9d0113a0/download", "The 10-day sex-reversal feeding window plus nursery and grow-out steps in one manual."),
    ],
    [ # M4 Feed Management & Nutrition
      ("Global Seafood Alliance - Advances in Tilapia Nutrition", "https://www.globalseafood.org/advocate/advances-in-tilapia-nutrition-part-1/", "Practical feeding regimes and 32-35% crude-protein grow-out feed formulation guidance."),
      ("Nile tilapia growth and environmental factors review (open access)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9640449/", "How feeding frequency, temperature and diet interact with feed conversion and growth."),
    ],
    [ # M5 Water Quality & Disease Management
      ("Boyd - Farm-Level Issues in Aquaculture Certification: Tilapia", "https://extension.rwfm.tamu.edu/wp-content/uploads/sites/8/2013/09/Farm-Level-Issues-in-Aquaculture-Certification-Tilapia.pdf", "Authoritative treatment of dissolved oxygen, ammonia and pH management in tilapia ponds."),
      ("The Fish Site - Maintaining Good Water Quality on Your Tilapia Farm", "https://thefishsite.com/articles/how-to-maintain-good-water-quality-on-your-tilapia-farm", "Practical DO, salinity and ammonia targets with monitoring advice."),
    ],
    [ # M6 Harvesting, Processing & Marketing
      ("FAO - Handling, Processing & Marketing of Tilapia", "https://www.fao.org/4/s4863e/s4863e09.htm", "Harvest timing matched to markets, plus the post-harvest chain from pond to buyer."),
      ("SEAFDEC - Farming Tilapia manual", "https://www.seafdec.org.ph/tilapia/", "Complete production manual covering cages, pens, ponds and tanks through harvest."),
    ],
  ],
  "extra_course_44.ts": [
    [ # M1 Aquaponics Fundamentals
      ("NMSU Circular 680 - Important Water Quality Parameters in Aquaponics", "https://pubs.nmsu.edu/_circulars/CR680/", "System components, the nitrogen cycle and the water parameters that hold the whole loop together."),
      ("Oklahoma State - Principles of Small-Scale Aquaponics", "https://extension.okstate.edu/fact-sheets/principles-of-small-scale-aquaponics", "How fish waste feeds plants, with the 2-4 oz feed per 10 sq ft balance rule of thumb."),
    ],
    [ # M2 System Design & Construction
      ("Clemson Land-Grant Press - Aquaponics: System Layout & Components", "https://lgpress.clemson.edu/publication/aquaponics-system-layout-and-components/", "Tank, filtration, grow-bed and plumbing choices laid out component by component."),
      ("FAO - Small-Scale Aquaponic Food Production manual", "https://openknowledge.fao.org/handle/20.500.14283/i4021e", "The full design-and-build manual: component ratios, media-bed vs DWC layouts and construction."),
    ],
    [ # M3 Water Chemistry & Biology
      ("Oklahoma State - Nitrification & Maintenance in Media-Bed Aquaponics", "https://extension.okstate.edu/fact-sheets/nitrification-and-maintenance-in-media-bed-aquaponics", "How the ammonia-to-nitrate bacterial cycle establishes and what to monitor during startup."),
      ("Wongkiew 2017 - Nitrogen Transformations in Aquaponic Systems (review)", "https://www.sciencedirect.com/science/article/abs/pii/S0144860916301510", "Peer-reviewed analysis of how pH, oxygen and loading rate drive nitrogen conversion."),
    ],
    [ # M4 Fish & Plant Management
      ("FAO manual - Fish & Plant Production Management chapters", "https://openknowledge.fao.org/handle/20.500.14283/i4021e", "Stocking densities, feeding tables, crop selection and harvesting schedules in one reference."),
      ("Oklahoma State - Principles (feeding-rate ratios)", "https://extension.okstate.edu/fact-sheets/principles-of-small-scale-aquaponics", "The feed-per-square-meter ratio that keeps fish, bacteria and plants in balance."),
    ],
    [ # M5 Common Problems & Troubleshooting
      ("NMSU CR680 - Water quality troubleshooting", "https://pubs.nmsu.edu/_circulars/CR680/", "Symptoms and fixes for ammonia spikes, low oxygen, pH drift and stalled plant growth."),
      ("pH dynamics in aquaponic systems review (open access)", "https://www.mdpi.com/2071-1050/15/9/7137", "Why pH swings cause nutrient deficiencies and fish stress, and how to manage them."),
    ],
    [ # M6 Commercial Aquaponics & Business
      ("Oklahoma State - Economics of Aquaponics", "https://extension.okstate.edu/fact-sheets/economics-of-aquaponics", "Enterprise structure: vegetables carry the profit while fish often break even."),
      ("SARE GS13-125 - Economic Analysis of Commercial Aquaponic Production", "https://projects.sare.org/sare_project/gs13-125/", "Survey of working commercial farms on capital, operating costs and the path to profitability."),
    ],
  ],
  "extra_course_45.ts": [
    [ # M1 Introduction to Mushroom Cultivation
      ("UF/IFAS SS662 - Grow Your Own Oyster Mushrooms at Home", "https://ask.ifas.ufl.edu/publication/SS662", "Low-cost oyster cultivation on straw and paper - ideal first crop to learn the cultivation chain."),
      ("Cornell Small Farms - Specialty Mushroom Cultivation guide", "https://smallfarms.cornell.edu/resources/specialty-mushroom-cultivation/", "From spawn to sales: the complete production and business pathway for specialty mushrooms."),
    ],
    [ # M2 Substrate Preparation
      ("NAMYCO - Preparation of Mushroom Growing Substrates", "https://namyco.org/interests/cultivation/preparation-of-mushroom-growing-substrates/", "Pasteurization temperatures and timing for straw and other bulk substrates."),
      ("Pasteurization of agricultural substrates for edible mushrooms (open access)", "https://office2.jmbfs.org/index.php/JMBFS/article/download/5729/491/28248", "Why pasteurize (not sterilize) straw, and steam vs chemical methods compared."),
    ],
    [ # M3 Spawn Production & Inoculation
      ("Penn State Plant Pathology - Spawn Preparation", "https://plantpath.psu.edu/about/facilities/mushroom/cultures-spawn/spawn-preparation", "Industry-standard grain-spawn process: culture to sterilized grain to finished spawn."),
      ("FreshCap - Making Perfect Grain Spawn", "https://freshcap.com/blogs/growing/how-to-make-perfect-grain-spawn-for-growing-mushrooms-at-home", "Step-by-step grain hydration, sterilization and inoculation, with the 1L-to-1000L expansion logic."),
    ],
    [ # M4 Colonization & Fruiting
      ("Cornell Small Farms guide - Fruiting rooms & environment", "https://smallfarms.cornell.edu/resources/specialty-mushroom-cultivation/", "Colonization vs fruiting parameters: temperature, humidity and fresh-air management per stage."),
      ("Redwood Mushroom Supply - Fresh Air Exchange for Cultivation", "https://www.redwoodmushroomsupply.com/blogs/mushroom-cultivation/fresh-air-exchange-for-mushroom-cultivation", "Why CO2 buildup produces leggy stems and how FAE triggers pinning."),
    ],
    [ # M5 Harvesting & Processing
      ("UC Davis Postharvest - Mushroom produce facts", "https://postharvest.ucdavis.edu/produce-facts-sheets/mushroom", "Optimal 1.5 C cold storage and the 5-7 day fresh shelf life you must sell within."),
      ("Fresh Mushroom Preservation Techniques (open-access review)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8465629/", "Handling, cooling and packaging options that extend quality past harvest."),
    ],
    [ # M6 Mushroom Business & Marketing
      ("Cornell Small Farms - Three Sectors of the Specialty Mushroom Industry", "https://smallfarms.cornell.edu/resources/specialty-mushroom-cultivation/3-sectors-of-the-specialty-mushroom-industry/", "The spawn, block and fruiting-sales business models - choose your market position."),
      ("NE SARE - Oyster Mushroom Cultivation in the Northeast", "https://northeast.sare.org/resources/oyster-mushroom-cultivation/", "Farmer-developed enterprise guide with costs, yields and market channels for a real operation."),
    ],
  ],
  "extra_course_46.ts": [
    [ # M1 Vertical Farming Fundamentals
      ("Virginia Tech SPES-818 - What are Indoor Vertical Farms?", "https://pubs.ext.vt.edu/SPES/spes-818-what-are-indoor-vertical-farms.html", "Defines CEA and stacked indoor production and explains why crops are grown this way."),
      ("Cornell - Controlled Environment Agriculture", "https://cea.cals.cornell.edu/", "Leading CEA research program covering vertical farms, plant factories and their systems."),
    ],
    [ # M2 LED Lighting & Energy
      ("MSU Floriculture - Daily Light Integral defined", "https://www.canr.msu.edu/resources/daily_light_integral_defined", "The DLI concept that turns LED fixtures into a lighting recipe per crop."),
      ("MSU Floriculture - Increasing the DLI", "https://www.canr.msu.edu/resources/increasing-dli", "Fixture placement, intensity and photoperiod levers - and their energy cost."),
    ],
    [ # M3 Hydroponic Systems for Vertical Farms
      ("Virginia Tech SPES-464 - Deep Water Culture", "https://pubs.ext.vt.edu/SPES/spes-464/spes-464.html", "DWC build and operation - the raft system most vertical farms are built on."),
      ("USDA NAL - Hydroponics", "https://www.nal.usda.gov/farms-and-agricultural-production-systems/hydroponics", "Overview of hydroponic system types and their nutrient-management demands."),
    ],
    [ # M4 Climate Control & Automation
      ("MSU Floriculture - Greenhouse Temperature Management", "https://www.canr.msu.edu/floriculture/resources/greenhouse-temperature", "Temperature as the master control of crop timing and energy use in covered production."),
      ("UAF - Controlling the Greenhouse Environment", "https://www.uaf.edu/ces/publications/database/gardening/controlling-greenhouse-environment.php", "How controllers sense conditions and actuate vents, heat and mist automatically."),
    ],
    [ # M5 Crop Selection & Production Planning
      ("USDA ERS EIB-264 - Trends in Controlled Environment Agriculture", "https://www.ers.usda.gov/sites/default/files/_laserfiche/publications/108221/EIB-264.pdf?v=46165", "Crop categories, production data and industry trends to anchor your crop plan."),
      ("Vatistas 2022 - Controlled-Environment Horticulture review (open access)", "https://www.mdpi.com/2073-4433/13/8/1258", "Evidence on which leafy greens and herbs perform in CEA systems and why."),
    ],
    [ # M6 Business & Economics of Vertical Farming
      ("Avgoustaki 2020 - How energy innovation in indoor vertical farming can improve economics", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7516583/", "Breaks down operating costs (energy is the dominant line) and where efficiency pays."),
      ("Miserocchi 2025 - Benchmarking Energy Efficiency in Vertical Farming", "https://www.sciencedirect.com/science/article/pii/S2451904924007832", "Current 10-18 kWh/kg energy benchmarks for lettuce - the numbers your business plan must beat."),
    ],
  ],
  "extra_course_47.ts": [
    [ # M1 Regenerative Agriculture Principles
      ("USDA NRCS - Regenerative Pilot Program", "https://www.nrcs.usda.gov/programs-initiatives/regenerative-pilot-program", "USDA's working definition of regenerative agriculture and the practices it funds."),
      ("Oklahoma State - Regenerative Agriculture: An Introduction & Overview", "https://extension.okstate.edu/fact-sheets/regenerative-agriculture-an-introduction-and-overview", "The soil-cover and minimal-disturbance principles explained for field application."),
    ],
    [ # M2 No-Till Farming
      ("Penn State - No-Till Farming and Healthy Soils Work Hand in Hand", "https://extension.psu.edu/no-till-farming-and-healthy-soils-work-hand-in-hand/", "How residue and biology replace tillage to build structure and organic matter."),
      ("NC State - No-Till Management", "https://soilmanagement.ces.ncsu.edu/tillage-management/no-till/", "Organic matter, structure and microbial benefits of stopping tillage."),
    ],
    [ # M3 Cover Crops & Green Manures
      ("Midwest Cover Crops Council - Selector Tools", "https://www.midwestcovercrops.org/selector-tools/", "Match cover-crop species to your region, rotation and goals."),
      ("SARE - Managing Cover Crops Profitably", "https://www.sare.org/resources/managing-cover-crops-profitably-3rd-edition/", "The field handbook on establishment, termination and fitting covers into rotations."),
    ],
    [ # M4 Composting & Soil Amendments
      ("Cornell Composting", "https://compost.css.cornell.edu/", "C:N ratios, recipes and the science of building stable compost."),
      ("NC State - Compost Production & Use in Sustainable Farming", "https://content.ces.ncsu.edu/compost-production-and-use-in-sustainable-farming-systems", "Application rates and how compost feeds the soil food web on working farms."),
    ],
    [ # M5 Holistic Grazing & Livestock Integration
      ("Johnson 2022 - Adaptive multi-paddock grazing influence on soil food webs", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9306548/", "AMP grazing vs continuous grazing: measured effects on soil biology and carbon."),
      ("USDA ARS - Adaptive multi-paddock rotational grazing alters foraging behavior", "https://www.ars.usda.gov/ARSUserFiles/30123025/Publications/2023/Augustine%20et%20al.%202023%20AEE_AMP%20alters%20foraging%20behavior%20and%20grazing%20distribution.pdf", "Ranch-scale experiment on how short graze / long recovery changes distribution and land health."),
    ],
    [ # M6 Economics & Transition to Regenerative
      ("Rodale Institute - Farming Systems Trial", "https://rodaleinstitute.org/science/farming-systems-trial/", "The 40-year side-by-side trial: regenerative systems match conventional yields with far better soil."),
      ("Rodale Institute - Regenerative Organic Agriculture & the Soil Carbon Solution", "https://rodaleinstitute.org/education/resources/regenerative-agriculture-and-the-soil-carbon-solution/", "White paper on carbon economics and the transition case for farmers."),
    ],
  ],
  "extra_course_48.ts": [
    [ # M1 Agroforestry Systems Overview
      ("USDA National Agroforestry Center", "https://www.fs.usda.gov/nac/", "The federal hub for agroforestry research, practice guides and technical assistance."),
      ("USDA - Agroforestry", "https://www.usda.gov/forestry/agroforestry", "The five agroforestry systems defined, from alley cropping to forest farming."),
    ],
    [ # M2 Tree Selection & Planting
      ("SARE North Central - Training Manual for Applied Agroforestry Practices", "https://northcentral.sare.org/resources/training-manual-for-applied-agroforestry-practices/", "Species selection, spacing and establishment guidance for all five practices."),
      ("Mississippi State - Silvopasture: Grazing Systems Can Add Value to Trees", "https://extension.msstate.edu/publications/silvopasture-grazing-systems-can-add-value-trees", "Tree row/set layouts with wide alleys - planting geometry that keeps forage productive."),
    ],
    [ # M3 Pasture Management in Agroforestry
      ("USDA NAC - Silvopasture practice page", "https://www.fs.usda.gov/nac/practices/silvopasture.php", "Integrating trees, forage and livestock on the same acre - the practice standard."),
      ("UW-Madison - Establishing Silvopasture by Planting Trees", "https://cropsandsoils.extension.wisc.edu/articles/establishing-silvopasture-by-planting-trees/", "Controlled grazing around young trees and the climate/land benefits of doing it right."),
    ],
    [ # M4 Economics & Carbon Markets
      ("Penn State - Agroforestry (business & economics)", "https://extension.psu.edu/forests-and-wildlife/forestry-business-and-economics/agroforestry/", "Comparing carbon-contract income with other agroforestry revenue opportunities."),
      ("Muthuri 2023 - Agroforestry's contribution to livelihoods & carbon sequestration", "https://www.sciencedirect.com/science/article/pii/S266671932300064X", "Peer-reviewed evidence on income diversification and carbon storage across systems."),
    ],
    [ # M5 Design & Implementation
      ("USDA NAC - Agroforestry Practices", "https://www.fs.usda.gov/nac/practices/", "Design considerations for windbreaks, buffers, alley cropping, silvopasture and forest farming."),
      ("USDA NAC - Agroforestry Publications", "https://www.fs.usda.gov/nac/resources/publications/index.php", "The Agroforestry Notes library: short, practical design and establishment guides."),
    ],
    [ # M6 Management & Long-Term Success
      ("Agroforestry.org - Overstory #190: Silvopasture, An Agroforestry Practice", "https://agroforestry.org/the-overstory/80-overstory-190-silvopasture-an-agroforestry-practice", "Management decisions after establishment: pruning, thinning and grazing integration."),
      ("UNL - Establishing Silvopastures on Wooded Sites", "https://digitalcommons.unl.edu/cgi/viewcontent.cgi?article=1029&context=agroforestnotes", "Converting wooded sites and managing them for forage, livestock and timber long term."),
    ],
  ],
  "extra_course_49.ts": [
    [ # M1 Agrivoltaics Fundamentals
      ("DOE - Agrivoltaics: Solar and Agriculture Co-Location", "https://www.energy.gov/cmei/systems/agrivoltaics-solar-and-agriculture-co-location", "The federal research overview: what agrivoltaics is and the benefits under study."),
      ("USDA Climate Hubs NE - Agrivoltaics: Coming Soon to a Farm Near You?", "https://www.climatehubs.usda.gov/hubs/northeast/topic/agrivoltaics-coming-soon-farm-near-you", "Farmer-facing introduction to co-location research and the InSPIRE program."),
    ],
    [ # M2 System Design & Installation
      ("Oregon State - Agrivoltaics Research Program", "https://agsci.oregonstate.edu/agrivoltaics", "The 5-acre working-farm installation at NWREC: panel layout, spacing and crop rows in practice."),
      ("InSPIRE - Open Energy Information wiki", "https://openei.org/wiki/InSPIRE", "Multi-site trial designs, tools and results from the national agrivoltaics research network."),
    ],
    [ # M3 Crop Selection & Management
      ("USDA Climate Hub NW - Agrivoltaics: Pairing Solar Power & Agriculture", "https://www.climatehubs.usda.gov/hubs/northwest/topic/agrivoltaics-pairing-solar-power-and-agriculture-northwest", "Oregon trial results (potatoes +20% under panels) and crop suitability guidance."),
      ("NCAT - Crops Uniquely Suited to Agrivoltaic Settings", "https://www.ncat.org/blog/crops-uniquely-suited-to-growth-in-agrivoltaic-settings/", "Which crops tolerate 35-50% light reduction and still yield - variety selection basics."),
    ],
    [ # M4 Livestock Integration
      ("American Solar Grazing Association", "https://solargrazing.org/", "The sheep-on-solar business model: contracts, certification and the grazier network."),
      ("UW-Extension - Solar Grazing", "https://economicdevelopment.extension.wisc.edu/reset/solar-grazing/", "Producer income example and what it takes to manage sheep under panels."),
    ],
    [ # M5 Policy & Incentives
      ("USDA Rural Development - REAP grants & guaranteed loans", "https://www.rd.usda.gov/programs-services/energy-programs/rural-energy-america-program-renewable-energy-systems-energy-efficiency-improvement-guaranteed-loans", "The main federal funding route for on-farm renewable energy systems."),
      ("USDA ERS Amber Waves - Common Ground for Agriculture and Solar Energy", "https://www.ers.usda.gov/amber-waves/2024/april/common-ground-for-agriculture-and-solar-energy-federal-funding-supports-research-and-development-in-agrivoltaics", "DOE and USDA research-funding landscape for agrivoltaics."),
    ],
    [ # M6 Future Trends & Advanced Applications
      ("IEA PVPS - Dual Land Use for Agriculture & Solar Power Production", "https://iea-pvps.org/key-topics/dual-land-use-agriculture-solar-power-production/", "Global status report on agrivoltaic systems, performance and outlook."),
      ("Dutta 2026 - Current progress and prospects of agrivoltaics (review)", "https://www.sciencedirect.com/science/article/pii/S2950409026000316", "Emerging system designs and research directions for the next decade."),
    ],
  ],
  "extra_course_50.ts": [
    [ # M1 Carbon Farming Fundamentals
      ("Colorado State - Soil Carbon Solutions Center resource guide", "https://www.soilcarbonsolutionscenter.com/resources-guide", "Decision-oriented guides on soil carbon sequestration built for farmers."),
      ("USDA NRCS - Soil Carbon Monitoring & Research Network", "https://www.nrcs.usda.gov/about/priorities/inflation-reduction-act/soil-carbon-monitoring-and-research-network", "How national soil-carbon baselines are being established on working lands."),
    ],
    [ # M2 Carbon Credit Protocols
      ("Verra - VM0042 Improved Agricultural Land Management v2.2", "https://verra.org/methodologies/vm0042-improved-agricultural-land-management-v2-2/", "The leading global methodology for quantifying soil-carbon credits."),
      ("Climate Action Reserve - U.S. Soil Enrichment Protocol", "https://climateactionreserve.org/how/protocols/ncs/soil-enrichment/", "The U.S. protocol for quantifying, monitoring and verifying soil-carbon projects."),
    ],
    [ # M3 Measurement & Verification
      ("FAO - GSOC-MRV Protocol", "https://openknowledge.fao.org/handle/20.500.14283/cb0509en", "The global protocol for measuring, monitoring, reporting and verifying soil organic carbon."),
      ("Smith 2019 - How to measure, report and verify soil carbon change", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6973036/", "Direct sampling vs modeled estimates - strengths and limits of each approach."),
    ],
    [ # M4 Carbon Farming Practices
      ("USDA NRCS - Climate-Smart Mitigation Activities", "https://www.nrcs.usda.gov/conservation-basics/climate/climate-smart-mitigation-activities", "The practice list that forms the backbone of most carbon-farming plans."),
      ("USDA Climate Hub CA - Soil Health & Carbon Farming", "https://www.climatehubs.usda.gov/hubs/california/topic/soil-health-soil-amendments-and-carbon-farming", "Regional guidance on amendments and practices that build soil carbon."),
    ],
    [ # M5 Building a Carbon Farming Business
      ("Iowa State AgDM A1-76 - How to Grow & Sell Carbon Credits in U.S. Agriculture", "https://www.extension.iastate.edu/agdm/crops/html/a1-76.html", "Side-by-side comparison of 18 private carbon programs - who pays, for what, how much."),
      ("UNL - Ag Carbon Credit Contract Checklist", "https://cap.unl.edu/news/ag-carbon-credit-contract-checklist/", "The contract terms to check before signing: additionality, permanence and payment triggers."),
    ],
    [ # M6 Future of Carbon Markets
      ("GAO-25-107128 - Voluntary Carbon Markets", "https://www.gao.gov/products/gao-25-107128", "Federal assessment of market integrity challenges and the government's limited current role."),
      ("CRS - Voluntary Carbon Credit Markets and the Commodity Exchange Act", "https://www.congress.gov/crs-product/R48095", "Market structure and the regulatory questions shaping agriculture's role in future carbon markets."),
    ],
  ],
}

BASE = "src/convex/"
BLOCK_TMPL = "        {\n          type: \"resources\",\n          title: \"Go deeper\",\n          items: [\n__ITEM_LINES__          ],\n        },\n"

def build_block(items):
    lines = []
    for (label, url, note) in items:
        lines.append('            {\n')
        lines.append('              label: %s,\n' % json_str(label))
        lines.append('              url: %s,\n' % json_str(url))
        lines.append('              note: %s,\n' % json_str(note))
        lines.append('            },\n')
    inner = "".join(lines)
    return BLOCK_TMPL.replace("__ITEM_LINES__", inner)

def json_str(s):
    # emit TS double-quoted string, escaping backslashes, quotes and control chars
    out = '"'
    for ch in s:
        if ch == "\\":
            out += "\\\\"
        elif ch == '"':
            out += '\\"'
        elif ch == "\n":
            out += "\\n"
        else:
            out += ch
    out += '"'
    return out

total = 0
for fname, modules in DATA.items():
    path = BASE + fname
    t = open(path, encoding="utf-8").read()
    if 'type: "resources"' in t:
        print("skip %s (already has resources)" % fname)
        continue
    n_quizzes = t.count('type: "quiz"')
    assert n_quizzes == 6, fname + " unexpected quiz count: %d" % n_quizzes
    assert len(modules) == 6, fname + " module map mismatch"

    # locate the opening brace line of each quiz object
    quiz_starts = []
    search_from = 0
    for _ in range(n_quizzes):
        marker = t.find('type: "quiz"', search_from)
        assert marker != -1, fname + " quiz marker not found"
        # the line holding the marker is '          type: "quiz",'; its previous
        # line is the '{' that opens the quiz object - insert before that brace
        line_start = t.rfind("\n", 0, marker) + 1
        line_end = t.find("\n", marker)
        full_line = t[line_start:line_end].strip()
        if full_line == 'type: "quiz",':
            # multi-line quiz object: insert before the '{' on the previous line
            brace_line_start = t.rfind("\n", 0, line_start - 1) + 1
            assert t[brace_line_start:line_start].strip() == "{", (fname, repr(t[brace_line_start:line_start]))
            quiz_starts.append(brace_line_start)
        elif full_line.startswith('{ type: "quiz"'):
            # compact single-line quiz object: insert before the whole line
            quiz_starts.append(line_start)
        else:
            raise AssertionError((fname, repr(full_line)))
        search_from = marker + 12

    # build blocks; insert from last to first so offsets stay valid
    blocks = [build_block(m) for m in modules]
    new_t = t
    for idx in sorted(range(len(quiz_starts)), reverse=True):
        new_t = new_t[:quiz_starts[idx]] + blocks[idx] + new_t[quiz_starts[idx]:]

    out = io.open(path, "w", encoding="utf-8", newline="")
    out.write(new_t)
    out.close()
    total += len(modules)
    print("patched %s (%d modules)" % (fname, len(modules)))

print("TOTAL modules patched:", total)
