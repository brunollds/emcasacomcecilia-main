import { EventHubPage, getEventHubMetadata } from '@/components/sections/EventHubPage';

// /reveillon: a página fixa do Réveillon (content/home-events.json, hub "reveillon").
const HUB = 'reveillon';

export const revalidate = 300;

export function generateMetadata() {
  return getEventHubMetadata(HUB);
}

export default function ReveillonPage() {
  return <EventHubPage hub={HUB} />;
}
