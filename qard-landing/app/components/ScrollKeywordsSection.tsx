'use client';

import styles from './ScrollKeywordsSection.module.css';

const keywords = [
  {
    label: 'Easy Access',
    description:
      'Know what card to use for every purchase. Recommendations live right in your apple wallet, or in the app.',
  },
  {
    label: 'Smarter Recs',
    description:
      'We use AI to recommend the best card for every purchase.',
  },
  {
    label: 'Card Farm',
    description:
      "more cards = more rewards.",
  },
];

export default function ScrollKeywordsSection() {
  return (
    <section className={styles.container}>
      {keywords.map(({ label, description }) => (
        <div key={label} className={styles.keywordItem}>
          <h2 className={styles.tagline}>{label}</h2>
          <p className={styles.description}>{description}</p>
        </div>
      ))}
    </section>
  );
}
