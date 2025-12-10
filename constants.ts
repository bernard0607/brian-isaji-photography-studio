
import { NavItem, PortfolioItem, Project, Testimonial } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Projects', href: '#projects' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  { 
    id: 1, 
    title: 'Young Explorer', 
    category: 'Portrait', 
    imageUrl: '/images/young kid portrait.jpg', 
    size: 'large' 
  },
  { 
    id: 2, 
    title: 'Ushago Love', 
    category: 'Portrait', 
    imageUrl: '/images/ushago couple portrait.jpg', 
    size: 'medium' 
  },
  { 
    id: 3, 
    title: 'Innocent Gaze', 
    category: 'Portrait', 
    imageUrl: '/images/redshirt kid closeup portrait.jpg', 
    size: 'medium' 
  },
  { 
    id: 4, 
    title: 'Motherhood Glow', 
    category: 'Portrait', 
    imageUrl: '/images/pregnancy shoot portrait.jpg', 
    size: 'large' 
  },
  { 
    id: 5, 
    title: 'The Legend', 
    category: 'Portrait', 
    imageUrl: '/images/omulegend portrait.jpg', 
    size: 'medium' 
  },
  { 
    id: 6, 
    title: 'Highland Beauty', 
    category: 'Portrait', 
    imageUrl: '/images/highlands portrait.jpg', 
    size: 'medium' 
  },
  { 
    id: 7, 
    title: 'Warthog Youth', 
    category: 'Landscape', 
    imageUrl: '/images/youth warthog landscape.jpg', 
    size: 'large' 
  },
  { 
    id: 8, 
    title: 'Lakeside Sunset', 
    category: 'Landscape', 
    imageUrl: '/images/sunset lakeside landscape.jpg', 
    size: 'medium' 
  },
  { 
    id: 9, 
    title: 'Street Play', 
    category: 'Landscape', 
    imageUrl: '/images/roadside kids playing landscape.jpg', 
    size: 'medium' 
  },
  { 
    id: 10, 
    title: 'Playground Joy', 
    category: 'Landscape', 
    imageUrl: '/images/playground kid close up landscape.jpg', 
    size: 'large' 
  },
  { 
    id: 11, 
    title: 'Marching Forward', 
    category: 'Landscape', 
    imageUrl: '/images/maandamano landscape.jpg', 
    size: 'medium' 
  },
  { 
    id: 12, 
    title: 'Friendly Waves', 
    category: 'Landscape', 
    imageUrl: '/images/kids waving landscape.jpg', 
    size: 'small' 
  },
  { 
    id: 13, 
    title: 'Football Dreams', 
    category: 'Landscape', 
    imageUrl: '/images/kids football landscape.jpg', 
    size: 'medium' 
  },
  { 
    id: 14, 
    title: 'Curious Eyes', 
    category: 'Landscape', 
    imageUrl: '/images/kid closeup landscape.jpg', 
    size: 'medium' 
  },
  { 
    id: 15, 
    title: 'Carrying the Load', 
    category: 'Landscape', 
    imageUrl: '/images/firewood kids landscape.jpg', 
    size: 'large' 
  },
  { 
    id: 16, 
    title: 'Elephant Majesty', 
    category: 'Wildlife', 
    imageUrl: '/images/elephants landscape.jpg', 
    size: 'large' 
  },
  { 
    id: 17, 
    title: 'Brotherly Bond', 
    category: 'Landscape', 
    imageUrl: '/images/brothers landscape.jpg', 
    size: 'medium' 
  },
  { 
    id: 18, 
    title: 'Golden Hour', 
    category: 'Landscape', 
    imageUrl: '/images/beautiful sunset landscape.jpg', 
    size: 'medium' 
  },
  { 
    id: 19, 
    title: 'Unexpected Friends', 
    category: 'Wildlife', 
    imageUrl: '/images/baboon and kid landscape.jpg', 
    size: 'small' 
  },
  { 
    id: 20, 
    title: 'Maternal Protection', 
    category: 'Wildlife', 
    imageUrl: '/images/angry mother baboon landscape.jpg', 
    size: 'medium' 
  },
  { 
    id: 21, 
    title: 'Warthog Closeup', 
    category: 'Wildlife', 
    imageUrl: '/images/warthog.jpg', 
    size: 'medium' 
  },
  { 
    id: 22, 
    title: 'Baboon Portrait', 
    category: 'Wildlife', 
    imageUrl: '/images/closeup baboon.jpg', 
    size: 'small' 
  },
  { 
    id: 23, 
    title: 'Curious Encounter', 
    category: 'Lifestyle', 
    imageUrl: '/images/warthog and kids.jpg', 
    size: 'large' 
  },
  { 
    id: 24, 
    title: 'Sunset Embrace', 
    category: 'Lifestyle', 
    imageUrl: '/images/sunset couple portrait.jpg', 
    size: 'medium' 
  },
  { 
    id: 25, 
    title: 'Urban Stories', 
    category: 'Lifestyle', 
    imageUrl: '/images/street photography portrait.jpg', 
    size: 'medium' 
  },
  { 
    id: 26, 
    title: 'Love in the Air', 
    category: 'Lifestyle', 
    imageUrl: '/images/cute couple shoot.jpg', 
    size: 'large' 
  }
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Moments of Innocence',
    description: 'Capturing the unfiltered joy and curiosity of childhood through intimate portraiture. This series explores the purity of youth in natural environments, where each image tells a story of discovery and wonder.',
    imageUrl: '/images/young kid portrait.jpg',
    category: 'Portrait',
    featured: true
  },
  {
    id: 2,
    title: 'Love in the Wild',
    description: 'A celebration of love and connection against Kenya\'s breathtaking landscapes. This collection showcases authentic moments between couples and families, blending environmental portraiture with documentary-style storytelling.',
    imageUrl: '/images/ushago couple portrait.jpg',
    category: 'Portrait',
    featured: true
  },
  {
    id: 3,
    title: 'Urban Rhythms',
    description: 'The pulse of the city comes alive in this dynamic series that documents urban life and culture. From bustling market scenes to quiet, introspective moments, these images capture the essence of daily life.',
    imageUrl: '/images/street photography portrait.jpg',
    category: 'Lifestyle',
    featured: true
  },
  {
    id: 4,
    title: 'Wild Encounters',
    description: 'An intimate look at Kenya\'s majestic wildlife, celebrating the beauty and diversity of our natural heritage. This project highlights the importance of conservation through powerful imagery.',
    imageUrl: '/images/closeup baboon.jpg',
    category: 'Wildlife',
    featured: true
  },
  {
    id: 5,
    title: 'The Human Spirit',
    description: 'A powerful documentation of human resilience and community. This series captures the strength and spirit of people coming together, whether in celebration, protest, or daily life.',
    imageUrl: '/images/maandamano portrait.jpg',
    category: 'Documentary',
    featured: true
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    quote: "Brian captured the soul of our wedding in Diani. The sunset shots by the ocean were magical, and he made our families feel so at ease throughout the entire celebration.",
    author: "Zainab & Omar",
    location: "Diani Beach Wedding"
  },
  {
    id: 2,
    quote: "We needed professional branding photos for our new offices in Westlands. Brian's eye for lighting and detail gave us exactly the sophisticated, modern look we wanted.",
    author: "Kamanu Associates",
    location: "Corporate Branding"
  },
  {
    id: 3,
    quote: "The safari portraits in Maasai Mara are breathtaking. He didn't just take photos; he told the story of our adventure in a way we will cherish forever. Asante sana!",
    author: "The Williams Family",
    location: "Maasai Mara Safari"
  },
  {
    id: 4,
    quote: "Kazi safi sana! Brian brought out the vibe of our traditional ceremony in Lamu perfectly. The colors and emotions were just... wow.",
    author: "Juma & Amani",
    location: "Lamu Traditional Wedding"
  },
  {
    id: 5,
    quote: "I needed a portfolio update and Brian made me feel like a superstar. Picha ni kali, professionalism iko juu. Definitely booking again.",
    author: "Sarah Otieno",
    location: "Kilimani Portrait Session"
  },
  {
    id: 6,
    quote: "Tulifurahia sana photoshoot ya familia yetu Runda. He was patient with the kids and the photos came out looking natural and timeless.",
    author: "Baraka & Wanjiku",
    location: "Runda Family Shoot"
  },
  {
    id: 7,
    quote: "Our tech conference in Gigiri needed sharp, dynamic coverage. Brian captured the energy of the speakers and the audience perfectly.",
    author: "TechSummit Africa",
    location: "Gigiri Conference"
  },
  {
    id: 8,
    quote: "Asante sana Brian for capturing Mum's 60th birthday in Naivasha. You didn't just take pictures, you preserved memories.",
    author: "Mama Njoroge & Family",
    location: "Naivasha Celebration"
  },
  {
    id: 9,
    quote: "The photos for our Airbnb listing in Mombasa have doubled our bookings. He knows how to showcase space and light beautifully.",
    author: "David K.",
    location: "Mombasa Real Estate"
  },
  {
    id: 10,
    quote: "Vibe ya pwani ilishikwa vizuri sana. The street photography shoot in Old Town was artistic and raw. Umetisha sana bro!",
    author: "Fatuma M.",
    location: "Mombasa Old Town"
  },
  {
    id: 11,
    quote: "Professional, creative, and strictly on time. The aerial shots of our eco-lodge in Tsavo are simply stunning visuals.",
    author: "EcoLodges Kenya",
    location: "Tsavo Aerial Project"
  },
  {
    id: 12,
    quote: "Hii ni kazi safi! The wedding photos in Karen were beyond our expectations. Uliweza!",
    author: "Kevin & Brenda",
    location: "Karen Wedding"
  },
  {
    id: 13,
    quote: "Best photographer in Nairobi hands down. Picha zinaongea. Professionalism top notch.",
    author: "Creative Hub",
    location: "Nairobi Studio"
  },
  {
    id: 14,
    quote: "Tulipenda sana vile uliturelax wakati wa shoot. The graduation photos are amazing.",
    author: "Faith M.",
    location: "Juja Graduation"
  },
  {
    id: 15,
    quote: "Umejua kazi yako. The corporate headshots have elevated our brand image seriously.",
    author: "Nexus Corp",
    location: "Upper Hill Corporate"
  },
  {
    id: 16,
    quote: "Amazing shots of the Rift Valley rally. Ulinasa action vizuri sana. Hatari!",
    author: "Rally Enthusiasts Club",
    location: "Naivasha Rally"
  },
  {
    id: 17,
    quote: "Hatukudhani picha zingetoka hivi. You made our engagement shoot in Karura Forest magical.",
    author: "Ian & Joy",
    location: "Karura Forest"
  },
  {
    id: 18,
    quote: "Noma sana! The nightlife shots for our club launch were electric. Big up!",
    author: "The Loft",
    location: "Westlands Nightlife"
  },
  {
    id: 19,
    quote: "Asante kwa kazi nzuri. Our family reunion in Nanyuki is now immortalized beautifully.",
    author: "The Kariukis",
    location: "Nanyuki Reunion"
  }
];