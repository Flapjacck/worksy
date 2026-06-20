
type Tab = 'disputes' | 'verification' | 'payments'

type Props = {
  activeTab: Tab
  onTabChange: (tab: Tab) => void
}

const TABS: { id: Tab; label: string }[] = [
  { id: 'disputes', label: 'Disputes' },
  { id: 'verification', label: 'Verification' },
  { id: 'payments', label: 'Payments' },
]

export function AdminTabs({ activeTab, onTabChange }: Props) {
  return (
    <div className="mb-6 flex gap-1 rounded-lg border border-worksy-border p-1" role="tablist">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={activeTab === tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`flex-1 rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
            activeTab === tab.id
              ? 'bg-worksy-red text-white'
              : 'text-worksy-muted hover:text-worksy-ink'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}

export type { Tab as AdminTab }
