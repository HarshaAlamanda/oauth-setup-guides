import GuidePageClient from './GuidePageClient';

const GUIDE_SLUGS = [
  'github', 'airtable', 'linear', 'discord', 'asana',
  'slack', 'notion', 'hubspot', 'dropbox', 'microsoft',
  'figma', 'twitter', 'linkedin', 'salesforce', 'stripe',
  'zoom', 'google',
];

export function generateStaticParams() {
  return GUIDE_SLUGS.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export default function GuidePage() {
  return <GuidePageClient />;
}
