import { useEffect, useMemo, useState } from 'react'
import {
  FiArrowDown,
  FiCopy,
  FiLoader,
  FiRefreshCcw,
  FiShare2,
  FiType,
} from 'react-icons/fi'
import { ActionButtons, type ActionButtonItem } from './components/ActionButtons'
import { Stats } from './components/Stats'
import { TextArea } from './components/TextArea'
import { copyToClipboard } from './utils/clipboard'
import {
  cyrillicToLatin,
  getTextStats,
  latinToCyrillic,
  removeExtraSpaces,
  toLowerCase,
  toTitleCase,
  toUpperCase,
} from './utils/textTransformers'

type AppState = {
  inputText: string
  outputText: string
  lastOperation: string | null
}

type ToastType = 'success' | 'warning'

type Toast = {
  message: string
  type: ToastType
}

const initialState: AppState = {
  inputText: '',
  outputText: '',
  lastOperation: null,
}

function App() {
  const [state, setState] = useState<AppState>(initialState)
  const [toast, setToast] = useState<Toast | null>(null)

  const stats = useMemo(() => getTextStats(state.inputText), [state.inputText])

  const showToast = (message: string, type: ToastType = 'success') => {
    setToast({ message, type })
  }

  useEffect(() => {
    if (!toast) {
      return
    }
    const timer = window.setTimeout(() => setToast(null), 2000)
    return () => window.clearTimeout(timer)
  }, [toast])

  const applyTransformation = async (label: string, transformer: (text: string) => string) => {
    const outputText = transformer(state.inputText)
    setState((previous) => ({
      ...previous,
      outputText,
      lastOperation: label,
    }))

    const copied = await copyToClipboard(outputText)
    showToast(copied ? 'Скопировано!' : 'Автокопирование недоступно. Используйте кнопку "Копировать".', copied ? 'success' : 'warning')
  }

  const handleCopyResult = async () => {
    const copied = await copyToClipboard(state.outputText)
    showToast(copied ? 'Результат скопирован!' : 'Не удалось скопировать результат.', copied ? 'success' : 'warning')
  }

  const handleShare = async () => {
    if (!state.outputText) {
      showToast('Сначала получите результат преобразования.', 'warning')
      return
    }

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Конвертер текста',
          text: state.outputText,
        })
        showToast('Текст отправлен в меню "Поделиться".')
        return
      } catch {
        // Fallback to copy if user dismissed or API failed.
      }
    }

    await handleCopyResult()
  }

  const actions: ActionButtonItem[] = [
    { id: 'uppercase', label: 'UPPERCASE', icon: FiType, onClick: () => applyTransformation('UPPERCASE', toUpperCase) },
    { id: 'lowercase', label: 'lowercase', icon: FiType, onClick: () => applyTransformation('lowercase', toLowerCase) },
    { id: 'titlecase', label: 'Заглавные Первые Буквы', icon: FiType, onClick: () => applyTransformation('Title Case', toTitleCase) },
    { id: 'cyr-lat', label: 'Кириллица → Латиница', icon: FiArrowDown, onClick: () => applyTransformation('Кириллица → Латиница', cyrillicToLatin) },
    { id: 'lat-cyr', label: 'Латиница → Кириллица', icon: FiArrowDown, onClick: () => applyTransformation('Латиница → Кириллица', latinToCyrillic) },
    { id: 'spaces', label: 'Удалить лишние пробелы', icon: FiLoader, onClick: () => applyTransformation('Удалить лишние пробелы', removeExtraSpaces) },
  ]

  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-4 py-6 sm:px-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <header className="mb-5">
          <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
            Конвертер текста "Все в одном"
          </h1>
        </header>

        <div className="space-y-4">
          <TextArea
            id="input-text"
            label="Исходный текст"
            value={state.inputText}
            placeholder="Введите или вставьте текст..."
            onChange={(inputText) => setState((previous) => ({ ...previous, inputText }))}
          />

          <Stats stats={stats} />

          <ActionButtons actions={actions} />

          <TextArea
            id="output-text"
            label="Результат"
            value={state.outputText}
            placeholder="Здесь появится результат..."
            readOnly
          />
        </div>

        <footer className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopyResult}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            <FiCopy className="h-4 w-4" />
            Копировать
          </button>
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition hover:bg-slate-100"
          >
            <FiShare2 className="h-4 w-4" />
            Поделиться
          </button>
          <button
            type="button"
            onClick={() => setState(initialState)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition hover:bg-slate-100"
          >
            <FiRefreshCcw className="h-4 w-4" />
            Очистить
          </button>
          {state.lastOperation ? (
            <span className="text-sm text-slate-500">Последняя операция: {state.lastOperation}</span>
          ) : null}
        </footer>
      </section>

      {toast ? (
        <div
          className={`pointer-events-none fixed right-4 top-4 rounded-lg px-4 py-2 text-sm font-medium text-white shadow-lg ${
            toast.type === 'success' ? 'bg-emerald-600' : 'bg-amber-600'
          }`}
        >
          {toast.message}
        </div>
      ) : null}
    </main>
  )
}

export default App
