export const school = {
  name: 'Reshami Public School',
  place: 'Atariya, Dharammarpur, Ghazipur',
  pin: '233232',
  phone: '+91 94158 94772',
  phoneHref: 'tel:+919415894772',
};

export const navLinks = [
  ['About', '/about'],
  ['Academics', '/academics'],
  ['Facilities', '/facilities'],
  ['Admissions', '/admissions'],
  ['Contact', '/contact'],
];

export const galleryPhotos = Array.from({ length: 34 }, (_, index) => (
  `/gallery/photo-${String(index + 1).padStart(2, '0')}.jpeg`
));

export const pagePhotos = {
  about: [galleryPhotos[29], galleryPhotos[0], galleryPhotos[4], galleryPhotos[23], galleryPhotos[30], galleryPhotos[31]],
  academics: [galleryPhotos[17], galleryPhotos[25], galleryPhotos[27], galleryPhotos[28], galleryPhotos[32], galleryPhotos[18]],
  facilities: [galleryPhotos[20], galleryPhotos[12], galleryPhotos[14], galleryPhotos[15], galleryPhotos[21], galleryPhotos[24]],
  admissions: [galleryPhotos[13], galleryPhotos[21], galleryPhotos[16], galleryPhotos[22], galleryPhotos[26], galleryPhotos[33]],
  contact: [galleryPhotos[30], galleryPhotos[20], galleryPhotos[9], galleryPhotos[10]],
  life: [galleryPhotos[1], galleryPhotos[2], galleryPhotos[3], galleryPhotos[8], galleryPhotos[11], galleryPhotos[16]],
};

export const academics = [
  {
    title: 'Foundation Classes',
    range: 'Nursery to Class V',
    text: 'Activity-led learning, reading fluency, numeracy, handwriting, spoken English, and healthy classroom habits.',
  },
  {
    title: 'Middle School',
    range: 'Class VI to VIII',
    text: 'Concept-first teaching in science, mathematics, languages, social studies, computer awareness, and project work.',
  },
  {
    title: 'Senior Preparation',
    range: 'Class IX and above',
    text: 'Structured academic guidance, regular assessments, exam practice, and individual attention for confident progress.',
  },
];

export const facilities = [
  ['Modern Campus', 'A bright, spacious school building designed for focused learning and daily discipline.'],
  ['Sports Court', 'Outdoor play space that supports fitness, teamwork, and healthy competition.'],
  ['Computer Learning', 'Digital awareness and practical computer sessions for age-appropriate technology skills.'],
  ['Library & Reading', 'Reading habits encouraged through books, class activities, and supervised study time.'],
  ['Safe Environment', 'A caring campus culture with attention to student safety, cleanliness, and values.'],
  ['Parent Support', 'Easy communication for admissions, progress discussions, and school updates.'],
];

export const admissionSteps = [
  ['Visit or Call', 'Speak with the school office and confirm availability for the required class.'],
  ['Submit Details', 'Share student information, previous class record, and required documents.'],
  ['School Interaction', 'Meet the school team for guidance, class fit, and admission confirmation.'],
];
