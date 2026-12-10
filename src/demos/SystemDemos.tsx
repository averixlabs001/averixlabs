import { BoltmanDemo, GasFlowDemo, ResourceFlowDemo, RestaurantAIDemo } from './EnterpriseDemos'
import { MyBuddyDemo, RentEasyDemo, StudyAIDemo } from './PlatformDemos'

const demoMeta = [
  { url: 'https://app.boltman.averixlabs.in/billing', tag: 'ENTERPRISE ERP & CRM' },
  { url: 'https://vision.averixlabs.in/live-ops', tag: 'CCTV COMPUTER VISION' },
  { url: 'https://erp.gasflow.averixlabs.in/dispatch', tag: 'LPG DISTRIBUTION ERP' },
  { url: 'https://app.resourceflow.averixlabs.in/capacity', tag: 'CAPACITY ANALYTICS' },
  { url: 'https://console.mybuddy.averixlabs.in/pipeline', tag: 'MICROSERVICES ENGINE' },
  { url: 'https://app.aitution.averixlabs.in/workspace', tag: 'GEMINI AI PIPELINE' },
  { url: 'https://renteasy.averixlabs.in/explore', tag: 'VERIFIED MARKETPLACE' },
]

export function SystemDemo({ index }: { index: number }) {
  const meta = demoMeta[index] || demoMeta[0]
  return (
    <div className="app-window">
      <div className="app-window-bar">
        <div className="app-window-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="app-window-url">{meta.url}</div>
        <span className="demo-tag">{meta.tag}</span>
      </div>
      {index === 0 && <BoltmanDemo />}
      {index === 1 && <RestaurantAIDemo />}
      {index === 2 && <GasFlowDemo />}
      {index === 3 && <ResourceFlowDemo />}
      {index === 4 && <MyBuddyDemo />}
      {index === 5 && <StudyAIDemo />}
      {index === 6 && <RentEasyDemo />}
    </div>
  )
}
