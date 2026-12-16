
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import ProjectDetail from "./pages/ProjectDetail";
import Tutoring from "./pages/Tutoring";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

export const projectsRaw = [
  {
    "id": 1,
    "title": "BMW AG",
    
    "description": "During my internship at BMW's in-car voice assistant team, I supported the integration of large language models into automotive UX. My work helped define the assistant's interaction style by contributing to the development of a fine-tuning dataset and prompt design. A feedback platform I co-developed enabled compliant, large-scale collection of user preferences around verbosity. Insights from user studies shaped key design decisions and contributed directly to team-wide strategy updates. I also helped improve onboarding UX in the demo app, making the assistant easier to showcase to internal and external stakeholders.",
    "description_html": 'During my internship at BMW\'s in-car voice assistant team, I supported the integration of large language models into automotive UX. My work helped define the assistant\'s interaction style by contributing to the development of a fine-tuning dataset and prompt design. A feedback platform I co-developed enabled compliant, large-scale collection of user preferences around verbosity. Insights from user studies shaped key design decisions and contributed directly to team-wide strategy updates. I also helped improve onboarding UX in the demo app, making the assistant easier to showcase to internal and external stakeholders.<br/><br/> <iframe style="border: 1px solid rgba(0, 0, 0, 0.1);" width="100%" height="450" src="https://embed.figma.com/deck/444PWwPIrL52rwRWtWgrnO/LLM-Human-Feedback-Strategy---case-study?node-id=1-352&viewport=-100%2C-80%2C0.48&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&embed-host=share" allowfullscreen></iframe> <br/><br/> <iframe style="border: 1px solid rgba(0, 0, 0, 0.1);" width="100%" height="450" src="https://embed.figma.com/proto/iJS5uppZ4LN6aYKB1cheev/Chat-BMW-island?page-id=10%3A16&node-id=13-1621&starting-point-node-id=13%3A1621&scaling=scale-down-width&content-scaling=fixed&show-proto-sidebar=0&embed-host=share" allowfullscreen></iframe>',
    "type": ["UXD", "multimodal"],
    "year": "2025",
    "links": [
      {
        "title": "HUD ISLAND",
        "btnText": "VIEW DESIGN",
        "url": "https://www.figma.com/proto/iJS5uppZ4LN6aYKB1cheev/Chat-BMW-island?page-id=10%3A16&node-id=13-1621&starting-point-node-id=13%3A1621&scaling=scale-down-width&content-scaling=fixed&show-proto-sidebar=1&t=ABtnzJ6NtxqnHdXt-1",
        "img": "https://www.dropbox.com/scl/fi/3brilbdwe0oipe1z8bkio/bmw1.png?rlkey=e6549e6fc0zo2n49wjr83dkui&st=jmyai39z&raw=1"
      },
      {
        "title": "HUMAN FEEDBACK & ANSWER LENGTH",
        "btnText": "VIEW CASE STUDY",
        "url": "https://www.figma.com/deck/444PWwPIrL52rwRWtWgrnO/LLM-Human-Feedback-Strategy-case-study?node-id=1-352&t=Ocl6GKWq94nbrJde-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1",
        "img": "https://www.dropbox.com/scl/fi/hdy9a9elfmeves7sz0s1c/bmw2.png?rlkey=jewl441r7glxv6nmrph2qcfm0&st=68aev8dl&raw=1"
      }
    ],
    "images": [
      "https://nbujwalvdcjefepwnyky.supabase.co/storage/v1/object/public/assets/images/bmw1.webp",
      "https://nbujwalvdcjefepwnyky.supabase.co/storage/v1/object/public/assets/images/bmw2.webp"
    ]
  },
  {
    "id": 10,
    "title": "Visio Voice",
    "description": "This thesis project investigates the challenges faced by blind and low-vision (BLV) individuals in using digital technologies, particularly focusing on the usability and accessibility of voice assistant technologies. The study aims to identify key problems experienced by BLV users, analyze the limitations and recent developments in voice assistant technology, and co-create a solution aimed at enhancing the usability of voice assistants for non-visual users. To achieve these objectives, a mixed-methods approach was employed, including a literature review, usability inspections, digital anthropology, as well as co-design sessions with Visio experts and prototype testing with BLV users to validate potential solutions.",
    "description_html": "This thesis project investigates the challenges faced by blind and low-vision (BLV) individuals in using digital technologies, particularly focusing on the usability and accessibility of voice assistant technologies. The study aims to identify key problems experienced by BLV users, analyze the limitations and recent developments in voice assistant technology, and co-create a solution aimed at enhancing the usability of voice assistants for non-visual users. To achieve these objectives, a mixed-methods approach was employed, including a literature review, usability inspections, digital anthropology, as well as co-design sessions with Visio experts and prototype testing with BLV users to validate potential solutions.<br/> <br/> <h1>View summarized project report here:</h1> <br/> <iframe src='https://nbujwalvdcjefepwnyky.supabase.co/storage/v1/object/public/assets/docs/FinalProjectReportKK_compressed.pdf' width='100%' height='500'></iframe>  <br/><br/>Project Showcase (Audio):  <br/><br/><audio controls width='100%' src='https://nbujwalvdcjefepwnyky.supabase.co/storage/v1/object/public/assets/audio/ProjectShowcase.mp3'></audio>",
    "type": ["UXD", "multimodal"],
    "year": "2024",
    "images": [
      "https://nbujwalvdcjefepwnyky.supabase.co/storage/v1/object/public/assets/images/visio1.jpg",
    ]
  },
  {
    "id": 17,
    "title": "ROJDA",
    "description": "ROJDA – In Light of Memory is an exhibition by the human rights organization HÁWAR.help. It is part of the Yazidi Community Archive, supported by the German Federal Foreign Office, and presents Yazidi life before, during and after the 2014 genocide through photography and survivors' voices. Paul Bieri was the exhibition's main designer and shaped its overall design. My contribution was the web component for the exhibition's video showcase. I built it to present the video material within the exhibition's wider design.",
    "description_html": "ROJDA – In Light of Memory is an exhibition by the human rights organization HÁWAR.help. It is part of the Yazidi Community Archive, supported by the German Federal Foreign Office, and presents Yazidi life before, during and after the 2014 genocide through photography and survivors' voices. Paul Bieri was the exhibition's main designer and shaped its overall design. My contribution was the web component for the exhibition's video showcase. I built it to present the video material within the exhibition's wider design.<br/><br/>Read more on hawar.help: <a href='https://www.hawar.help/en/rojda-exhibition/' target='_blank' rel='noopener noreferrer'>https://www.hawar.help/en/rojda-exhibition/</a>",
    "type": ["web", "culture"],
    "year": "2025",
    "links": [
      {
        "title": "ROJDA EXHIBITION",
        "btnText": "READ MORE ON HAWAR.HELP",
        "url": "https://www.hawar.help/en/rojda-exhibition/",
        "img": "https://nbujwalvdcjefepwnyky.supabase.co/storage/v1/object/public/assets/images/64.png"
      }
    ],
    "images": [
      "https://nbujwalvdcjefepwnyky.supabase.co/storage/v1/object/public/assets/images/64.png"
    ]
  },
  {
    "id": 16,
    "title": "Day Player Pro",
    "description": "Day Player Pro · Realtime Acting Coach is a full-stack prototype that reimagines the traditional acting partner as an AI-powered, voice-driven rehearsal companion. Built with React, TypeScript, Supabase Edge Functions, and OpenAI’s gpt-4o-realtime model, the app allows actors to upload a scene, refine a coaching prompt, and receive spoken feedback in real time through a secure WebRTC session. By minting ephemeral tokens server-side, the architecture keeps API keys off the client while enabling low-latency audio streaming and live transcript logs. An optional Agentic Mode integrates ElevenLabs for a dynamic “scene partner” experience, complete with contextual script awareness and conversational turn-taking. The result is a lightweight but production-minded foundation for a modern rehearsal tool—private, responsive, and designed around the emotional rhythm of performance.",
    "description_html": "Day Player Pro · Realtime Acting Coach is a full-stack prototype that reimagines the traditional acting partner as an AI-powered, voice-driven rehearsal companion. Built with React, TypeScript, Supabase Edge Functions, and OpenAI’s gpt-4o-realtime model, the app allows actors to upload a scene, refine a coaching prompt, and receive spoken feedback in real time through a secure WebRTC session. By minting ephemeral tokens server-side, the architecture keeps API keys off the client while enabling low-latency audio streaming and live transcript logs. An optional Agentic Mode integrates ElevenLabs for a dynamic “scene partner” experience, complete with contextual script awareness and conversational turn-taking. The result is a lightweight but production-minded foundation for a modern rehearsal tool—private, responsive, and designed around the emotional rhythm of performance.",
    "type": ["multimodal", "play"],
    "year": "2026",
    "images": [
      "https://nbujwalvdcjefepwnyky.supabase.co/storage/v1/object/public/assets/images/dpp-mockup.png"
    ]
  },
  {
    "id": 12,
    "title": "eureka",
    "description": "This project explores innovative approaches to international train travel by addressing current preconceptions and leveraging modern lifestyle shifts. Central to the project is a travel planning tool designed to enhance the quality of door-to-door travel. This tool provides users with a quality-oriented view of their journey, highlighting not just logistics but also cognitive aspects of their travel time. By visualizing occupied, idle, and free time, and incorporating information on amenities and multimodal connections, the tool encourages process-oriented choices, nudging users toward sustainable ground transit options.",
    "description_html": "This project explores innovative approaches to international train travel by addressing current preconceptions and leveraging modern lifestyle shifts. Central to the project is a travel planning tool designed to enhance the quality of door-to-door travel. This tool provides users with a quality-oriented view of their journey, highlighting not just logistics but also cognitive aspects of their travel time. By visualizing occupied, idle, and free time, and incorporating information on amenities and multimodal connections, the tool encourages process-oriented choices, nudging users toward sustainable ground transit options. <br/> <br/> <h1>View case study here:</h1> <br/> <iframe src='https://nbujwalvdcjefepwnyky.supabase.co/storage/v1/object/public/assets/docs/vip_slides3.pdf' width='100%' height='500'></iframe> ",
    "type": ["UXD", "play"],
    "year": "2024",
    "images": [
      "https://nbujwalvdcjefepwnyky.supabase.co/storage/v1/object/public/assets/images/eureka1.jpg",
      "https://nbujwalvdcjefepwnyky.supabase.co/storage/v1/object/public/assets/images/eureka2.jpg"
    ]
  },
  {
    "id": 2,
    "title": "bits & pieces",
    "description": "This product was developed to help visitors of Kunstmuseum Den Haag find meaning in abstract art. It consists of cue cards, packaged in a stylish paper box with a black ribbon handle, designed to guide users through the phases 'See,' 'Think,' and 'Feel' to deepen their understanding of artwork. The cards are made from durable materials and feature a minimalistic, abstract aesthetic.",
    "description_html": `This product was developed to help visitors of Kunstmuseum Den Haag find meaning in abstract art. It consists of cue cards, packaged in a stylish paper box with a black ribbon handle, designed to guide users through the phases 'See,' 'Think,' and 'Feel' to deepen their understanding of artwork. The cards are made from durable materials and feature a minimalistic, abstract aesthetic.<br/><br/><iframe width="100%" height="400" src="https://www.youtube.com/embed/0QB1Xziv31E" title="bits & pieces" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
    "type": ["culture", "play"],
    "year": "2022",
    "images": [
      "https://nbujwalvdcjefepwnyky.supabase.co/storage/v1/object/public/assets/images/bits1.jpg",
      "https://nbujwalvdcjefepwnyky.supabase.co/storage/v1/object/public/assets/images/bits2.jpg"
    ]
  },
  {
    "id": 15,
    "title": "Settled.",
    "description": "Settled is a mobile app designed to make group travel effortless by combining trip planning, activity discovery, group voting, and expense sharing in one place. Users can explore activities with their travel crew, vote on upcoming adventures in real-time, and split costs seamlessly using manual or receipt-scanning features. With its clean, intuitive interface, Settled keeps group trips organized, fair, and fun - from planning and decision-making to settling up at the end.",
    "description_html": "Settled is a mobile app designed to make group travel effortless by combining trip planning, activity discovery, group voting, and expense sharing in one place. Users can explore activities with their travel crew, vote on upcoming adventures in real-time, and split costs seamlessly using manual or receipt-scanning features. With its clean, intuitive interface, Settled keeps group trips organized, fair, and fun - from planning and decision-making to settling up at the end.",
    "type": ["UXD", "web"],
    "year": "2025",
    "images": [
      "https://nbujwalvdcjefepwnyky.supabase.co/storage/v1/object/public/assets/images/settled_notitle.jpg",
      "https://nbujwalvdcjefepwnyky.supabase.co/storage/v1/object/public/assets/images/settled_case.jpg"
    ]
  },
  {
    "id": 3,
    "title": "Picnic Re-design",
    "description": "This group project for Picnic, an online grocery shopping service, aimed to enhance app features for greater user control and flexibility. Catering to identified personas 'Manager' and 'Chef,' the redesign improved product search, cart categorization, and dietary preference personalization. User tests showed significant success with a 7/10 target achievement.",
    "type": ["UXD", "web"],
    "year": "2023",
    "images": [
      "https://nbujwalvdcjefepwnyky.supabase.co/storage/v1/object/public/assets/images/picnic1.jpg",
      "https://nbujwalvdcjefepwnyky.supabase.co/storage/v1/object/public/assets/images/picnic2.jpg"
    ]
  },
  {
    "id": 4,
    "title": "artmo",
    "description": "ARTMO is a social platform for art promotion, curation, and sales, currently with 150,000+ users. Its commission-free approach challenges traditional art sales models while providing marketing tools for established institutions and empowering independent artists and buyers worldwide. As a co-founder and product lead, I managed user research, UI prototypes, front-end development, and project management.",
    "type": ["web", "culture"],
    "year": "2024",
    "images": [
      "https://www.dropbox.com/scl/fi/qetdz6l06c4h0m1x8uwzf/artmo1.png?rlkey=q2nufrnlt2m8prrwihtdmnb2v&st=kn44i7z4&raw=1",
      "https://www.dropbox.com/scl/fi/e9f8q6u5tdex1ltrf3poq/artmo2.png?rlkey=lfpf7agdmpd1h0ark1v0lzutu&st=wt6rcfto&raw=1"
    ]
  },
  {
    "id": 5,
    "title": "LiveRoom",
    "description": "LiveRoom Media addresses the lack of online monetization and networking opportunities in the music industry post-COVID-19. It offers a platform for musicians to monetize performances, network, and upskill. As technical lead, I supported these initiatives through targeted solutions.",
    "type": ["web", "culture"],
    "year": "2020",
    "images": [
      "https://www.dropbox.com/scl/fi/9q69n4fpythjjrdmp14jt/lr.jpeg?rlkey=33kflaslfgzt4l02p18tl6rws&st=7nuardzz&raw=1",
      "https://www.dropbox.com/scl/fi/exxw3icze6y4iget69o9x/lr2.png?rlkey=ipkj3l15icfcrsuo2x19b7rx2&st=qds9zw5x&raw=1"
    ]
  },
  {
    "id": 6,
    "title": "iLiveInPublic",
    "description": "This project explores the concept of the 'digital panopticon' through an 8-hour performance experiment where every interaction with the web was recorded and transformed into algorithm-feeding data. It was later presented at a conference at the China Academy of Art in December 2021.",
    "description_html": `This project explores the concept of the 'digital panopticon' through an 8-hour performance experiment where every interaction with the web was recorded and transformed into algorithm-feeding data. It was later presented at a conference at the China Academy of Art in December 2021.<br/><br/><iframe width="100%" height="400" src="https://www.youtube.com/embed/Vs_y6PghD4s" title="iLiveInPublic" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe><br/><br/>In my work, I attempted to integrate the technique of disruption of the everyday reality to challenge the prosaic experience of my generational cohort. I sat within a glass enclosure in a public space on campus, only with my laptop, and proceeded to live a full 24 hours entirely visibly visible. A camera, located outside of the cubicle, was live-streaming the performance on Twitch. The laptop was used by me to complete various digital tasks, watch Netflix, browse Facebook, Google, Twitter, etc. all in the sight of the viewers online and in-person. A receipt of every website visit, every click and every field input on the browser was printed with a digital printer connected to a Chrome browser extension. The data was printed in a human-readable form, making it possible to directly interpret interactions and gain sensitive information from them. Moreover, the printer was located outside of my enclosure, making the information available for the public to read. The timed, gradual accumulation of data exhaust was accomplished beyond my own agency, which signified the objective but not directly wilful character of interaction tracking on the web. The availability of this data to the larger public caused a potential for interaction with the audience. Many viewers hesitantly started to approach the printer, grab the receipts and start reading. Is the sensitivity of handling personal data not precisely the problem that any person in charge of analytics and profiling should ponder on?<br/><br/>The other part of my digital data exposure involved processing the obscure data into "marketable" data. The textual exhaust was at all times linked to an IBM Watson personality prediction algorithm (same as the one used by Data Selfie). The API returned psychometric data related to the text across 56 parameters, including agreeableness, happiness, and the likelihood of questioning authority, among others. The results were displayed online through a Node.js instance, which was presented on a screen attached to the printer outside the booth.<br/><br/>The performance took 8 hours. The objective behind it was to signify the daily labor of producing data for technological companies. Brief 5-minute intermissions have been publicly announced as well, as in many ways, even a pause in activity, and its specific length, can be an important signifier of a user's personal profile. With these three components: timed exposure to the digital realm, consequential accumulation of data exhaust, and public release of personal information, the idea was to capture and challenge the new paradigm of public living among my generational cohort.`,
    "type": ["culture", "play"],
    "year": "2019",
    "images": [
      "https://nbujwalvdcjefepwnyky.supabase.co/storage/v1/object/public/assets/images/ilive.jpg",
      "https://nbujwalvdcjefepwnyky.supabase.co/storage/v1/object/public/assets/images/ilive2.jpg"
    ]
  },
  {
    "id": 13,
    "title": "Art-Science-Node",
    "description": "During my internship at ASN—a Berlin-based hub for interdisciplinary collaboration between art, science, and technology—I worked on two key projects that bridged digital design with scientific communication. I contributed to the redesign of Rhizosphere, an augmented reality app showcasing mixed-reality artworks, by conducting a usability inspection and prototyping improvements to make the interface more intuitive and accessible. In parallel, I co-produced a 3-minute animation introducing a new research cycle on soil degradation and sustainable fertilization (SPIN-FERT), which involved learning Blender from scratch and translating complex scientific content into a clear visual narrative. The experience deepened my skills in AR UX design, scientific storytelling, and cross-cultural teamwork.",
    "type": ["UXD", "culture", "multimodal"],
    "year": "2023",
    "images": [
      "https://nbujwalvdcjefepwnyky.supabase.co/storage/v1/object/public/assets/images/asn1_1.jpg",
      "https://nbujwalvdcjefepwnyky.supabase.co/storage/v1/object/public/assets/images/asn2_2.jpg"
    ]
  },
  {
    "id": 7,
    "title": "BossySuits",
    "description": "This project focused on creating a subscription-based professional apparel brand for millennials. As part of a team, I developed a JavaScript-based e-commerce extension to automate unique package generation based on customer data. The entire order-to-package generation process was reduced to two clicks.",
    "type": ["web"],
    "year": "2018",
    "images": [
      "https://www.dropbox.com/scl/fi/84exkzd1yy76qbw5ndqhb/bos.png?rlkey=k29ssau3llt4jrmt7ubgkzjw9&st=3x562xfa&raw=1",
      "https://www.dropbox.com/scl/fi/e9f8q6u5tdex1ltrf3poq/bos1.png?rlkey=lfpf7agdmpd1h0ark1v0lzutu&raw=1"
    ]
  },
  {
    "id": 8,
    "title": "inklined",
    "description": "A generative art project paying tribute to Franz Kline's abstract expressionism. Using p5.js, I created functions that leveraged randomization and Perlin noise to produce calligraphic, abstract visuals. One of the pieces, inklined #1, was sold as an NFT on mintable.app.",
    "type": ["play", "culture"],
    "year": "2018",
    "images": [
      "https://www.dropbox.com/scl/fi/vtt48guyan2xypbw5k9vt/ink1.png?rlkey=0ozeo4f0fh1qzry2cy8lqlhyz&st=67wzozof&raw=1",
      "https://www.dropbox.com/scl/fi/ycp1lhdbqy9dkouc228te/ink2.png?rlkey=tnck4k1qqgxsnd0wneipszekr&st=frs9fqa7&raw=1"
    ]
  },
  {
    "id": 9,
    "title": "Center for AI and Culture",
    "description": "A freelance project involving the creation of a prototype website for The Center for AI and Culture at NYU Shanghai. This platform serves as a hub for designers, engineers, and theorists to explore AI developments. Additionally, it acts as a content management system for faculty essays. The project was co-founded by Prof. Benjamin Bratton.",
    "type": ["web", "culture"],
    "year": "2021",
    "images": [
      "https://www.dropbox.com/scl/fi/sltjnc89mc6qqcbx5eu56/aic.png?rlkey=z604xmbofuini5qhpqqhmg9hn&st=0bbiei73&raw=1",
      "https://www.dropbox.com/scl/fi/azvg44j5fijpj8mwauib7/aic2.png?rlkey=7vhzqc4i7rhyjbrxsvsty8b9l&st=vsm7ruff&raw=1"
    ]
  },
    {
    "id": 14,
    "title": "soundgate",
    "description": "An electronic musical performance project delivered for the class New Interfaces in Musical Expression at NYU Shanghai. The interface consisted of a line-up of 6 capacitive sensors built with soft ciruit tape on top of a curtain. Sounds were triggered via Arduino and Processing. ",
    "description_html": 'An electronic musical performance project delivered for the class New Interfaces in Musical Expression at NYU Shanghai. The interface consisted of a line-up of 6 capacitive sensors built with soft ciruit tape on top of a curtain. Sounds were triggered via Arduino and Processing. <iframe width="560" height="315" src="https://www.youtube.com/embed/gjUY0nfgeec?si=klLIGncoGiZmPl0J" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe> ',
    "type": ["multimodal", "play", "culture"],
    "year": "2018",
    "images": [
      "https://nbujwalvdcjefepwnyky.supabase.co/storage/v1/object/public/assets/images/nime3.webp"
    ]
  },

  // {
  //   "id": 10,
  //   "title": "NM WEBDEX",
  //   "description": "2021. This project was part of the community surrounding the NEW MODELS podcast, which delves into the intersection of networked technology and culture. My contribution was creating a digital 'Codex' screensaver showcasing rapidly stacking memes. Developed under the pseudonym @localhost96, this was a collaborative effort with @jarilyn.",
  //   "type": "play",
  //   "year": "2021",
  //   "images": []
  // }
];

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
          <Route path="/tutoring" element={<Tutoring />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
