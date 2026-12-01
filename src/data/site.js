export const company = {
  name: 'Contoocook Artesian Well Company', short: 'ForWater', phone: '603-428-6060', email: 'info@forwater.com',
  address: '524 Weare Road, PO Box 2036, Henniker, NH 03242',
  tagline: 'No Water? No Problem.', since: '1936', region: 'Southern & Central New Hampshire'
};
export const photos = {
  hero: 'https://static.wixstatic.com/media/4477a2_ff049ec7828c447bb9862742597f800e~mv2_d_4951_3300_s_4_2.jpg/v1/fill/w_1600,h_1000,al_c,q_90/4477a2_ff049ec7828c447bb9862742597f800e~mv2_d_4951_3300_s_4_2.jpg',
  owner: '/contoocook-owner.png',
  rick: '/contoocook-vice.png',
  truck: 'https://static.wixstatic.com/media/4477a2_7a98e001fa864e0db7501ec975f6cc55~mv2.jpg/v1/fill/w_900,h_1100,al_c,q_85/4477a2_7a98e001fa864e0db7501ec975f6cc55~mv2.jpg',
  serviceArea: 'https://static.wixstatic.com/media/4477a2_040293b084e34c7694beb76b0532cf95~mv2.png/v1/fill/w_900,h_700,al_c,q_85/4477a2_040293b084e34c7694beb76b0532cf95~mv2.png'
};
export const services = [
  { n:'01', slug:'water-well-drilling', title:'Water Well Drilling', text:'Artesian well drilling for homes and properties throughout southern and central New Hampshire. The company holds New Hampshire Water Well License #1 and takes care to respect your property throughout construction.', tag:'Since 1936' },
  { n:'02', slug:'pump-service-installation', title:'Pump Service & Installation', text:'Submersible pump systems, water tank assemblies and responsive troubleshooting to restore dependable water pressure. Technicians are on call seven days a week for out-of-water emergencies.', tag:'7-day emergency service' },
  { n:'03', slug:'water-testing-filtration', title:'Water Testing & Filtration', text:'Water testing and custom filtration solutions for common concerns including arsenic, radon, acidity, iron, taste and odor. Recommendations are guided by your water test results.', tag:'Water quality' },
  { n:'04', slug:'hydrofracking', title:'Hydrofracking', text:'A well-development option that can help improve water production in new or existing wells and may be an alternative to deepening or drilling a replacement well.', tag:'Well development' }
];
export const serviceGallery = [
  {
    n: '01',
    slug: 'water-well-drilling',
    category: 'Water Well Drilling',
    title: 'Water Well Drilling',
    description: 'Professional artesian water well drilling backed by generations of experience and the right equipment for the job.',
    image: photos.hero,
    alt: 'Water well drilling rig operating at a wooded residential site in New Hampshire'
  },
  {
    n: '02',
    slug: 'pump-service-installation',
    category: 'Pump Service & Installation',
    title: 'Pump Service & Installation',
    description: 'Reliable well pump installation, maintenance and repair to help maintain consistent water pressure and dependable water supply.',
    image: '/images/pump-service.jpg',
    alt: 'Technician servicing a submersible well pump and residential pressure tank manifold'
  },
  {
    n: '03',
    slug: 'water-testing-filtration',
    category: 'Water Testing & Filtration',
    title: 'Water Testing & Filtration',
    description: 'Water testing and customized filtration solutions designed to identify and address unwanted minerals and contaminants in your water.',
    image: '/images/water-testing.jpg',
    alt: 'Whole-house water filtration system with water quality sample testing equipment'
  },
  {
    n: '04',
    slug: 'hydrofracking',
    category: 'Hydrofracking',
    title: 'Hydrofracking',
    description: 'A well-development service that can help improve water production in suitable new or existing wells.',
    image: '/images/hydrofracking.jpg',
    alt: 'Hydrofracking and well-development equipment operating beside a drilled artesian well'
  }
];
export const testimonials = [
  {
    id: '01',
    quote: 'It is the greatest feeling in the world to have so much water...I will tell anyone of your hydrofracking service. Thanks again - especially for getting here so soon!',
    author: 'J. Pokigo, Goffstown, NH'
  },
  {
    id: '02',
    quote: 'We appreciate the super workmanship of your drilling crew. If anyone wants to know what your customers think of your work, refer them to us.',
    author: 'E. Kohak, Derry, NH'
  },
  {
    id: '03',
    quote: "Contoocook Artesian Well Company is easy to schedule, and the crew is on the job when they say they will be. It's great to work with a company that is so dependable and professional.",
    author: 'Scott Dias, Custom Home Building, Henniker, NH'
  },
  {
    id: '04',
    quote: 'There are companies that drill when it fits into their schedule. Contoocook Well works on my schedule, and that means a lot. Plus, they are always on time and always find water.',
    author: 'Dave Asselin, President, Portrait Homes, Amherst, NH'
  },
  {
    id: '05',
    quote: 'We are so thrilled with our new water filtration system. We noticed the difference in the water immediately. Our water had always had a bit of a sulfur smell â€“ so much so that I always bought water to drink and to make coffee with â€“ and it left an orange residue in the toilets and shower. As soon as the filtration system was installed, the smell disappeared and our toilets and shower now look bright and clean!',
    author: 'N. Wilson, Henniker, NH'
  },
  {
    id: '06',
    quote: 'Just wanted to tell you that I can finally get my family to drink the water from the faucet! Yeah! They will actually put a cup to the faucet, fill it and DRINK IT! Imagineâ€¦no more water bottlesâ€¦no more water machine! Making my â€œcarbon footprintâ€ smallerâ€¦one project at a time! Thanks Contoocook Well Co!',
    author: 'K. Kochanek, Henniker, NH'
  }
];
