import Link from 'next/link';
import { ArrowRight, Building2, DoorOpen, House, KeyRound, LockKeyhole, Phone, Store } from 'lucide-react';
import { contact } from '@/lib/siteData';
import styles from './TownGuide.module.css';

export const townGuides = {
  'frinton-on-sea': {
    intro: 'Moving into a new home, dealing with a stuck key or struggling to lock a door? Brodley Locksmiths fits new locks and repairs doors throughout Frinton-on-Sea, Kirby Cross and Great Holland.',
    services: [
      { icon: House, question: 'Just picked up the keys?', text: 'Tell us which doors you want to include in the lock change. Remember any separate garage or side entrance.', label: 'Moving home', slug: 'move-in-lock-change-service' },
      { icon: KeyRound, question: 'Is the key sticking?', text: 'Let us know if the key is trapped, turns only part of the way or is difficult to remove. If the door won’t lock, call us first.', label: 'Cylinder replacement', slug: 'euro-cylinder-replacement' },
      { icon: DoorOpen, question: 'Struggling to lift the handle?', text: 'We can check the hinges, the alignment and the locking mechanism to see what is making the door hard to close.', label: 'uPVC door repairs', slug: 'upvc-door-repairs-tendring' },
      { icon: LockKeyhole, question: 'Arranging access for a carer?', text: 'We fit key safes for customers who want a trusted relative or carer to have access. Please keep codes out of enquiry messages.', label: 'Key safe fitting', slug: 'key-safes' }
    ],
    heading: 'Recent lock changes in Frinton-on-Sea',
    eyebrow: 'Local work',
    anchor: 'frinton-lock-changes',
    notes: [
      ['A first home, including the garage', 'A couple buying their first home asked us to change the locks throughout the property. We replaced five euro cylinders in total, including one for the garage.'],
      ['Three new cylinders for a house move', 'At another home in Frinton, we replaced three cylinders for the move. It’s worth counting the doors you use before asking for a quote, as every home is different.'],
      ['A key stuck in the lock', 'On a separate visit we replaced a cylinder after a key became stuck in the lock.']
    ],
    link: '/services/move-in-lock-change-service',
    linkText: 'Plan a lock change for moving day',
    faq: { q: 'Can you include the garage in a Frinton lock change?', a: 'Yes. Mention the garage when you book, along with the number of house doors. We can check what each door needs and include suitable replacements in your quote.' }
  },
  harwich: {
    intro: 'Brodley Locksmiths changes locks, repairs doors and helps with property handovers in Harwich, Dovercourt and Parkeston. For a door that won’t lock, please call first.',
    services: [
      { icon: KeyRound, question: 'Missing a set of keys?', text: 'If you have just moved in or a set of keys hasn’t come back, we can check whether changing the cylinder will give you a fresh set.', label: 'Home lock changes', slug: 'lock-changes' },
      { icon: DoorOpen, question: 'Does your door catch?', text: 'If the key turns with the door open but sticks when it’s shut, we can check how the door sits in its frame.', label: 'Door repairs', slug: 'door-repairs' },
      { icon: Building2, question: 'Between tenancies?', text: 'Arrange a visit between checkout and the next key collection. Tell us which locks need attention and who will meet us.', label: 'Help for landlords', slug: 'locksmith-for-landlords' },
      { icon: Store, question: 'Changing staff keyholders?', text: 'For a shop, office or workshop, list the entrances affected and the times when work would cause the least disruption.', label: 'Business locks', slug: 'locksmith-for-small-businesses' }
    ],
    heading: 'Arranging a property handover in Harwich',
    eyebrow: 'For owners and letting agents',
    anchor: 'harwich-handovers',
    notes: [
      ['Before the visit', 'Tell us the area, the handover date and who can authorise the work. Let us know if access depends on collecting a key from a branch.'],
      ['At the property', 'Flag doors that catch or handles that feel stiff. A key change and a door repair are different jobs, and we can check both during the visit.'],
      ['When the locks are changed', 'Agree who will receive the new keys and how many sets you need. Keep entry codes and key details out of online messages.']
    ],
    link: '/services/locksmith-for-estate-agents',
    linkText: 'Locksmith support for estate agents',
    faq: { q: 'Can I arrange a visit in Harwich from outside the area?', a: 'Yes. Call to agree access with a local keyholder or agent. Please confirm who can approve the work and who should receive any replacement keys.' }
  }
};

export default function TownGuide({ guide }) {
  return (
    <div className={styles.guide}>
      <div className={styles.actions}>
        <a className="btn btn-red big" href={contact.phoneHref}><Phone size={18} aria-hidden="true" /> Call {contact.phoneDisplay}</a>
        <Link className="btn btn-outline big" href="/quote">Request a quote <ArrowRight size={18} aria-hidden="true" /></Link>
      </div>
      <a href={`#${guide.anchor}`} className={styles.jump}>{guide.heading} <ArrowRight size={17} aria-hidden="true" /></a>
      <section aria-labelledby="choose-help">
        <h2 id="choose-help">What do you need help with?</h2>
        <div className={styles.choices}>
          {guide.services.map(({ icon: Icon, question, text, label, slug }) => (
            <Link className={styles.choice} href={`/services/${slug}`} key={slug}>
              <Icon aria-hidden="true" size={28} strokeWidth={1.8} />
              <div>
                <h3>{question}</h3>
                <p>{text}</p>
                <span>{label} <ArrowRight aria-hidden="true" size={17} /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className={styles.notes} id={guide.anchor} aria-labelledby="local-focus">
        <div>
          <p className="eyebrow gold">{guide.eyebrow}</p>
          <h2 id="local-focus">{guide.heading}</h2>
          <Link href={guide.link} className="text-link">{guide.linkText} <ArrowRight aria-hidden="true" size={17} /></Link>
        </div>
        <div>
          {guide.notes.map(([heading, text]) => <article key={heading}><h3>{heading}</h3><p>{text}</p></article>)}
        </div>
      </section>
      <Link href="/real-work-gallery" className="text-link">Browse our work across Tendring <ArrowRight size={17} aria-hidden="true" /></Link>
    </div>
  );
}
