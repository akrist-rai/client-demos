// Original questions, organised by NCERT chapter. No text is copied from NCERT books or past papers.
(function (root) {
const CH = {};
const chapters = (s, c, pre, list) => list.split("|").forEach((n, i) => CH[pre + (i + 1)] = { id: pre + (i + 1), s, c, n });
chapters("Physics", 11, "P", "Units and measurements|Motion in a straight line|Motion in a plane|Laws of motion|Work, energy and power|Rotational motion|Gravitation|Properties of solids|Properties of fluids|Thermal properties of matter|Thermodynamics|Kinetic theory|Oscillations|Waves");
chapters("Physics", 12, "Q", "Electric charges and fields|Potential and capacitance|Current electricity|Moving charges and magnetism|Magnetism and matter|Electromagnetic induction|Alternating current|Electromagnetic waves|Ray optics|Wave optics|Dual nature of matter|Atoms|Nuclei|Semiconductors");
chapters("Chemistry", 11, "C", "Basic concepts and moles|Structure of the atom|Periodic properties|Chemical bonding|Chemical thermodynamics|Equilibrium|Redox reactions|Organic basics|Hydrocarbons");
chapters("Chemistry", 12, "D", "Solutions|Electrochemistry|Chemical kinetics|p-block elements|d- and f-block elements|Coordination compounds|Haloalkanes and haloarenes|Alcohols, phenols and ethers|Aldehydes, ketones and acids|Amines|Biomolecules in chemistry");
chapters("Biology", 11, "B", "The living world|Biological classification|Plant kingdom|Animal kingdom|Morphology of flowering plants|Anatomy of flowering plants|Structural organisation in animals|Cell: the unit of life|Biomolecules|Cell cycle and division|Photosynthesis|Respiration in plants|Plant growth and development|Breathing and exchange of gases|Body fluids and circulation|Excretion|Locomotion and movement|Neural control|Chemical coordination");
chapters("Biology", 12, "E", "Reproduction in flowering plants|Human reproduction|Reproductive health|Inheritance and variation|Molecular basis of inheritance|Evolution|Human health and disease|Microbes in human welfare|Biotechnology: principles|Biotechnology: applications|Organisms and populations|Ecosystem|Biodiversity and conservation");

// chapter | question | right answer | three wrong answers | reason
const TEXT = `
P1|Which quantity has no dimensions?|Strain|Stress|Work|Momentum|Strain is a ratio of two lengths, so its dimensions cancel.
P1|How many significant figures are there in 0.00450?|3|2|5|6|Zeros before the 4 only place the decimal point. The final zero counts, so the figures are 4, 5 and 0.
P2|What does the area under a velocity-time graph give?|Displacement|Acceleration|Speed|Force|Area is velocity multiplied by time, which is displacement.
P3|At the top of a projectile's path, its velocity is|horizontal and not zero|zero|vertical and upward|vertical and downward|Only the vertical part becomes zero. The horizontal part never changes when air resistance is ignored.
P4|A passenger moves forward when a bus stops suddenly. Which idea explains this?|Inertia|Friction|Impulse|Weightlessness|The passenger's body tends to keep moving at its earlier speed.
P5|The work done by the centripetal force on a body in uniform circular motion is|zero|positive|negative|dependent on the speed|The force is always at right angles to the displacement, so it does no work.
P6|A skater pulls in both arms while spinning. What stays constant if there is no external torque?|Angular momentum|Moment of inertia|Angular velocity|Rotational kinetic energy|The moment of inertia falls and the spin rises, keeping their product the same.
P7|If Earth's radius shrank and its mass stayed the same, the acceleration due to gravity at the surface would|increase|decrease|stay the same|become zero|g = GM/R², so a smaller R gives a larger g.
P8|Which material is the most elastic in the physics sense?|Steel|Rubber|Wax|Clay|Steel needs more stress for the same strain, so its Young's modulus is higher than that of rubber.
P9|Bernoulli's principle follows from the conservation of|energy|mass|momentum|charge|It balances pressure energy, kinetic energy and potential energy along a streamline.
P10|Water is densest at about|4 °C|0 °C|10 °C|100 °C|Water contracts on heating from 0 °C to 4 °C and expands after that.
P11|In an adiabatic process, what is zero?|Heat exchanged|Work done|Change in internal energy|Change in temperature|Adiabatic means that no heat enters or leaves the system.
P12|The average kinetic energy of gas molecules depends only on|temperature|pressure|volume|the kind of gas|For translation, it is 3/2 kT per molecule.
P13|Where is the speed of a simple pendulum greatest?|At the mean position|At the extreme positions|Halfway between them|It is the same everywhere|All the energy is kinetic at the mean position.
P14|Sound cannot travel through|a vacuum|water|steel|air|Sound is a mechanical wave, so it needs a medium.
Q1|The electric field inside a charged conductor at rest is|zero|greatest at the centre|equal to the surface field|dependent on its shape|Free charges move until the field inside is zero.
Q2|A dielectric slab fills an isolated charged capacitor. What stays the same?|Charge|Capacitance|Potential difference|Stored energy|The capacitor is isolated, so its charge has nowhere to go.
Q3|Kirchhoff's junction rule is based on the conservation of|charge|energy|momentum|mass|The charge that enters a junction each second must also leave it.
Q4|A charged particle moves parallel to a uniform magnetic field. The magnetic force on it is|zero|greatest|along the field|opposite to the field|F = qvB sin θ, and θ is 0.
Q5|Which kind of material is weakly repelled by a magnet?|Diamagnetic|Paramagnetic|Ferromagnetic|All metals|Diamagnetic materials have a small negative susceptibility.
Q5|Above its Curie temperature, a ferromagnetic material becomes|paramagnetic|diamagnetic|a superconductor|a permanent magnet|Heat breaks up the alignment of its domains.
Q6|Lenz's law is a result of the conservation of|energy|charge|momentum|mass|The induced current opposes the change that causes it, so work must be done to produce it.
Q7|In a purely inductive AC circuit, the current|lags the voltage by 90°|leads the voltage by 90°|is in phase with the voltage|lags the voltage by 45°|An inductor opposes changes in current, so the current reaches its peak a quarter cycle later.
Q8|Which of these has the shortest wavelength?|Gamma rays|X-rays|Ultraviolet light|Microwaves|Gamma rays have the highest frequency of these, so they have the shortest wavelength.
Q8|In a vacuum, all electromagnetic waves have the same|speed|frequency|wavelength|energy|They all travel at about 3 × 10⁸ m/s.
Q9|Optical fibres work because of|total internal reflection|dispersion|diffraction|polarisation|Light strikes the core boundary at more than the critical angle and stays inside.
Q10|Which observation shows that light is a transverse wave?|Polarisation|Interference|Diffraction|Reflection|Only transverse waves can be polarised.
Q11|In the photoelectric effect, brighter light of the same frequency increases the|number of electrons emitted each second|maximum kinetic energy|work function|threshold frequency|More photons arrive each second, but each photon carries the same energy.
Q12|Which hydrogen series lies partly in the visible region?|Balmer|Lyman|Paschen|Brackett|Balmer lines come from jumps down to n = 2.
Q13|Which particle has the same mass number and charge as a helium nucleus?|Alpha particle|Beta particle|Proton|Neutron|An alpha particle is two protons and two neutrons.
Q14|Adding a pentavalent impurity to silicon gives|an n-type semiconductor|a p-type semiconductor|an insulator|a superconductor|The fifth valence electron is loosely held and can conduct.
C2|Which quantum number describes the shape of an orbital?|Azimuthal (l)|Principal (n)|Magnetic (m)|Spin (s)|l = 0 is spherical, l = 1 is dumb-bell shaped, and so on.
C2|How many electrons can a d subshell hold?|10|2|6|14|It has five orbitals with two electrons each.
C3|Which atom has the largest radius?|K|Na|Li|H|Atomic radius increases down group 1.
C3|Which element is the most electronegative?|Fluorine|Oxygen|Chlorine|Nitrogen|Fluorine has the highest value on the Pauling scale, about 4.0.
C4|What is the hybridisation of carbon in ethyne?|sp|sp²|sp³|sp³d|Each carbon forms two sigma bonds and two pi bonds.
C4|Which molecule is a bent shape?|H₂O|CO₂|BeCl₂|BF₃|Two lone pairs on oxygen push the O-H bonds together.
C5|For a reaction that is spontaneous at every temperature,|ΔH < 0 and ΔS > 0|ΔH > 0 and ΔS < 0|ΔH < 0 and ΔS < 0|ΔH > 0 and ΔS > 0|ΔG = ΔH − TΔS is then always negative.
C6|Raising the pressure on N₂ + 3H₂ ⇌ 2NH₃ shifts the equilibrium|towards ammonia|towards nitrogen and hydrogen|neither way|towards nitrogen only|The product side has fewer moles of gas.
C6|Which pair makes an acidic buffer?|CH₃COOH and CH₃COONa|HCl and NaCl|NaOH and NaCl|NH₄OH and NH₄Cl|A buffer of this type needs a weak acid and its salt with a strong base.
C7|What is the oxidation number of Mn in KMnO₄?|+7|+5|+4|+2|1 + x + 4(−2) = 0, so x = +7.
C7|In a redox reaction, the oxidising agent|gains electrons|loses electrons|gains protons|stays unchanged|It oxidises the other substance by taking its electrons, so it is reduced.
C8|Which carbocation is the most stable?|(CH₃)₃C⁺|(CH₃)₂CH⁺|CH₃CH₂⁺|CH₃⁺|Three methyl groups spread the positive charge by hyperconjugation and the inductive effect.
C8|Butane and 2-methylpropane are|chain isomers|position isomers|functional isomers|metamers|They share a formula but have different carbon skeletons.
C9|HBr adds to propene without peroxide. The main product is|2-bromopropane|1-bromopropane|1,2-dibromopropane|propane|Markovnikov's rule: hydrogen goes to the carbon that already has more hydrogen.
C9|Which compound turns ammoniacal silver nitrate into a white precipitate?|Ethyne|Ethene|Ethane|Benzene|The acidic hydrogen on a terminal alkyne is replaced by silver.
D1|Which property is colligative?|Osmotic pressure|Colour|Viscosity|Surface tension|It depends on the number of solute particles, not on their nature.
D2|In a galvanic cell, oxidation takes place at the|anode|cathode|salt bridge|voltmeter|Oxidation always happens at the anode. In a galvanic cell the anode is negative.
D3|A catalyst speeds up a reaction because it|provides a path with lower activation energy|raises the temperature|increases the equilibrium constant|makes ΔG more negative|More collisions then have enough energy. The equilibrium position doesn't move.
D4|Which noble gas has no octet in its outer shell?|Helium|Neon|Argon|Krypton|Helium's only shell is full with two electrons.
D4|Which hydrogen halide is the weakest acid in water?|HF|HCl|HBr|HI|The H-F bond is the strongest, so HF ionises least.
D5|Why is Zn²⁺ colourless in water?|Its d subshell is full|It has no electrons|It has one unpaired electron|It is radioactive|With 3d¹⁰ no d-d transition is possible.
D5|The steady fall in size from La³⁺ to Lu³⁺ is called|lanthanoid contraction|the inert pair effect|shielding|disproportionation|4f electrons shield the growing nuclear charge poorly.
D6|What is the coordination number of cobalt in [Co(NH₃)₆]³⁺?|6|3|4|9|Six ammonia molecules each give one donor atom.
D6|Which ligand is bidentate?|Ethane-1,2-diamine|Ammonia|Chloride|Water|It has two nitrogen atoms that can bond to the metal.
D7|Which halide reacts fastest by the SN1 path?|(CH₃)₃CBr|(CH₃)₂CHBr|CH₃CH₂Br|CH₃Br|It forms the most stable carbocation.
D8|The Lucas test tells apart|primary, secondary and tertiary alcohols|aldehydes and ketones|alkenes and alkynes|amines and amides|Tertiary alcohols turn cloudy at once, secondary ones in minutes, and primary ones not at room temperature.
D8|Phenol is more acidic than ethanol because|its anion is stabilised by resonance|it has a larger mass|it has no hydrogen bonds|it is a liquid|The negative charge of phenoxide spreads over the ring.
D9|Which compound gives a silver mirror with Tollens' reagent?|Ethanal|Propanone|Ethanol|Ethoxyethane|Aldehydes are easily oxidised and reduce Ag⁺ to silver.
D10|Which amine gives the carbylamine test?|Aniline|N-methylaniline|N,N-dimethylaniline|Trimethylamine|Only primary amines form foul-smelling isocyanides.
D11|Which bond joins amino acids in a protein?|Peptide bond|Glycosidic bond|Phosphodiester bond|Ester bond|It forms between -COOH of one amino acid and -NH₂ of the next.
D11|Which vitamin is soluble in water?|Vitamin C|Vitamin A|Vitamin D|Vitamin K|Vitamins B and C dissolve in water. A, D, E and K dissolve in fat.
B1|In the name Mangifera indica, indica is the|species epithet|genus|family|order|The first word is the genus and the second is the species epithet.
B1|Which rank comes just above genus?|Family|Species|Order|Class|The order is species, genus, family, order, class, phylum, kingdom.
B1|Which rule applies when a scientific name is written by hand?|Underline the two words separately|Write it all in capitals|Put it in quotation marks|Underline it as one word|In print the name is in italics. By hand each word is underlined.
B2|Which organisms have no cell wall and can live without oxygen?|Mycoplasma|Cyanobacteria|Yeasts|Diatoms|Mycoplasma are the smallest known living cells and have no cell wall.
B2|Lichens are a partnership between a fungus and|an alga|a moss|a bacteriophage|a fern|The alga makes food, and the fungus gives shelter and absorbs water and minerals.
B2|Viroids differ from viruses because viroids have|no protein coat|no nucleic acid|double-stranded DNA|a lipid envelope|A viroid is a short piece of free RNA.
B3|Which plants are called the amphibians of the plant kingdom?|Bryophytes|Pteridophytes|Gymnosperms|Algae|They live on land but need water for fertilisation.
B3|In gymnosperms the ovules are|not enclosed by an ovary wall|enclosed in a fruit|absent|inside the stem|The seeds stay naked before and after fertilisation.
B3|Agar is obtained from|red algae|brown algae|mosses|ferns|Gelidium and Gracilaria, both red algae, are used.
B4|Which animal has a water vascular system?|Starfish|Earthworm|Cockroach|Hydra|Echinoderms use it for movement, feeding and respiration.
B4|Which of these is a cartilaginous fish?|Scoliodon|Labeo|Catla|Hippocampus|Scoliodon, the dogfish, belongs to Chondrichthyes.
B4|Comb plates and bioluminescence are features of|ctenophores|poriferans|annelids|molluscs|Comb jellies move with eight rows of ciliated comb plates.
B5|The pea flower has which kind of aestivation in its petals?|Vexillary|Valvate|Twisted|Imbricate|The large standard overlaps two wings, which overlap the keel.
B5|Pneumatophores help plants such as Rhizophora to|get oxygen for the roots|store food|climb|absorb nitrogen from insects|They grow up out of waterlogged soil and take in air.
B5|A flower with a superior ovary is called|hypogynous|epigynous|perigynous|sterile|The other parts are attached below the ovary.
B6|Which tissue carries water in flowering plants?|Xylem|Phloem|Collenchyma|Cork|Xylem carries water and minerals from the roots.
B6|Casparian strips are found in the|endodermis|epidermis|pith|cortex|They are bands of suberin that make water pass through living cells.
B6|Vascular bundles scattered in the ground tissue are typical of a|monocot stem|dicot stem|dicot root|gymnosperm root|In a dicot stem the bundles form a ring.
B7|Blood is classed as a|connective tissue|epithelial tissue|muscular tissue|neural tissue|It has cells in a fluid matrix and links the body's organs.
B7|A frog's heart has|three chambers|two chambers|four chambers|one chamber|It has two atria and one ventricle.
B7|Which tissue lines the air sacs of the lungs?|Squamous epithelium|Cuboidal epithelium|Ciliated epithelium|Compound epithelium|One layer of flat cells lets gases diffuse quickly.
B8|Which organelle contains its own circular DNA?|Mitochondrion|Golgi apparatus|Lysosome|Ribosome|Mitochondria and chloroplasts have their own DNA and 70S ribosomes.
B8|Proteins are packed and changed for secretion in the|Golgi apparatus|nucleolus|centriole|vacuole|Vesicles from the ER fuse with its cis face and leave from its trans face.
B8|The fluid mosaic model of the membrane was proposed by|Singer and Nicolson|Schleiden and Schwann|Watson and Crick|Hershey and Chase|They described it in 1972.
B9|An enzyme's prosthetic group is|a tightly bound cofactor|the substrate|an inhibitor|the active site itself|It is an organic part bound tightly to the apoenzyme.
B9|Which molecule is a polysaccharide?|Glycogen|Sucrose|Glucose|Lecithin|Glycogen is a branched polymer of glucose.
B9|A competitive inhibitor|raises Km and leaves Vmax unchanged|lowers Vmax only|raises both Km and Vmax|destroys the enzyme|More substrate can overcome it, so Vmax can still be reached.
B10|Crossing over takes place during|pachytene|leptotene|diakinesis|metaphase II|Recombination nodules appear at this stage of prophase I.
B10|Centromeres split and chromatids separate in|anaphase|prophase|metaphase|telophase|The sister chromatids then move to opposite poles.
B10|Cells that no longer divide enter|the G₀ phase|the S phase|the G₂ phase|the M phase|They stay active but don't multiply unless called on.
B11|Where do the light reactions of photosynthesis take place?|Thylakoid membranes|Stroma|Outer envelope|Cytoplasm|The pigments and electron carriers sit in these membranes.
B11|What first accepts CO₂ in C₄ plants?|PEP|RuBP|PGA|OAA|PEP carboxylase joins CO₂ to PEP in the mesophyll cells.
B11|The oxygen released in photosynthesis comes from|water|carbon dioxide|glucose|chlorophyll|Water is split near photosystem II.
B12|What is the net gain of ATP from glycolysis of one glucose, not counting NADH?|2|4|8|36|Four ATP are made and two are used.
B12|The final electron acceptor in aerobic respiration is|oxygen|NAD⁺|pyruvate|cytochrome c|Oxygen joins with electrons and hydrogen to form water.
B12|What is the respiratory quotient when carbohydrate is fully used?|1.0|0.7|0.9|More than 1.5|Equal volumes of CO₂ are released and O₂ used.
B13|Which hormone promotes the closing of stomata?|Abscisic acid|Auxin|Gibberellin|Cytokinin|It builds up during water stress.
B13|Fruit ripening is hastened by|ethylene|abscisic acid|auxin|cytokinin|Ethylene is a gas that also raises the rate of respiration in ripening fruit.
B13|Apical dominance is caused mainly by|auxin|ethylene|cytokinin|gibberellin|Auxin from the shoot tip holds back the side buds.
B14|Most carbon dioxide is carried in the blood as|bicarbonate ions|dissolved gas|carbaminohaemoglobin|carbonic oxide|About 70% travels as bicarbonate.
B14|What does a rise in pCO₂ do to the oxygen dissociation curve?|Shifts it to the right|Shifts it to the left|Makes it a straight line|Has no effect|Haemoglobin then gives up oxygen more easily.
B14|The amount of air breathed in or out in a normal breath is the|tidal volume|residual volume|vital capacity|inspiratory reserve volume|It is about 500 mL.
B15|Which node is the pacemaker of the human heart?|SA node|AV node|Bundle of His|Purkinje fibres|It produces the most action potentials each minute.
B15|In an ECG, the P wave shows|depolarisation of the atria|depolarisation of the ventricles|repolarisation of the ventricles|closure of the valves|The atria contract just after this.
B15|Which blood group has both A and B antigens?|AB|A|B|O|AB red cells carry both, and the plasma has neither antibody.
B16|Where is most of the filtrate reabsorbed?|Proximal convoluted tubule|Loop of Henle|Distal convoluted tubule|Collecting duct|About 70 to 80% of electrolytes and water return to the blood there.
B16|Humans get rid of nitrogen mainly as|urea|ammonia|uric acid|creatinine|Humans are ureotelic. Urea is made in the liver.
B16|Which hormone makes the collecting duct take back more water?|ADH|Aldosterone|ANF|Insulin|ADH, or vasopressin, makes the later parts of the tubule more permeable to water.
B17|During muscle contraction, which band keeps its length?|A band|I band|H zone|The whole sarcomere|Thin filaments slide over thick ones, so the thick filaments' length doesn't change.
B17|Which ion binds to troponin to start contraction?|Calcium|Sodium|Potassium|Chloride|It uncovers the myosin binding sites on actin.
B17|How many pairs of ribs does a human have?|12|10|14|24|Seven pairs are true, three are vertebrochondral and two are floating.
B18|The resting membrane is most permeable to|potassium ions|sodium ions|calcium ions|proteins|It is almost impermeable to sodium ions at rest.
B18|Body temperature and hunger are controlled by the|hypothalamus|cerebellum|medulla|corpus callosum|It also makes hormones that control the pituitary.
B18|Myelin around axons in the peripheral nerves is made by|Schwann cells|microglia|astrocytes|sensory cells|They wrap around the axon with gaps called nodes of Ranvier.
B19|Which gland releases melatonin?|Pineal|Thyroid|Adrenal|Thymus|Melatonin helps keep the daily sleep rhythm.
B19|Which hormone raises the level of calcium in blood?|Parathyroid hormone|Calcitonin|Insulin|Thymosin|It releases calcium from bone and increases its reabsorption.
B19|Lack of iodine in the diet can cause|goitre|diabetes mellitus|acromegaly|Addison's disease|Without enough iodine the thyroid makes less hormone and enlarges.
E1|In flowering plants, the endosperm is usually|triploid|haploid|diploid|tetraploid|One male gamete fuses with two polar nuclei.
E1|How many cells and nuclei are there in a typical mature embryo sac?|7 cells and 8 nuclei|8 cells and 8 nuclei|7 cells and 7 nuclei|8 cells and 7 nuclei|The large central cell holds two polar nuclei.
E1|Transfer of pollen to the stigma of another flower on the same plant is|geitonogamy|autogamy|xenogamy|cleistogamy|It needs a pollinator but is genetically like self-pollination.
E2|Which cells of the testis secrete testosterone?|Leydig cells|Sertoli cells|Spermatogonia|Spermatids|They lie in the spaces between the seminiferous tubules.
E2|Ovulation is triggered by a surge of|LH|progesterone|prolactin|hCG|LH peaks near the middle of the cycle.
E2|Which layer of the blastocyst attaches to the endometrium?|Trophoblast|Inner cell mass|Zona pellucida|Endoderm|The inner cell mass becomes the embryo.
E3|Copper-releasing IUDs work mainly by|reducing the movement of sperm|stopping ovulation|blocking the vas deferens|ending milk production|Copper ions reduce sperm motility and their ability to fertilise.
E3|In ZIFT, what is transferred to the fallopian tube?|A zygote or early embryo|Sperm only|An unfertilised egg only|A blastocyst with more than 100 cells|Embryos with up to 8 blastomeres are placed in the tube.
E3|Which infection is caused by a virus?|Genital herpes|Gonorrhoea|Syphilis|Trichomoniasis|Gonorrhoea and syphilis are bacterial, and trichomoniasis is caused by a protozoan.
E4|Two pink snapdragons (Rr) are crossed. What fraction of offspring are pink?|1/2|1/4|3/4|All|The offspring are 1 red : 2 pink : 1 white, which is incomplete dominance.
E4|A colour-blind man marries a woman with no gene for colour blindness. Their sons will be|all with normal vision|all colour-blind|half colour-blind|one quarter colour-blind|Sons get their X chromosome from the mother.
E4|Down syndrome is caused by an extra copy of chromosome|21|18|13|X|The person has 47 chromosomes.
E4|What is the phenotypic ratio in F₂ of a dihybrid cross with independent assortment?|9:3:3:1|3:1|1:2:1|1:1:1:1|Each trait gives 3:1, and the two combine independently.
E5|Which enzyme joins Okazaki fragments?|DNA ligase|DNA polymerase|Helicase|Primase|It seals the gaps in the lagging strand.
E5|If a DNA strand reads 5′-ATGC-3′, its partner read 5′ to 3′ is|GCAT|TACG|CGTA|ATGC|The strands are antiparallel. Pair the bases, then read the partner backwards.
E5|Which codon is usually the start codon?|AUG|UAA|UGA|UUU|It codes for methionine. UAA, UAG and UGA are stop codons.
E5|In the lac operon, the inducer is|lactose|glucose|tryptophan|galactosidase|Lactose, as allolactose, binds the repressor and frees the operator.
E6|The wings of a butterfly and of a bird are|analogous organs|homologous organs|vestigial organs|identical organs|They do the same job but have different structure and origin.
E6|Which condition changes allele frequencies?|Genetic drift|Random mating|A very large population|No migration|Hardy-Weinberg equilibrium holds when drift, selection, mutation and migration are absent.
E6|Darwin's finches are an example of|adaptive radiation|convergent evolution|artificial selection|a genetic bottleneck|Many species came from one ancestor and fitted different foods.
E7|Malaria is spread by|female Anopheles mosquitoes|male Culex mosquitoes|houseflies|female Aedes mosquitoes|Only females take blood, and Anopheles carries Plasmodium.
E7|Which cells does HIV mainly attack?|Helper T cells|Red blood cells|Platelets|Neurons|Their number falls, so the body loses its defence against infections.
E7|Antibodies given ready-made, such as in an anti-venom injection, give|passive immunity|active immunity|innate immunity|autoimmunity|The body doesn't make them itself, so protection is quick but short.
E8|Which microbe turns milk into curd?|Lactobacillus|Saccharomyces|Penicillium|Rhizobium|Lactic acid bacteria produce acids that set the milk proteins.
E8|A high BOD in river water means|more organic pollution|cleaner water|no microbes|more dissolved oxygen|Microbes need more oxygen to break down more organic matter.
E8|Cyclosporin A is used to|lower immunity after an organ transplant|kill bacteria|dissolve blood clots|lower blood cholesterol|It comes from the fungus Trichoderma polysporum.
E9|Restriction enzymes cut DNA at|specific palindromic sequences|random points|the ends only|RNA primers|The sequence reads the same on both strands in the 5′ to 3′ direction.
E9|In gel electrophoresis, DNA moves towards the positive electrode because it is|negatively charged|positively charged|neutral|a protein|Its phosphate groups are negative. Smaller pieces move further.
E9|Which enzyme makes PCR possible at high temperature?|Taq polymerase|DNA ligase|EcoRI|Reverse transcriptase|It comes from Thermus aquaticus, which lives in hot springs.
E10|Bt cotton is protected from bollworms by|a protein coded by a cry gene|a chemical spray in the seed|thicker leaves|an antibiotic|The toxin becomes active in the insect's alkaline gut.
E10|The first clinical gene therapy, in 1990, was for|ADA deficiency|haemophilia|cystic fibrosis|diabetes|A four-year-old girl was given lymphocytes with a working ADA gene.
E10|Human insulin made from E. coli joins two chains by|disulphide bonds|peptide bonds only|hydrogen bonds only|glycosidic bonds|Chains A and B are made separately and then joined.
E11|When both species benefit, the interaction is|mutualism|commensalism|parasitism|amensalism|Mycorrhiza is an example.
E11|A population growing with unlimited resources shows|a J-shaped curve|an S-shaped curve|a flat line|a bell curve|This is exponential growth. Limited resources give an S-shaped curve.
E11|An orchid growing on a mango branch is an example of|commensalism|predation|competition|parasitism|The orchid benefits and the mango is neither helped nor harmed.
E12|Which pyramid can never be upside down?|Pyramid of energy|Pyramid of numbers|Pyramid of biomass|All of them can be|Energy is lost as heat at each step.
E12|About how much energy passes to the next trophic level?|10%|1%|50%|90%|This is Lindeman's 10% law.
E12|The rate at which producers make biomass, after their own respiration, is|net primary productivity|gross primary productivity|secondary productivity|standing crop|NPP = GPP − respiration.
E13|Which is an example of ex situ conservation?|A seed bank|A national park|A biosphere reserve|A sacred grove|The material is kept away from its natural home.
E13|The main cause of loss of biodiversity is|habitat loss and fragmentation|volcanoes|seed banks|slow evolution|It is the most important of the four major causes.
E13|Species richness usually|falls from the equator to the poles|rises from the equator to the poles|is the same everywhere|is greatest at the poles|The tropics have had longer, steadier conditions and more sunlight.`;

// Number questions. Each makes many versions with a worked answer. w = answers from common mistakes.
const n = x => { const four = Number(x.toPrecision(4)), v = Math.abs(four - x) <= Math.abs(x) * 1e-9 ? four : Number(x.toPrecision(3)); /* exact values keep four figures */ return (Math.abs(v) >= 1e5 || (v && Math.abs(v) < 1e-3)) ? v.toExponential().replace(/e([+-]\d+)/, (_, e) => " × 10" + sup(+e)) : String(v); };
const sup = e => String(e).replace(/./g, c => "⁰¹²³⁴⁵⁶⁷⁸⁹"["0123456789".indexOf(c)] || "⁻");
const res = (a, b, p) => `<svg viewBox="0 0 320 130" role="img" aria-label="${a} ohm and ${b} ohm in ${p ? "parallel" : "series"}"><g fill="none" stroke="currentColor" stroke-width="3">${p ? `<path d="M20 65h60M240 65h60M80 30v70M240 30v70M80 30h45M195 30h45M80 100h45M195 100h45"/><path d="M125 18h70v24h-70zM125 88h70v24h-70z"/>` : `<path d="M10 65h45M125 65h70M265 65h45"/><path d="M55 53h70v24H55zM195 53h70v24h-70z"/>`}</g><g fill="currentColor" font-size="17" font-weight="700" text-anchor="middle">${p ? `<text x="160" y="36">${a} Ω</text><text x="160" y="106">${b} Ω</text>` : `<text x="90" y="71">${a} Ω</text><text x="230" y="71">${b} Ω</text>`}</g></svg>`;
const GEN = [
["P1", r => { const a = r.i(1, 5), b = r.i(1, 4); return { q: `The error in measuring mass is ${a}% and in measuring speed is ${b}%. What is the greatest error in the kinetic energy?`, a: a + 2 * b, w: [a + b, 2 * a + b, a + b * b + 1], u: "%", y: `KE = ½mv², so the error is ${a} + 2 × ${b} = ${a + 2 * b}%.` } }],
["P2", r => { const u = r.i(1, 6) * 10; return { q: `A ball is thrown straight up at ${u} m/s. Taking g = 10 m/s², how high does it rise?`, a: u * u / 20, w: [u * u / 10, u / 10, u * 2], u: " m", y: `h = u²/2g = ${u * u}/20 = ${n(u * u / 20)} m.` } }],
["P2", r => { const a = r.i(2, 6), t = r.i(3, 9); return { q: `A car starts from rest and accelerates at ${a} m/s². How far does it go in ${t} s?`, a: a * t * t / 2, w: [a * t * t, a * t, a * t / 2], u: " m", y: `s = ½at² = ½ × ${a} × ${t * t} = ${a * t * t / 2} m.` } }],
["P3", r => { const u = r.i(2, 8) * 10; return { q: `A ball is thrown at ${u} m/s at 45° to the ground. Taking g = 10 m/s², what is its range?`, a: u * u / 10, w: [u * u / 20, u * u / 40, u * 2], u: " m", y: `R = u² sin 90°/g = ${u * u}/10 = ${u * u / 10} m.` } }],
["P4", r => { const m = r.i(2, 9), f = r.i(3, 9), a = r.i(2, 5); return { q: `A ${m} kg box is pulled along a floor and accelerates at ${a} m/s². Friction is ${f} N. What is the pulling force?`, a: m * a + f, w: [m * a, Math.abs(m * a - f), m * a + 2 * f], u: " N", y: `F − ${f} = ${m} × ${a}, so F = ${m * a + f} N.` } }],
["P4", r => { const m = r.i(4, 7) * 10, a = r.i(1, 4); return { q: `A ${m} kg person stands in a lift accelerating upward at ${a} m/s². Taking g = 10 m/s², what does the scale's push equal?`, a: m * (10 + a), w: [m * 10, m * (10 - a), m * a], u: " N", y: `N = m(g + a) = ${m} × ${10 + a} = ${m * (10 + a)} N.` } }],
["P5", r => { const m = r.i(1, 8), v = r.i(2, 9) * 2; return { q: `How much work brings a ${m} kg body moving at ${v} m/s to rest?`, a: m * v * v / 2, w: [m * v * v, m * v, m * v / 2], u: " J", y: `Work = ½mv² = ½ × ${m} × ${v * v} = ${m * v * v / 2} J.` } }],
["P5", r => { const m = r.i(2, 9) * 10, h = r.i(3, 12), t = r.i(2, 5) * 5; return { q: `A pump lifts ${m} kg of water through ${h} m in ${t} s. Taking g = 10 m/s², what is its power?`, a: m * 10 * h / t, w: [m * h / t, m * 10 * h, m * 10 * t / h], u: " W", y: `P = mgh/t = ${m} × 10 × ${h}/${t} = ${n(m * 10 * h / t)} W.` } }],
["P6", r => { const m = r.i(2, 9), R = r.i(2, 6) / 10; return { q: `What is the moment of inertia of a uniform disc of mass ${m} kg and radius ${R} m about its axis?`, a: m * R * R / 2, w: [m * R * R, m * R * R * .4, m * R * R / 4], u: " kg m²", y: `I = ½MR² = ½ × ${m} × ${n(R * R)} = ${n(m * R * R / 2)} kg m².` } }],
["P7", r => { const k = r.i(2, 5); return { q: `At a height of ${k - 1 == 1 ? "one Earth radius" : k - 1 + " Earth radii"} above the surface, g becomes what fraction of its surface value?`, a: `1/${k * k}`, w: [`1/${k}`, `1/${2 * k + 1}`, `1/${(k + 1) * (k + 1)}`], y: `The distance from the centre is ${k}R, and g falls as 1/r².` } }],
["P8", r => { const F = r.i(2, 9) * 100, A = r.i(1, 5); return { q: `A force of ${F} N stretches a wire of cross-section ${A} mm². What is the stress?`, a: F / A * 1e6, w: [F / A * 1e3, F * A * 1e6, F / A], u: " N/m²", y: `Stress = F/A = ${F}/(${A} × 10⁻⁶) = ${n(F / A * 1e6)} N/m².` } }],
["P9", r => { const d = r.i(2, 9) * 10; return { q: `What pressure does the water alone add at a depth of ${d} m? Take g = 10 m/s² and density 1000 kg/m³.`, a: d * 1e4, w: [d * 1e3, d * 1e5, d * 100], u: " Pa", y: `P = ρgh = 1000 × 10 × ${d} = ${n(d * 1e4)} Pa.` } }],
["P9", r => { const k = r.i(2, 4), v = r.i(1, 4); return { q: `Water flows at ${v} m/s in a pipe. The pipe's diameter then falls to 1/${k} of its size. What is the new speed?`, a: v * k * k, w: [v * k, v / k, v * k * k * k], u: " m/s", y: `Area falls to 1/${k * k}, so the speed rises ${k * k} times.` } }],
["P10", r => { const m = r.i(1, 5), t = r.i(2, 8) * 10; return { q: `How much heat raises ${m} kg of water by ${t} °C? Specific heat is 4200 J/kg °C.`, a: m * 4.2 * t, w: [m * 4.2, t * 4.2 / m + 7, m * t * 2.1], u: " kJ", y: `Q = mcΔT = ${m} × 4200 × ${t} = ${n(m * 4.2 * t)} kJ.` } }],
["P11", r => { const c = r.i(6, 8) * 50, h = c + r.i(2, 8) * 50; return { q: `A Carnot engine works between ${h} K and ${c} K. What is its efficiency?`, a: 100 * (1 - c / h), w: [100 * c / h, 100 * (h - c) / c, 50 * (1 - c / h)], u: "%", y: `η = 1 − T₂/T₁ = 1 − ${c}/${h} = ${n(100 * (1 - c / h))}%.` } }],
["P11", r => { const q = r.i(5, 12) * 100, w = r.i(1, 4) * 100; return { q: `A gas takes in ${q} J of heat and does ${w} J of work. By how much does its internal energy rise?`, a: q - w, w: [q + w, w, q], u: " J", y: `ΔU = Q − W = ${q} − ${w} = ${q - w} J.` } }],
["P12", r => { const k = r.i(2, 5); return { q: `The absolute temperature of a gas becomes ${k * k} times larger. By what factor does the rms speed rise?`, a: k, w: [k * k, 2 * k * k, k * k * k * k], u: " times", y: `The rms speed varies as √T, and √${k * k} = ${k}.` } }],
["P13", r => { const k = r.i(2, 5); return { q: `A simple pendulum is made ${k * k} times longer. Its period becomes`, a: k, w: [k * k, 1 / k, 2 * k * k], u: " times", y: `T = 2π√(l/g), so T rises √${k * k} = ${k} times.` } }],
["P14", r => { const f = r.i(2, 9) * 100, l = r.i(2, 9) / 10; return { q: `A wave has a frequency of ${f} Hz and a wavelength of ${l} m. What is its speed?`, a: f * l, w: [f / l, f * l / 2, l / f * 1000], u: " m/s", y: `v = fλ = ${f} × ${l} = ${n(f * l)} m/s.` } }],
["Q1", r => { const k = r.i(2, 5); return { q: `The distance between two point charges is made ${k} times larger. The force between them becomes`, a: `1/${k * k}`, w: [`1/${k}`, `1/${2 * k}`, `1/${k * k * k}`], u: " of its value", y: `Coulomb's force varies as 1/r², so it falls to 1/${k * k}.`  } }],
["Q2", r => { const c = r.i(2, 9), v = r.i(2, 9) * 10; return { q: `How much energy is stored in a ${c} μF capacitor charged to ${v} V?`, a: c * v * v / 2 / 1000, w: [c * v * v / 1000, c * v / 1000, c * v / 2000], u: " mJ", y: `U = ½CV² = ½ × ${c} × 10⁻⁶ × ${v * v} = ${n(c * v * v / 2000)} mJ.` } }],
["Q3", r => { const a = r.i(1, 6) * 2, b = a * r.i(1, 3); return { q: "What is the combined resistance of this pair?", svg: res(a, b, 1), a: a * b / (a + b), w: [a + b, (a + b) / (a * b), (a + b) / 2], u: " Ω", y: `R = ${a} × ${b}/(${a} + ${b}) = ${n(a * b / (a + b))} Ω.` } }],
["Q3", r => { const a = r.i(1, 9), b = r.i(1, 9), i = r.i(1, 4); return { q: `A current of ${i} A flows through this pair. What is the voltage across both?`, svg: res(a, b), a: (a + b) * i, w: [a * i, b * i, (a + b) / i + .5], u: " V", y: `V = I(R₁ + R₂) = ${i} × ${a + b} = ${(a + b) * i} V.` } }],
["Q4", r => { const B = r.i(2, 9) / 10, I = r.i(2, 9), l = r.i(2, 8) / 10; return { q: `A ${l} m wire carries ${I} A at right angles to a ${B} T field. What force acts on it?`, a: B * I * l, w: [B * I / l, B * I, I * l / B], u: " N", y: `F = BIl = ${B} × ${I} × ${l} = ${n(B * I * l)} N.` } }],
["Q6", r => { const N = r.i(2, 9) * 50, f = r.i(2, 8), t = r.i(1, 5) / 10; return { q: `The flux through each turn of a ${N}-turn coil changes by ${f} mWb in ${t} s. What emf is induced?`, a: N * f / 1000 / t, w: [f / 1000 / t, N * f / 1000 * t, N * f / t], u: " V", y: `emf = NΔΦ/Δt = ${N} × ${f} × 10⁻³/${t} = ${n(N * f / 1000 / t)} V.` } }],
["Q7", r => { const s = r.i(1, 9) * 20, k = r.i(2, 9); return { q: `An ideal transformer has ${k * s} turns in the primary and ${s} in the secondary. The input is ${k * 12} V. What is the output?`, a: 12, w: [k * k * 12, k * 12, 12 / k], u: " V", y: `Vₛ = Vₚ × Nₛ/Nₚ = ${k * 12}/${k} = 12 V.` } }],
["Q9", r => { const f = r.p([10, 20, 25, 40, 50]); return { q: `What is the power of a convex lens with a focal length of ${f} cm?`, a: 100 / f, w: [1 / f, -100 / f, f / 10 + .3], u: " D", y: `P = 1/f in metres = 100/${f} = +${n(100 / f)} D.` } }],
["Q9", r => { const f = r.i(1, 4) * 10, k = r.i(3, 5), u = f * k; return { q: `An object is ${u} cm from a convex lens of focal length ${f} cm. How far from the lens is the image?`, a: u * f / (u - f), w: [u * f / (u + f), u - f, u + f], u: " cm", y: `1/v = 1/${f} − 1/${u}, so v = ${n(u * f / (u - f))} cm on the other side.` } }],
["Q10", r => { const l = r.i(4, 7) * 100, D = r.i(1, 3), d = r.i(1, 5) / 10; return { q: `In a double-slit experiment, λ = ${l} nm, the screen is ${D} m away and the slits are ${d} mm apart. What is the fringe width?`, a: l * D / d / 1000, w: [l * d / D / 1000, l * D / d / 2000, l * D / d / 100], u: " mm", y: `β = λD/d = ${n(l * D / d / 1000)} mm.` } }],
["Q11", r => { const w = r.i(2, 4), e = w + r.i(1, 5); return { q: `Photons of ${e} eV fall on a metal with a work function of ${w} eV. What is the greatest kinetic energy of the electrons?`, a: e - w, w: [e + w, e, w + .5], u: " eV", y: `K = hf − φ = ${e} − ${w} = ${e - w} eV.` } }],
["Q12", r => { const k = r.i(2, 4); return { q: `The energy of hydrogen's ground state is −13.6 eV. What is its energy when n = ${k}?`, a: -13.6 / k / k, w: [-13.6 / k, -13.6 * k * k, 13.6 / k / k], u: " eV", y: `Eₙ = −13.6/n² = −13.6/${k * k} = ${n(-13.6 / k / k)} eV.` } }],
["Q13", r => { const T = r.i(2, 9), k = r.i(2, 5); return { q: `A sample has a half-life of ${T} days. What fraction is left after ${T * k} days?`, a: `1/${2 ** k}`, w: [`1/${2 * k + 1}`, `1/${2 ** (k + 1)}`, `1/${2 ** (k - 1)}`], y: `${T * k} days is ${k} half-lives, so (½)${sup(k)} = 1/${2 ** k} is left.` } }],
["Q14", r => { const f = r.p([50, 60]); return { q: `A full-wave rectifier has a ${f} Hz input. What is the ripple frequency of its output?`, a: 2 * f, w: [f, f / 2, 4 * f], u: " Hz", y: `Both halves of each cycle appear in the output, giving 2 × ${f} = ${2 * f} Hz.` } }],
["C1", r => { const [f, M] = r.p([["water, H₂O", 18], ["carbon dioxide, CO₂", 44], ["methane, CH₄", 16], ["sodium hydroxide, NaOH", 40]]), k = r.i(2, 9) / 2; return { q: `How many moles are there in ${M * k} g of ${f}? The molar mass is ${M} g/mol.`, a: k, w: [M * k * M, 1 / k, k * 2], u: " mol", y: `n = mass/molar mass = ${M * k}/${M} = ${k} mol.` } }],
["C1", r => { const m = r.i(1, 6) / 2, v = r.i(1, 8) * 250; return { q: `How many moles of solute are in ${v} mL of a ${m} M solution?`, a: m * v / 1000, w: [m * v, m / v * 1000, m * v / 500], u: " mol", y: `n = M × V in litres = ${m} × ${v / 1000} = ${n(m * v / 1000)} mol.` } }],
["C1", r => { const k = r.i(1, 9) / 2; return { q: `What volume does ${k} mol of an ideal gas occupy at 0 °C and 1 atm?`, a: 22.4 * k, w: [22.4 / k, 11.2 * k, 24 * k + 1], u: " L", y: `One mole occupies 22.4 L at 0 °C and 1 atm, so V = ${n(22.4 * k)} L.` } }],
["C2", r => { const k = r.i(2, 5); return { q: `What is the largest number of electrons a shell with n = ${k} can hold?`, a: 2 * k * k, w: [k * k, 2 * k, 4 * k * k], u: "", y: `The limit is 2n² = 2 × ${k * k} = ${2 * k * k}.` } }],
["C5", r => { const H = -r.i(5, 30) * 10, S = r.i(1, 9) * 20; return { q: `ΔH = ${String(H).replace("-", "−")} kJ/mol and ΔS = +${S} J/K mol. What is ΔG at 300 K?`, a: H - .3 * S, w: [H + .3 * S, H - 300 * S, H], u: " kJ/mol", y: `ΔG = ΔH − TΔS = ${H} − 300 × ${S}/1000 = ${n(H - .3 * S)} kJ/mol.` } }],
["C6", r => { const k = r.i(1, 5); return { q: `What is the pH of 10${sup(-k)} M HCl at 25 °C?`, a: k, w: [14 - k, k + 1, 7], u: "", y: `HCl ionises fully, so [H⁺] = 10${sup(-k)} M and pH = ${k}.` } }],
["C6", r => { const k = r.i(1, 5); return { q: `What is the pH of 10${sup(-k)} M NaOH at 25 °C?`, a: 14 - k, w: [k, 7 + k + .5, 13 - k], u: "", y: `pOH = ${k}, and pH = 14 − ${k} = ${14 - k}.` } }],
["C7", r => { const [f, e, a] = r.p([["K₂Cr₂O₇", "Cr", "+6"], ["H₂SO₄", "S", "+6"], ["HNO₃", "N", "+5"], ["Na₂S₂O₃ (average)", "S", "+2"], ["NH₃", "N", "−3"], ["H₂O₂", "O", "−1"]]); return { q: `What is the oxidation number of ${e} in ${f}?`, a, w: ["+6", "+5", "+4", "+2", "−3", "−1", "+3"].filter(x => x != a), y: `The oxidation numbers in a neutral compound add up to zero, which gives ${a}.` } }],
["D1", r => { const m = r.i(1, 8) / 4; return { q: `By how much does the boiling point of water rise in a ${m} m solution of glucose? Kb = 0.52 K kg/mol.`, a: .52 * m, w: [1.04 * m, .52 / m + .01, 1.86 * m], u: " K", y: `ΔTb = Kb × m = 0.52 × ${m} = ${n(.52 * m)} K. Glucose doesn't split into ions.` } }],
["D2", r => { const a = r.i(3, 8) / 10, b = r.i(2, 8) / 10; return { q: `A cell has E°(cathode) = +${a.toFixed(2)} V and E°(anode) = −${b.toFixed(2)} V. What is E°(cell)?`, a: a + b, w: [Math.abs(a - b) || .05, a, -(a + b)], u: " V", y: `E°cell = cathode − anode = ${a.toFixed(2)} − (−${b.toFixed(2)}) = ${n(a + b)} V.` } }],
["D3", r => { const t = r.i(1, 9) * 10; return { q: `A first-order reaction has a half-life of ${t} s. What is its rate constant?`, a: .693 / t, w: [t / .693, 1 / t, .693 * t], u: " s⁻¹", y: `k = 0.693/t½ = 0.693/${t} = ${n(.693 / t)} s⁻¹.` } }],
["D3", r => { const k = r.i(2, 4), o = r.i(2, 3); return { q: `The concentration of a reactant is made ${k} times larger and the rate becomes ${k ** o} times larger. What is the order in that reactant?`, a: o, w: [1, o + 2, 0], u: "", y: `${k} to the power ${o} is ${k ** o}, so the order is ${o}.` } }]
];

function rng(seed) { let a = seed >>> 0; const f = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }; f.i = (a, b) => a + Math.floor(f() * (b - a + 1)); f.p = l => l[Math.floor(f() * l.length)]; f.mix = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1));[l[i], l[j]] = [l[j], l[i]] } return l }; return f }
const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0 };
const LIST = TEXT.trim().split("\n").map((l, i) => { const [c, q, a, x, y, z, w] = l.split("|"); const o = rng(hash(q)).mix([a, x, y, z]); return { id: "t" + i, c, q, o, a: o.indexOf(a), w } });
const BY = Object.fromEntries(LIST.map(q => [q.id, q]));
function make(i, seed) {
  const [c, f] = GEN[i], r = rng(hash(i + ":" + seed)), g = f(r), show = v => (typeof v == "number" ? n(v).replace("-", "−") : v) + (g.u || ""), right = show(g.a), o = [right];
  for (const v of g.w) if (o.length < 4 && !o.includes(show(v)) && !(typeof v == "number" && !isFinite(v))) o.push(show(v));
  for (let k = 2; o.length < 4 && k < 40; k++) { const s = show(typeof g.a == "number" ? (g.a || 1) * (k % 2 ? k : 1 / k + 1) : "1/" + (k * 3) + (g.u || "")); if (!o.includes(s)) o.push(s) }
  const m = r.mix(o); return { id: `g${i}:${seed}`, c, q: g.q, svg: g.svg, o: m, a: m.indexOf(right), w: g.y.replace(/(^|[\s(=])-(?=\d)/g, "$1−"), num: 1 };
}
let extra = [];
const get = id => id[0] == "g" ? make(...id.slice(1).split(":").map(Number)) : BY[id] || extra.find(q => q.id == id);
/** Picks questions for the given chapters. The same seed always gives the same paper. */
function paper(chs, count, seed) {
  const r = rng(seed), want = new Set(chs), text = r.mix(LIST.filter(q => want.has(q.c)).map(q => q.id)), gens = GEN.map((g, i) => [g[0], i]).filter(g => want.has(g[0])).map(g => g[1]);
  const nums = []; if (gens.length) for (let k = 0; nums.length < count; k++) nums.push(...r.mix(gens).map(i => `g${i}:${r.i(1, 9999)}`));
  const out = [], seen = new Set(), add = id => { const k = get(id); const key = k.q + (k.svg || ""); if (!seen.has(key)) { seen.add(key); out.push(id) } };
  const nt = gens.length ? Math.min(text.length, Math.max(count - gens.length * 2, Math.round(count * .4))) : Math.min(text.length, count);
  text.slice(0, nt).forEach(add); for (const id of nums) if (out.length < count) add(id); for (const id of text.slice(nt)) if (out.length < count) add(id);
  return r.mix(out).slice(0, count);
}
const full = (seed, p = 45, c = 45, b = 90) => [["Physics", p], ["Chemistry", c], ["Biology", b]].flatMap(([s, k], i) => paper(Object.values(CH).filter(c => c.s == s).map(c => c.id), k, seed + i));
root.BANK = { CH, LIST, GEN, get, paper, full, rng, hash, setExtra: x => extra = x };
})(typeof window == "undefined" ? globalThis : window);
