import type { IconType } from 'react-icons'

export type ActionButtonItem = {
  id: string
  label: string
  icon: IconType
  onClick: () => void
}

type ActionButtonsProps = {
  actions: ActionButtonItem[]
}

export const ActionButtons = ({ actions }: ActionButtonsProps) => (
  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
    {actions.map(({ id, label, icon: Icon, onClick }) => (
      <button
        key={id}
        type="button"
        onClick={onClick}
        className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-800 transition hover:bg-slate-100 active:scale-[0.99]"
      >
        <Icon className="h-4 w-4" />
        <span>{label}</span>
      </button>
    ))}
  </div>
)
