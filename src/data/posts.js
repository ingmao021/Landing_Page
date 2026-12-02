// ─────────────────────────────────────────────────────────────
//  Mao English Blog · Contenido de los posts
//  Para editar un post, cambia el texto aquí. La página se
//  actualiza sola (no hace falta tocar el HTML).
//
//  Tipos de bloque en "content":
//    { type: 'p',    text: '...' }          → párrafo
//    { type: 'list', items: ['...', ...] }  → lista con viñetas
//  Puedes usar <strong> y <em> dentro de los textos.
// ─────────────────────────────────────────────────────────────

export const posts = [
  {
    id: 'post-1',
    number: 1,
    emoji: '👋',
    category: 'Introduction & Family',
    type: 'personal',
    title: `Hello! I'm Mao, Welcome to My Blog`,
    excerpt: `Who I am, where I live, my family and the things I love doing every week.`,
    content: [
      {
        type: 'p',
        text: `Hi everyone, and welcome to my blog! My name is <strong>Anderson Mauricio Ordoñez Zuñiga</strong>, but my friends call me <strong>Mao</strong>. I am 26 years old and I live in <strong>Pasto</strong>, a city in the department of Nariño, in the south of Colombia. Pasto is a cold city surrounded by green mountains, and it is the home of my favorite people.`,
      },
      {
        type: 'p',
        text: `I live with my <strong>aunt</strong> and my <strong>cousin</strong>. They are my family and my support team. We share our daily lives, we talk about our plans and we always help each other when things get difficult.`,
      },
      {
        type: 'p',
        text: `I am a student of <strong>Software Analysis and Development at SENA</strong>. In my free time, I love going running and practicing <strong>athletics</strong>, playing <strong>futsal</strong> (microfútbol) with my friends, and exploring <strong>new technologies</strong> on my laptop. I enjoy testing new apps, tools and programs to understand how they work.`,
      },
      {
        type: 'p',
        text: `I created this blog to practice my English and to share a little about my life, my goals and my opinions. I hope you enjoy reading it!`,
      },
    ],
    vocabulary: [
      ['support team', 'equipo de apoyo'],
      ['surrounded by', 'rodeado de'],
      ['futsal', 'microfútbol'],
      ['explore', 'explorar'],
    ],
  },

  {
    id: 'post-2',
    number: 2,
    emoji: '🛠️',
    category: 'Hobbies & Free Time',
    type: 'personal',
    title: `My Room, My DIY Project`,
    excerpt: `How DIY videos are helping me transform my room, and why sports and tech fill the rest of my free time.`,
    content: [
      {
        type: 'p',
        text: `When I am not working or studying, I like doing things with my own hands. One of my favorite free-time activities right now is <strong>fixing up my room</strong>. I want it to be a comfortable and creative space where I can study, rest and work on my projects.`,
      },
      {
        type: 'p',
        text: `To get ideas, I watch <strong>DIY videos</strong>. DIY means <em>"Do It Yourself"</em>, and these videos teach you how to decorate, repair and build things with simple materials. I have learned that you don't need a lot of money to make a big change. Some ideas I would like to try are LED lights, a small wooden shelf and a better organization for my desk and cables.`,
      },
      {
        type: 'p',
        text: `Watching DIY tutorials is also a great way to practice English, because many of the best videos are in English. Thanks to them, I have learned words like <em>drill</em>, <em>shelf</em>, <em>sandpaper</em> and <em>glue</em>.`,
      },
      {
        type: 'p',
        text: `Besides DIY, I spend my free time doing sports and experimenting with technology. Running keeps my mind clear, and futsal is the perfect excuse to meet my friends. For me, free time is about learning something new and having fun at the same time.`,
      },
    ],
    vocabulary: [
      ['fix up', 'arreglar, renovar'],
      ['drill', 'taladro'],
      ['shelf', 'repisa'],
      ['sandpaper', 'lija'],
      ['glue', 'pegamento'],
    ],
  },

  {
    id: 'post-3',
    number: 3,
    emoji: '💼',
    category: 'Work & Career Goals',
    type: 'personal',
    title: `From the Countryside to IT Leadership`,
    excerpt: `What working in the countryside and selling personal care products taught me, and my plan to become an IT leader.`,
    content: [
      {
        type: 'p',
        text: `At the moment, I <strong>work in the countryside</strong>. Farm work is hard, but it has taught me discipline, patience and the value of effort. I work outdoors, and every day I learn to solve problems with the resources I have.`,
      },
      {
        type: 'p',
        text: `I am also an <strong>entrepreneur</strong>. I sell <strong>personal care products</strong>, and this small business has helped me develop important skills: customer service, communication, organization and money management. Every sale is a small lesson about people and their needs.`,
      },
      {
        type: 'p',
        text: `My big dream is in technology. As a future software developer, I want to specialize and become an <strong>IT leader</strong>. An IT leader does not only write code; they guide a team, make decisions, plan projects and help people grow.`,
      },
      {
        type: 'p',
        text: `To achieve this goal, I am going to finish my program at SENA, keep practicing programming every day, and learn about project management and agile methodologies like Scrum. English is a key part of my plan, because most technical documentation is written in English and many tech teams work with international clients.`,
      },
      {
        type: 'p',
        text: `In five years, I hope I will be leading a team of developers and creating solutions that help people, maybe even for farmers and small businesses like the ones I know.`,
      },
    ],
    vocabulary: [
      ['countryside', 'campo'],
      ['entrepreneur', 'emprendedor'],
      ['skills', 'habilidades'],
      ['achieve', 'lograr'],
      ['lead', 'liderar'],
    ],
  },

  {
    id: 'post-4',
    number: 4,
    emoji: '🌵',
    category: 'Travel Experiences',
    type: 'personal',
    title: `My Dream Trip: The Tatacoa Desert`,
    excerpt: `Red and gray landscapes, natural pools and one of the clearest night skies in Colombia. This is my next adventure.`,
    content: [
      {
        type: 'p',
        text: `One place I really want to visit is the <strong>Tatacoa Desert</strong>, in the department of Huila, Colombia. I have seen many photos of its landscapes, and they look like another planet: red and gray hills, cactus and a huge open sky.`,
      },
      {
        type: 'p',
        text: `Interestingly, Tatacoa is not a real desert. Scientists say that it is a <strong>tropical dry forest</strong>, but because of its dry and hot climate, people call it a desert. It has two main areas: the red zone, called <strong>Cuzco</strong>, and the gray zone, called <strong>Los Hoyos</strong>.`,
      },
      {
        type: 'p',
        text: `My plan is to travel by bus to Neiva and then go to <strong>Villavieja</strong>, the small town next to the desert. I would like to walk through the labyrinths of the red zone, swim in the natural pool at Los Hoyos and, the most important part, <strong>watch the stars at night</strong>. Tatacoa is one of the best places in Colombia for stargazing because the sky is very clear and there is very little light pollution.`,
      },
      {
        type: 'p',
        text: `Before the trip, I am going to prepare well: sunscreen, a hat, a lot of water and comfortable shoes, because the temperature can be very high during the day. I hope I can make this dream come true soon!`,
      },
    ],
    vocabulary: [
      ['landscape', 'paisaje'],
      ['hill', 'colina'],
      ['stargazing', 'observación de estrellas'],
      ['light pollution', 'contaminación lumínica'],
      ['sunscreen', 'protector solar'],
    ],
  },

  {
    id: 'post-5',
    number: 5,
    emoji: '🧠',
    category: 'Critical Thinking & Media Literacy',
    type: 'mandatory',
    title: `Think Before You Share: Fighting Misinformation`,
    excerpt: `Fake messages use emotions to make us click. Here are five simple steps I follow before I share anything online.`,
    content: [
      {
        type: 'p',
        text: `Every day we receive news, videos and messages on WhatsApp, Facebook and TikTok. Some of them are true, but many are false or only partly true. That is why <strong>critical thinking</strong> and <strong>media literacy</strong> are so important today: they help us understand the information we consume and not believe everything we see.`,
      },
      {
        type: 'p',
        text: `Imagine this: one morning, a message appeared in your family WhatsApp group. It claimed that a famous bank <em>was giving away</em> money to everyone who clicked a link, and it said that the offer <em>would end</em> that same day. It sounds amazing, but it is a typical fake message. It uses emotions like urgency and excitement so that people don't stop to think.`,
      },
      {
        type: 'p',
        text: `As a future software developer, I know that today it is very easy to create fake images, edited videos and even voices with artificial intelligence. So, before I share something, I follow these simple steps:`,
      },
      {
        type: 'list',
        items: [
          `<strong>Stop and breathe:</strong> if a message makes you angry, scared or too excited, be careful.`,
          `<strong>Check the source:</strong> who published it? Is it a real and reliable website or account?`,
          `<strong>Read beyond the headline:</strong> titles are designed to get clicks.`,
          `<strong>Check the date:</strong> old news is often shared as if it were new.`,
          `<strong>Compare:</strong> look for the same information in official media.`,
        ],
      },
      {
        type: 'p',
        text: `Mass media and advertising also contain <strong>hidden messages</strong>. An ad does not only sell a product; it sells an idea of success, beauty or happiness. When we ask <em>"Who created this message, and why?"</em>, we become smarter consumers.`,
      },
      {
        type: 'p',
        text: `In my opinion, being media literate is a responsibility. Each time we share false information, we help it spread. Each time we stop and verify, we help stop it.`,
      },
    ],
    vocabulary: [
      ['misinformation', 'desinformación'],
      ['reliable', 'confiable'],
      ['headline', 'titular'],
      ['spread', 'propagarse'],
      ['verify', 'verificar'],
    ],
  },

  {
    id: 'post-6',
    number: 6,
    emoji: '⚖️',
    category: 'Crime & Punishment',
    type: 'mandatory',
    title: `Cybercrime: What Is the Right Punishment?`,
    excerpt: `Phishing, scams and fake payment screenshots are real problems. My opinion on how we should punish and prevent cybercrime.`,
    content: [
      {
        type: 'p',
        text: `Technology has changed the way we live, work and buy things, but it has also created new types of crime. <strong>Phishing</strong>, <strong>identity theft</strong>, online scams and fake payment screenshots are now common problems in Colombia, and small business owners and older people are often their targets.`,
      },
      {
        type: 'p',
        text: `As an entrepreneur who sells products, I know how important it is to check every payment before delivering an order. A criminal only needs a phone and an edited image to steal from honest people.`,
      },
      {
        type: 'p',
        text: `In Colombia, <strong>Law 1273 of 2009</strong> made cybercrimes, such as illegal access to computer systems and data theft, punishable with prison and fines. I think this law is a good start, but the punishment must be <strong>fair and proportional</strong>. In my opinion:`,
      },
      {
        type: 'list',
        items: [
          `For <strong>first-time and minor offenses</strong>, especially by young people, community service and digital safety courses are better than prison, because they can learn and change.`,
          `For <strong>organized criminals and large frauds</strong>, the punishment should be prison, and they should return the money to the victims.`,
          `<strong>Companies</strong> that don't protect their customers' data should also pay fines, because protecting information is their responsibility.`,
        ],
      },
      {
        type: 'p',
        text: `However, punishment is not enough. <strong>Prevention is the best protection.</strong> Schools, companies and families should teach people how to create strong passwords, activate two-step verification and recognize suspicious messages. As a future IT leader, I want to build secure systems and help people feel safe online.`,
      },
    ],
    vocabulary: [
      ['scam', 'estafa'],
      ['identity theft', 'robo de identidad'],
      ['offense', 'delito'],
      ['fine', 'multa'],
      ['two-step verification', 'verificación en dos pasos'],
    ],
  },
]
