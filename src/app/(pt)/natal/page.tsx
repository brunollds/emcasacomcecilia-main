import { EventHubPage, getEventHubMetadata } from '@/components/sections/EventHubPage';

// /natal: a página fixa do Natal (content/home-events.json, hub "natal").
const HUB = 'natal';

export const revalidate = 300;

export function generateMetadata() {
  return getEventHubMetadata(HUB);
}

export default function NatalPage() {
  return <EventHubPage hub={HUB} />;
}
