import type { TextStats } from '../utils/textTransformers'

type StatsProps = {
  stats: TextStats
}

export const Stats = ({ stats }: StatsProps) => (
  <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
    Символов: <strong>{stats.characters}</strong> (без пробелов:{' '}
    <strong>{stats.charactersNoSpaces}</strong>) | Слов: <strong>{stats.words}</strong> |
    Строк: <strong>{stats.lines}</strong>
  </div>
)
