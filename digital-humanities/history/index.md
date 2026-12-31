---
title: A Short History of Digital Humanities
author: Fred Gibbs
layout: base
scrollstory: true
date: 2026-02-19
description: "How digital humanities became a field, why the promised revolution stalled, and what AI changes for scholars trying digital methods on their own sources."
header-title: "A Short History of Digital Humanities"
header-links:
  a-brief-history-of-the-field: "Humanities computing"
  a-wider-field: "Digital archives"
  the-next-big-thing: "The hype"
  where-the-field-stands-now: "What AI changes"
header-image: /assets/images/headers/EDSAC_(12).jpg
header-position: 27% 44%
header-caption: "EDSAC was one of the first computers to keep its programs in memory. The racks of vacuum tubes behind the two men are the computer."
---

Whatever happened to the digital humanities revolution? If you’ve ever searched a few million books for an obscure phrase, you’ve benefited from it. If you’ve ever left a workshop excited about mapping your research and never made a map, you probably have some idea why so much of the hype came to very little.
{: .lead .digital-humanities-lead}

There’s a considerable difference between using somebody else’s digital project and doing something similar with your own sources. That difference helps explain both how digital humanities (DH) developed as a field and why some of us who’ve heard all this before are curious about AI.

## When the field was called humanities computing
{: #a-brief-history-of-the-field}

{% include figure.html
  class="right"
  width="40%"
  alt="Roberto Busa in front of shelves filled with volumes of the Index Thomisticus."
  caption="Roberto Busa with the printed *Index Thomisticus*. Antonio G. Colombo, 2006. CC0."
  source-url="https://commons.wikimedia.org/wiki/File:Roberto_busa_e_index_thomisticus.jpg"
  image-path="/about/digital-humanities/images/busa-index-thomisticus.jpg"
%}

One of the more consequential words in the history of digital humanities has two letters.

In the 1940s, Roberto Busa was writing a dissertation on the idea of presence in the work of Thomas Aquinas. Looking up the Latin words for *present* and *presence* got him only so far. Much of what Aquinas had to say about the subject turned on the little preposition *in*. Busa copied out some 10,000 sentences on index cards by hand.[^busa]

What if other scholars could look up *any* word that interested them, however unlikely it was to turn up in a book’s index? In 1949 Busa enlisted IBM’s help. The *Index Thomisticus*, a concordance covering the works of Aquinas and related texts, took decades to complete.

{% include scrollybox/plate.html
  image-path="/about/digital-humanities/images/ibm-punch-card-warehouse.jpg"
  alt="Long rows of pallets stacked high with boxes of punched cards in a federal records warehouse."
  label="Alexandria, Virginia · 1959"
  caption="This federal records center gives some sense of the scale of computing with punched cards. At one stage of Busa’s project in Italy, each occurrence of a word got a card of its own."
  source-url="https://catalog.archives.gov/id/12169529"
  source-label="U.S. National Archives · Public domain"
%}

The usual shorthand for this story pairs a Jesuit priest with a computer company. It leaves out the women Busa trained to punch and verify cards. Decades later, Melissa Terras and Julianne Nyhan interviewed some of them. It takes a surprising amount of historical research to find out who did the work on a project designed to make things easy to find.[^operators]

## How do you share the work?
{: #marks-a-search-can-keep}

By 1966, scholars using computers to study language, literature, and history had a journal, *Computers and the Humanities*. They had plenty to talk about. If you spent years getting a collection of texts into a computer, what were the chances that someone working on a different computer could use it?[^hockey]

The **Text Encoding Initiative** began in 1987 to address that problem. Agreeing on a way to represent a text meant agreeing on what counted as part of the text. Say a writer crossed out a name and substituted another. Which name should a search find? The guidelines gave editors a way to record both names and what happened to each.[^tei]

<div class="meaning-note" markdown="1">
<span class="meaning-note__label">A small editorial decision</span>

Imagine looking for everyone a novelist considered making the murderer. You’d be particularly interested in the names she crossed out.
</div>

## What if readers could use the archive, too?
{: #a-wider-field}

In 1991, historian Edward Ayers proposed a book about two communities on opposite sides of the Civil War. How did two counties with so much in common end up at war with each other?

At the University of Virginia, the project became *The Valley of the Shadow*. In 1993 the team saw an early web browser and realized that readers could start exploring the sources while the researchers were still collecting them. You could follow a family from a census entry to a letter, or compare how newspapers on either side reported the same event.[^valley]

One seemingly straightforward question gives some idea of what it took to do that kind of comparative history. How far did people in each county live from a town?

<div class="scrollstory-pair">
{% include scrollybox/plate.html
  image-path="/digital-humanities/history/images/franklin-county-1858.jpg"
  alt="D. H. Davison’s survey of Franklin County, Pennsylvania, with town plans and building illustrations around the county map."
  label="Franklin County, Pennsylvania · 1858"
  caption="D. H. Davison’s survey marks farmhouses with the names of their occupants. With a little patience you could work out how far one family lived from the nearest town."
  source-url="https://www.loc.gov/item/2012592178/"
  source-label="Library of Congress, Geography and Map Division"
%}

{% include scrollybox/plate.html
  image-path="/digital-humanities/history/images/augusta-county-1870.jpg"
  alt="Jedediah Hotchkiss’s map of Augusta County, Virginia, with shaded mountains, roads, and an inset plan of Staunton."
  label="Augusta County, Virginia · 1870"
  caption="Now try it for every household in both counties. For Augusta, the team used Jedediah Hotchkiss’s map, published after the war and based on surveys made during it."
  source-url="https://www.loc.gov/item/80693004/"
  source-label="Library of Congress, Geography and Map Division"
%}
</div>

The team matched locations on the maps to geographic coordinates and built a database of households. Their [comparison of the two counties](https://valley.newamericanhistory.org/counties/maps/comparison/towns) suggests that everyone in both counties lived within six miles of a town or village. How isolated was a farm six miles from town? That might depend quite a bit on which side of a mountain you lived on.

For other communities, the interesting question about a digital archive was who got to decide what people could see. In 2007, Warumungu community members in Australia worked with Kim Christen and Craig Dietrich to build the **Mukurtu** archive. They incorporated community protocols about who could view particular images. A decision about how to share a photograph became part of the design of the software.[^mukurtu]

## The next big thing
{: #the-next-big-thing}

How did *humanities computing* become *digital humanities*? Part of the answer has to do with what to call a book. When the editors of a new reference work were negotiating with their publisher in 2001, one suggestion was *A Companion to Humanities Computing*. The publisher liked *Digitized Humanities*. John Unsworth, one of the editors, thought *Digital Humanities* would leave more room for everything scholars were doing beyond digitizing sources.[^field]

*A Companion to Digital Humanities* appeared in 2004. By the following year, scholarly societies had formed the Alliance of Digital Humanities Organizations. The National Endowment for the Humanities established its Office of Digital Humanities in 2008. Reporting from the 2009 Modern Language Association convention, William Pannapacker called DH the first “next big thing” in a long time.[^mla]

You can see why. A graduate student could consult an archive hundreds of miles away. A class could publish an exhibit that people outside the university might actually see. It seemed a reasonable bet that analyzing thousands of novels or mapping the social life of a city would soon be an ordinary part of humanities research.

That last part largely failed to materialize. In Ithaka S+R’s 2012 US faculty survey, about four out of five humanities respondents said none of the six digital methods listed were very important to their research. The list included text mining, mapping, and writing code. Searching an online archive didn’t figure in the question.[^ithaka]

There’s a peculiar problem here for anyone trying to write a history of digital methods. Once a method becomes sufficiently useful that practically everybody uses it, we have a tendency to quit counting it as a digital method.

> I think it will be useful, but I’m not sure how yet.
>
> <cite>Historian evaluating digital research tools, reported in 2012</cite>
{: .pull-quote}

Trevor Owens and I heard versions of this from historians when we asked them to try out a handful of digital tools. Some of the documentation baffled them. They were quite taken with a simple word cloud generator, though. They could put in their own text and see right away whether it suggested anything worth pursuing.[^tools]

It’s easy to make fun of word clouds. But consider what we were asking of someone curious about a map. First learn some software, get your sources into a format it understands, and track down coordinates for places that may no longer exist. Then, finally, see whether geography has anything to do with your argument. It would have been nice to know that last bit before investing half a semester in the project.

In a 2015 survey of historians, nearly 60 percent cited the time it took to learn new software and technologies as the main obstacle. Some also wondered how much credit they’d get for the work.[^townsend] And who would keep the map working once the grant ran out? *The Valley of the Shadow* had graduate research assistants, technical staff, and a university library that later rebuilt its search system.[^upkeep]

<div class="meaning-note" markdown="1">
<span class="meaning-note__label">Who got to use the maps?</span>

It would be curious to judge the success of [*Mapping Inequality*](https://dsl.richmond.edu/panorama/redlining/) by how many people learned mapping software. Since 2016 the project has let people look up their own neighborhoods on the maps federal officials used to grade mortgage risk in the 1930s. By 2023 the University of Richmond [reported some 2.5 million users](https://news.richmond.edu/releases/article/-/23887/university-of-richmond-mapping-inequality-project-releases-new-redlining-maps-and-other-features.html). A journalist writing about redlining could show readers exactly where the lines ran.
</div>

## Suppose the software is easy to use

Google’s [Ngram Viewer](https://books.google.com/ngrams/) let anyone with a browser chart the frequency of a word across millions of books. In 2010, researchers proposed using these counts to study changes in culture. Here’s a particularly odd change.[^ngrams]

{% include figure.html
  class="center"
  width="72%"
  alt="Four charts of word frequencies from 1800 to 2000. Capitalized Figure overtakes lowercase figure in both general English collections and the first fiction collection, then nearly disappears from the revised fiction collection."
  caption="Compare the two graphs on the right. In the first collection of English fiction, *Figure* (dashed line) overtakes *figure* in the 1970s. In the revised collection it barely budges. Eitan Adam Pechenick, Christopher M. Danforth, and Peter Sheridan Dodds, 2015, fig. 2. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)."
  source-url="https://doi.org/10.1371/journal.pone.0137041.g002"
  image-path="/digital-humanities/history/images/google-books-figure.png"
%}

Did novelists suddenly develop a fondness for referring readers to Figure 1? In 2015, Eitan Pechenick and his colleagues showed how much scientific writing appeared to have made its way into the first collection of English fiction. Google’s second version filtered it out more effectively.[^figure]

The counts could be perfectly accurate. The problem was knowing what they were counts *of*.

## What AI changes
{: #where-the-field-stands-now}

The part of the latest revolution that interests me most is the prospect of finding out much sooner whether a method is worth the trouble.

Take that map you never made. With a short list of places and their coordinates, you can ask an AI tool to write the code for a map you can open in a browser. We did this with [four New Mexico cities](/ai-workbench/assets/mapping-with-ai/maps/step-5-city-map.html). You can change your mind about what you’d like to see on the map several times in the course of a conversation.

That flexibility makes it easier to try a bad idea, too. Match the 1900 and 1910 census figures by county name and you’ll end up comparing [two different pieces of New Mexico](/ai-workbench/tutorials/mapping-with-ai/extended-exercises.html#notice-when-the-counties-changed) called Guadalupe County. How much of the apparent population change came from people moving, and how much from moving the county line?

## What can we learn from a search?

Say you want to find every mention of a village in a 300-page handwritten register from the Archive of the Crown of Aragon. How much of the register would you be willing to transcribe just to find out whether the village turns up at all?

In [one of our AI Workbench projects](/ai-workbench/research/atr-paleography.html), an early attempt at recognizing the handwriting involved training a model with 60 transcribed documents. In 2026 it was possible to try the same task by giving Gemini a single page. The results were promising enough to try a whole register.

{% include scrollybox/plate.html
  document=true
  image-path="/ai-workbench/research/images/apr-11-aca-cr-r2053-f4r-violant-img10.jpg"
  alt="Folio 4 recto of register 2053, a densely written page of medieval Catalan with abbreviations throughout."
  label="Archive of the Crown of Aragon · R2053, f. 4r"
  caption="The draft reads “Nouelam[en]t hauem entes.” The brackets tell us which letters the model supplied. What happens to a search when the model expands an abbreviated place name incorrectly?"
  source-url="/ai-workbench/research/atr-paleography.html#compare-the-folio-and-the-draft"
  source-label="Compare the folio and the draft in AI Workbench"
%}

Setting up the process to send each page to two models and combine their transcriptions took about two hours. A run took about 12 hours and cost about $75. The resulting text was useful for finding passages to read closely. Even after several revisions, the models still had trouble with dates.

<div class="meaning-note" id="what-should-travel-with-the-source" markdown="1">
<span class="meaning-note__label">What would count as evidence?</span>

If I find a place name, I can turn to the folio and check it. If I find it ten times as often in one register as in another, I’d want to know how well the models read each scribe’s hand. A perfectly convincing pattern might tell me more about the handwriting than about the place.
</div>

One of the peculiarities of looking for patterns this way is that the errors can have patterns of their own. To find out how much you’re missing, you have to read some of the pages the search gave you no reason to look at.

And then there’s Busa. A searchable text would have saved him a lot of copying. What led him to look for *in* in the first place was his reading of Aquinas.

<div class="studio-bridge" markdown="1">

## Is there a project you put aside?

Maybe you left that mapping workshop with a good question. We’d be happy to sit down with you and a few of your sources and see what a first map tells us. Finding out it’s the wrong way to approach the question would be a pretty useful afternoon, too.

[Email Amaranth](mailto:amaranth@unm.edu?subject=Trying%20a%20digital%20humanities%20method) · [Explore five DH methods](/digital-humanities/#selected-work) · [DH + AI](/ai/humanities-research)
</div>

{% include layout/expandable.html title="More examples and further reading" %}

- [Why Digital Humanities?](/digital-humanities/) looks at how digital methods can bring more people into a research project.
- [From a Census Scan to an Interactive Dashboard](/ai-workbench/research/census-dashboard.html#dashboard) shows why three blank cells in a New Mexico census table matter for a chart. Compare it with the [original report, p. 158](https://usa.ipums.org/usa/resources/voliii/pubdocs/1910/Vol3/36894832v3ch2.pdf).
- [The history of *The Valley of the Shadow*](https://valley.newamericanhistory.org/about/history-project) follows the project through the years of work it took to keep the archive usable.

{% include layout/expandable-end.html %}

[^busa]: Roberto Busa, [“The Annals of Humanities Computing: The Index Thomisticus”](https://www.alice.id.tue.nl/references/busa-1980.pdf), *Computers and the Humanities* 14 (1980), pp. 83–90.
[^operators]: Melissa Terras and Julianne Nyhan, [“Father Busa’s Female Punch Card Operatives”](https://dhdebates.gc.cuny.edu/read/untitled/section/1e57217b-f262-4f25-806b-4fcf1548beb5), *Debates in the Digital Humanities* (2016).
[^hockey]: Susan Hockey, [“The History of Humanities Computing”](https://companions.digitalhumanities.org/DH/?chapter=content%2F9781405103213_chapter_1.html), in *A Companion to Digital Humanities*, ed. Susan Schreibman, Ray Siemens, and John Unsworth (2004).
[^tei]: Text Encoding Initiative, [“History”](https://tei-c.org/about/history/) and [“Representation of Primary Sources”](https://tei-c.org/Vault/P5/current/doc/tei-p5-doc/en/html/PH.html).
[^valley]: *The Valley of the Shadow*, [“History of the Project”](https://valley.newamericanhistory.org/about/history-project) and [“Towns”](https://valley.newamericanhistory.org/counties/maps/comparison/towns).
[^mukurtu]: [Mukurtu’s history of the archive](https://mukurtu.org/about/) and the [Mukurtu user manual on cultural protocols](https://docs.mukurtu.org/communities-cultural-protocols-categories/).
[^field]: Matthew G. Kirschenbaum, [“What Is Digital Humanities and What’s It Doing in English Departments?”](https://hdbr.hypotheses.org/files/2011/09/kirschenbaum_whatisdigitalhumanities.pdf), *ADE Bulletin* 150 (2010), pp. 2–3, including John Unsworth’s recollection of the discussion.
[^mla]: Kirschenbaum, [pp. 3–4](https://hdbr.hypotheses.org/files/2011/09/kirschenbaum_whatisdigitalhumanities.pdf#page=3), quoting William Pannapacker’s coverage of the 2009 convention. See also the NEH’s [account of the office’s founding](https://www.neh.gov/divisions/odh/grant-news/odh-ten-our-tenth-anniversary-project-directors-meeting).
[^ithaka]: Ithaka S+R, [*US Faculty Survey 2012*](https://sr.ithaka.org/wp-content/uploads/2015/08/Ithaka_SR_US_Faculty_Survey_2012_FINAL.pdf#page=43), fig. 22 and discussion, pp. 41–43.
[^tools]: Fred Gibbs and Trevor Owens, [“Building Better Digital Humanities Tools”](https://dhq-static.digitalhumanities.org/pdf/000136.pdf), *Digital Humanities Quarterly* 6, no. 2 (2012). The quotation comes from a participant in the panel discussion, paragraph 18.
[^townsend]: Robert B. Townsend, [“Historians and the Technologies of Research”](https://www.historians.org/perspectives-article/historians-and-the-technologies-of-research-october-2017/), *Perspectives on History* (2017).
[^upkeep]: See the account of the University of Virginia Library’s work in [“History of the Project”](https://valley.newamericanhistory.org/about/history-project).
[^ngrams]: Jean-Baptiste Michel et al., [“Quantitative Analysis of Culture Using Millions of Digitized Books”](https://pmc.ncbi.nlm.nih.gov/articles/PMC3279742/), *Science*, published online in 2010.
[^figure]: Eitan Adam Pechenick, Christopher M. Danforth, and Peter Sheridan Dodds, [“Characterizing the Google Books Corpus”](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0137041), *PLOS ONE* 10, no. 10 (2015), fig. 2.
