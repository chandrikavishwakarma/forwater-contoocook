import PageIntro from '../components/PageIntro';
import ResourceCard from '../components/ResourceCard';

const guides = [
  [
    'Low or no water pressure?',
    'Understand common causes of pressure loss and when it is time to call for service.',
    'https://www.forwater.com/no-water-or-pressure',
  ],
  [
    'Is your submersible pump healthy?',
    'Learn about the pump system that brings water from your well into your home.',
    'https://www.forwater.com/',
  ],
  [
    'Artesian or dug well?',
    'Explore the differences in well construction and water quality.',
    'https://www.forwater.com/',
  ],
  [
    'Getting your drill site ready',
    'Prepare your property for a well drilling project.',
    'https://www.forwater.com/',
  ],
];

export default function Resources() {
  return (
    <>
      <PageIntro
        kicker="Helpful information"
        title={
          <>
            A little knowledge
            <br />
            <em>goes a long way.</em>
          </>
        }
        copy="A few practical guides to help you understand your well and know what to check when water pressure changes."
      />

      <section className="section-pad resource-grid">
        {guides.map(([title, description, url], index) => (
          <ResourceCard
            key={title}
            index={index}
            title={title}
            description={description}
            url={url}
          />
        ))}
      </section>
    </>
  );
}
