/**
 * Central content source for the MJ Programmers site.
 * All textual content is pulled from this file so the pages stay clean
 * and content edits don't require touching JSX.
 */

export const site = {
  name: 'MJ Programmers',
  phone: '+92 304 9232743',
  email: 'mjprogrammers@gmail.com',
  address: 'Lahore 54000, Pakistan',
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61552520604350',
    instagram: 'https://www.instagram.com/mj_programmers/',
    linkedin: 'https://www.linkedin.com/in/zohaib-jameel-8867b0301',
  },
  copyrightYear: new Date().getFullYear(),
};

export const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'Web Development', href: '/services/web-development' },
      { label: 'App Development', href: '/services/app-development' },
      { label: 'Game Development', href: '/services/game-development' },
      { label: 'Software Development', href: '/services/software-development' },
      { label: 'Customer Services', href: '/services/customer-services' },
      { label: 'SEO / ASO', href: '/services/seo-aso' },
    ],
  },
  { label: 'Team', href: '/team' },
  { label: 'Contact', href: '/contact' },
];

export const heroStats = [
  { icon: 'fa-truck-fast', label: 'Shippers', href: 'https://www.facebook.com/profile.php?id=61559696095378' },
  { icon: 'fa-code', label: 'Programmers', href: '/' },
  { icon: 'fa-headset', label: 'Customer Service', href: '/services/customer-services' },
];

export const services = [
  {
    slug: 'web-development',
    icon: 'fa-laptop-code',
    title: 'Web Development',
    short: 'Elevate your online presence with our expert web development services.',
    sections: [
      {
        title: 'At MJ Programmers,',
        body: 'We specialize in crafting high-quality, responsive, and user-friendly websites tailored to meet the unique needs of your business. Our team of experienced developers and designers leverage the latest technologies and design trends to create websites that not only look stunning but also perform flawlessly across all devices.',
        body2: 'Whether you need an e-commerce platform, a corporate website, or a personal blog, we ensure seamless functionality, robust security, and an engaging user experience. From initial concept to final deployment, we work closely with you to bring your vision to life and help your brand stand out in the digital landscape. Let us transform your online presence with our comprehensive web development services.',
        image: '/images/web-1.png',
      },
      {
        title: 'Choosing Us for your website development needs means.',
        body: "Partnering with a team committed to your success. We pride ourselves on delivering exceptional, tailor-made websites that captivate your audience and drive results. Our comprehensive approach ensures that every project is handled with meticulous attention to detail, from initial concept to final launch.\n\nWe offer innovative solutions, seamless functionality, and stunning designs that reflect your brand's unique identity. With a strong focus on customer satisfaction, we work closely with you to understand your goals and deliver a website that exceeds your expectations. Experience the difference with MJ Programmers and let us help you create a dynamic online presence that sets you apart from the competition.",
        image: '/images/web-2.png',
      },
    ],
  },
  {
    slug: 'app-development',
    icon: 'fa-android',
    iconBrand: true,
    title: 'App Development',
    short: 'Empower your brand with our premier app development services.',
    sections: [
      {
        title: 'Ready to bring your app idea to life and captivate your audience?',
        body: 'Our premier app development services are designed to turn your vision into a stunning reality. We build native and cross-platform mobile apps that combine beautiful design with rock-solid performance, ensuring a delightful user experience across iOS and Android.\n\nFrom concept and prototyping to development, deployment, and post-launch support, our team handles every stage of the app lifecycle. We leverage the latest frameworks, follow platform-specific design guidelines, and integrate robust backend services to deliver apps that scale with your business.',
        image: '/images/app-1.jpg',
      },
      {
        title: 'Our premier app development services are designed to turn your vision',
        body: 'Into a feature-rich, scalable, and secure mobile application that your users will love. We obsess over performance, accessibility, and code quality so your app stays fast and reliable even as it grows.\n\nWhether you need a consumer-facing app, an internal tool, or a complex enterprise solution, our experienced engineers will partner with you from discovery to launch — and beyond, with ongoing maintenance, analytics, and continuous improvement.',
        image: '/images/app-2.jpg',
      },
    ],
  },
  {
    slug: 'game-development',
    icon: 'fa-gamepad',
    title: 'Game Development',
    short: 'Ignite your imagination with our cutting-edge game development services.',
    sections: [
      {
        title: 'At MJ Programmers,',
        body: 'We build immersive gaming experiences that captivate players across mobile, web, and desktop platforms. From hyper-casual titles to complex multiplayer games, our team blends art, design, and engineering to ship polished games that players return to.\n\nOur game development pipeline covers concept design, storyboarding, character and environment art, gameplay programming, monetisation, and live-ops. We use industry-leading engines and frameworks to deliver console-quality visuals with mobile-friendly performance.',
        image: '/images/game-1.png',
      },
      {
        title: 'Unlock the potential of your game ideas by partnering with our cutting-edge software house.',
        body: 'We treat every game as a product, not just a project — balancing creativity with analytics to maximise retention, monetisation, and player satisfaction. Our team has shipped titles across genres including action, puzzle, RPG, and educational.\n\nFrom the first prototype to live-ops and post-launch content drops, we work alongside you to make sure the game you imagined is the game your players fall in love with.',
        image: '/images/game-2.png',
      },
    ],
  },
  {
    slug: 'software-development',
    icon: 'fa-laptop-code',
    title: 'Software Development',
    short: 'Unlock innovation and efficiency with our dynamic software development services.',
    sections: [
      {
        title: 'Are you looking to turn your innovative ideas into powerful software solutions?',
        body: 'Our team of skilled developers specializes in creating custom software solutions that streamline operations, enhance productivity, and drive growth. From enterprise applications to niche utilities, we build software that fits your workflow — not the other way around.\n\nWe follow modern engineering practices: clean architecture, automated testing, CI/CD, and observability built in from day one. The result is software that ships faster, scales further, and stays maintainable as your team and product evolve.',
        image: '/images/software-1.jpg',
      },
      {
        title: 'Our team of skilled developers specializes in creating custom software solutions',
        body: 'Across web, desktop, mobile, and cloud platforms. Whether you need a SaaS product, an internal tool, an API layer, or a complete digital transformation, we have the depth and breadth to deliver.\n\nWe pair senior engineers with strong project management so you always know what is being built, why, and when. From discovery workshops to long-term support, MJ Programmers is your single trusted partner for software that moves your business forward.',
        image: '/images/software-2.jpg',
      },
    ],
  },
  {
    slug: 'seo-aso',
    icon: 'fa-magnifying-glass',
    title: 'SEO / ASO',
    short: 'Boost your work and reach new heights with our top SEO/ASO services.',
    sections: [
      {
        title: 'Looking to boost your online presence and attract more customers?',
        body: 'Our Search Engine Optimization services are designed to help your website rank higher on Google, Bing, and other major search engines. We combine technical SEO, on-page optimisation, content strategy, and high-quality link building to drive sustainable organic growth.\n\nWe start with a full audit of your site, competitors, and keyword landscape, then ship a prioritised roadmap of fixes and content opportunities. Monthly reporting keeps you informed of rankings, traffic, and conversions — so you always know the ROI of your SEO investment.',
        image: '/images/seo-1.png',
      },
      {
        title: "Want to enhance your app's visibility and drive more downloads?",
        body: 'Our App Store Optimization (ASO) services help your mobile app climb the rankings on the Apple App Store and Google Play. We optimise titles, subtitles, keywords, icons, screenshots, and descriptions to maximise discoverability and conversion.\n\nBeyond metadata, we help you build a review strategy, localisation plan, and creative-testing pipeline so your store listing keeps improving over time. The result: more qualified downloads, lower acquisition costs, and a stronger app-store presence in every market you serve.',
        image: '/images/aso.png',
      },
    ],
  },
  {
    slug: 'customer-services',
    icon: 'fa-headset',
    title: 'Customer Services',
    short: 'Experience excellence at every interaction with our dedicated customer service team.',
    offerings: [
      { icon: 'fa-lightbulb', title: 'Outbound Calls', body: 'Enhance your customer outreach and boost sales with our professional outbound call services, designed to deliver personalized and effective communication.' },
      { icon: 'fa-toolbox', title: 'Inbound Calls (24/7)', body: 'Provide exceptional customer support and streamline your operations with our reliable inbound call services, ensuring prompt and professional assistance for your clients.' },
      { icon: 'fa-handshake', title: 'Order Taking', body: 'Streamline your sales process and improve customer satisfaction with our efficient and accurate order-taking services, ensuring every order is handled with care.' },
      { icon: 'fa-headset', title: 'Answering Services', body: 'Never miss a call with our professional answering services, providing your customers with prompt, friendly, and accurate assistance 24/7.' },
      { icon: 'fa-envelope', title: 'Email Support', body: 'Enhance customer satisfaction with our reliable email support services, offering timely, accurate, and personalized responses to every inquiry.' },
      { icon: 'fa-hashtag', title: 'Social Media Customer Support', body: 'Elevate your customer engagement with our expert social media customer support services, providing timely, responsive, and personalized interactions across all your social platforms.', brand: true },
      { icon: 'fa-comments', title: 'Live Chat Support', body: 'Empower your customer interactions with our dynamic live chat support services, delivering instant, personalized assistance to enhance user satisfaction and drive conversions in real-time.' },
      { icon: 'fa-house-laptop', title: 'Real Estate Services', body: 'Unlock your dream property with our comprehensive real estate services, offering personalized guidance, expert insights, and unparalleled support to make your buying, selling, or renting journey seamless and successful.' },
      { icon: 'fa-keyboard', title: 'Data Entry', body: 'Streamline your data management with our precise and efficient data entry services, ensuring accuracy and reliability in handling your valuable information.' },
    ],
  },
];

export const portfolioItems = [
  { title: 'App 1', category: 'App', filter: 'app', image: '/images/portfolio/portfolio-app-1.jpg' },
  { title: 'Web 1', category: 'Web', filter: 'web', image: '/images/portfolio/portfolio-web-1.png' },
  { title: 'Game 1', category: 'Game', filter: 'card', image: '/images/portfolio/portfolio-game-1.jpg' },
  { title: 'App 2', category: 'App', filter: 'app', image: '/images/portfolio/portfolio-app-2.jpg' },
  { title: 'Web 2', category: 'Web', filter: 'web', image: '/images/portfolio/portfolio-web-2.png' },
  { title: 'Game 2', category: 'Game', filter: 'card', image: '/images/portfolio/portfolio-game-2.jpg' },
  { title: 'App 3', category: 'App', filter: 'app', image: '/images/portfolio/portfolio-app-3.jpg' },
  { title: 'Web 3', category: 'Web', filter: 'web', image: '/images/portfolio/portfolio-web-3.png' },
  { title: 'Game 3', category: 'Game', filter: 'card', image: '/images/portfolio/portfolio-game-3.jpg' },
];

export const stats = [
  { icon: 'bi-emoji-smile', end: 20, label: 'Happy Clients', description: 'who trust us to bring their visions to life with creativity, precision, and dedication.' },
  { icon: 'bi-journal-richtext', end: 58, label: 'Projects', description: 'shows our expertise and commitment to delivering exceptional results across various industries.' },
  { icon: 'bi-clock', end: 4, label: 'Years of experience', description: 'to deliver innovative and high-quality solutions tailored to our clients\' needs.' },
  { icon: 'bi-award', end: 13, label: 'Awards', description: 'recognize our commitment to excellence and innovation in the industry.' },
];

export const testimonials = [
  { name: 'Ayesha Anwer', role: 'Developer', image: '/images/testimonial-ayesha.jpg', text: 'I had the privilege of working with MJ Programmers, their proficiency and attention to detail impressed me greatly, making the experience truly delightful.' },
  { name: 'Angela', role: 'Store Owner', image: '/images/testimonial-angela.jpg', text: 'I received top-notch game development services that brought my vision to life with exceptional creativity, technical expertise, and seamless execution.' },
  { name: 'Anees', role: 'Digital Marketer', image: '/images/testimonial-anees.png', text: 'I received outstanding app development services that surpassed my expectations with their innovative solutions, exceptional professionalism, and timely execution.' },
  { name: 'Ashhad', role: 'Developer', image: '/images/testimonial-ashhad.jpg', text: 'I received exceptional software development services that exceeded my expectations with their professionalism, technical expertise, and timely delivery.' },
];

export const team = [
  { name: 'Shahnoor Altaf', role: 'CEO & Co-Founder', image: '/images/team-1.png', social: { facebook: 'https://www.facebook.com/Bigra.Nawab.of.chotu', instagram: 'https://www.instagram.com/shahnoor.04/', linkedin: 'https://www.linkedin.com/in/shahnoor-altaf-71b5b7304/' } },
  { name: 'Zohaib Jameel', role: 'Founder', image: '/images/team-2.png', social: { facebook: 'https://www.facebook.com/zohaib.chudary.509', instagram: 'https://www.instagram.com/zohaib_j97/', linkedin: 'https://www.linkedin.com/in/zohaib-jameel-8867b0301' } },
  { name: 'Ashher Andrabi', role: 'HR Manager', image: '/images/team-3.png', social: { facebook: 'https://www.facebook.com/ashher.andrabi', instagram: 'https://www.instagram.com/ashher_andrabi.08/', linkedin: 'https://www.linkedin.com/in/ashher-andrabi-aa51262b2/' } },
  { name: 'Awais Salamat', role: 'Project Manager', image: '/images/team-4.png', social: { facebook: 'https://www.facebook.com/profile.php?id=100008950033425', instagram: 'https://www.instagram.com/awais_salamat/', linkedin: 'https://www.linkedin.com/in/awais-salamat-467816233/' } },
];

export const aboutSections = [
  {
    title: 'MJ Programmers is a leading software development firm',
    body: 'Specializing in the creation of mobile games, websites, and applications, among other digital solutions. Committed to excellence, we offer a comprehensive suite of services tailored to meet the diverse needs of our clients. In addition to our core development expertise, we boast a dedicated Customer Care and Dispatch department, ensuring seamless support and efficient delivery of our products.',
    image: '/images/about-main.jpg',
    flip: false,
  },
  {
    title: 'At our software house, we specialize in a range of services tailored to meet your digital needs.',
    body: 'Primarily, we excel in web, app, and game development, crafting bespoke solutions to bring your ideas to life. We specialize in web, app, and game development, crafting bespoke solutions to bring your ideas to life. Our exemplary customer service ensures clear communication, responsiveness, and support from start to finish. We harness technology to transform your visions into reality while providing unparalleled support along the way.',
    image: '/images/about-what-we-do.jpg',
    flip: true,
    eyebrow: 'What We Do?',
  },
  {
    title: 'Why Choose Us?',
    body: 'Choose us to harness the power of technology and turn your visions into reality.',
    list: [
      { label: 'Comprehensive Expertise:', body: 'With proficiency in web, app, and game development, we offer tailored solutions to suit your unique needs.' },
      { label: 'Exceptional Customer Service:', body: 'Our commitment to clear communication, responsiveness, and support ensures a seamless experience from project inception to completion.' },
      { label: 'Vision Realization:', body: "Whether you're envisioning a sleek website, a user-friendly app, or an immersive gaming experience, we have the expertise to bring your ideas to life." },
      { label: 'End-to-End Support:', body: "From initial consultation to post-launch maintenance, we're dedicated to your satisfaction and success every step of the way." },
      { label: 'Unmatched Quality:', body: 'We pride ourselves on delivering high-quality solutions that meet and exceed your expectations.' },
    ],
    image: '/images/about-why-choose.jpg',
    flip: false,
    eyebrow: 'Why Choose Us?',
  },
];

export const courses = [
  { title: 'Our Courses', body: 'Empower Your Learning with Our Expert-Led Courses. Achieve Your Goals with Our Innovative Learning Paths.' },
  { title: 'Web Development', body: 'Design, Develop, and Deploy: Your Web Development Journey Starts Here.' },
  { title: 'Game Development', body: 'From Concept to Console: Master Game Development with Us.' },
  { title: 'App Development', body: 'Build Apps with Confidence: Learn from Industry Experts.' },
];
