import useBaseUrl from '@docusaurus/useBaseUrl';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Discover Your Inner Courage',
    image: '/img/discover-your-inner-courage.jpg',
    description: (
      <>
        Courage begins when you believe in yourself. Learn how to face your fears, embrace challenges, and find the strength to move forward even when the path seems difficult.
      </>
    ),
  },
  {
    title: 'Overcome Fear and Challenges',
    image: '/img/overcome-fear-and-challenges.jpg',
    description: (
      <>
        Every challenge is an opportunity to grow stronger. Discover how courage helps you overcome obstacles, build resilience, and turn your fears into stepping stones toward success.
      </>
    ),
  },
  {
    title: 'Inspire Yourself and Others',
    image: '/img/Inspire-Yourself-and-Others.jpg',
    description: (
      <>
        True courage inspires change. Explore motivational stories, powerful lessons, and inspiring ideas that encourage you to believe in yourself and make a positive difference in the world.
      </>
    ),
  },
];

function Feature({title, Svg, image, description}) {
  const imageUrl = useBaseUrl(image || '');

  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        {image ? (
  <img
    src={imageUrl}
    alt={title}
    className={styles.featureSvg}
  />
) : (
  <Svg className={styles.featureSvg} role="img" />
)}
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
