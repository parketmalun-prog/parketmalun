import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAdmin } from '../context'
import { NAMES, clock, dayKey, longDay, weekday } from '../lib/when'

/** The hours worth one tap. Anything else goes in the field next to them. */
const HOURS = ['09:00', '12:00', '15:00', '18:00']

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate())

/** `day` at the hour and minute `time` carries. */
function at(day: Date, time: string): number {
  const [h, m] = time.split(':').map(Number)
  return new Date(day.getFullYear(), day.getMonth(), day.getDate(), h || 0, m || 0).getTime()
}

/**
 * Pick a day off a real calendar and an hour off a short list. Days that
 * already have an article carry a gold dot, so two never land together by
 * accident.
 */
export function WhenPicker({
  value,
  onChange,
  taken,
}: {
  value: number
  onChange: (ts: number) => void
  /** `dayKey` of every day that already has an article */
  taken: Set<string>
}) {
  const { t, lang } = useAdmin()
  const chosen = new Date(value)
  const [shown, setShown] = useState(() => new Date(chosen.getFullYear(), chosen.getMonth(), 1))
  const today = startOfDay(new Date())
  const names = NAMES[lang]

  const first = weekday(shown)
  const count = new Date(shown.getFullYear(), shown.getMonth() + 1, 0).getDate()
  const days = Array.from({ length: count }, (_, i) => new Date(shown.getFullYear(), shown.getMonth(), i + 1))
  const month = names.months[shown.getMonth()]
  const isPastMonth = shown <= today

  const move = (by: number) => setShown(new Date(shown.getFullYear(), shown.getMonth() + by, 1))
  const time = clock(value)

  return (
    <div className="space-y-4">
      <div>
        <div className="flex items-center justify-between pb-2">
          <button
            type="button"
            onClick={() => move(-1)}
            disabled={isPastMonth}
            aria-label={t.editor.prevMonth}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-espresso transition-colors hover:bg-sand-light disabled:opacity-25"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <p className="text-sm font-semibold text-espresso first-letter:uppercase" aria-live="polite">
            {month} {shown.getFullYear()}
          </p>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label={t.editor.nextMonth}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-espresso transition-colors hover:bg-sand-light"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1" role="group" aria-label={`${month} ${shown.getFullYear()}`}>
          {names.short.map((letter, i) => (
            <span key={i} aria-hidden className="pb-1 text-center text-[11px] font-semibold text-taupe">
              {letter}
            </span>
          ))}
          {days.map((day, i) => {
            const past = day < today
            const selected = dayKey(day) === dayKey(chosen)
            return (
              <button
                key={day.getDate()}
                type="button"
                disabled={past}
                onClick={() => onChange(at(day, time))}
                aria-pressed={selected}
                aria-label={longDay(day.getTime(), lang)}
                style={i === 0 ? { gridColumnStart: first + 1 } : undefined}
                className={cn(
                  'tnum relative flex aspect-square items-center justify-center rounded-lg text-sm font-medium transition-colors',
                  selected
                    ? 'bg-espresso text-cream'
                    : past
                      ? 'text-taupe/40'
                      : 'text-espresso hover:bg-sand-light',
                )}
              >
                {day.getDate()}
                {taken.has(dayKey(day)) ? (
                  <span
                    aria-hidden
                    className={cn(
                      'absolute bottom-1 h-1 w-1 rounded-full',
                      selected ? 'bg-gold-bright' : 'bg-gold-deep',
                    )}
                  />
                ) : null}
              </button>
            )
          })}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-1.5">
        {HOURS.map((hour) => (
          <button
            key={hour}
            type="button"
            onClick={() => onChange(at(chosen, hour))}
            aria-pressed={time === hour}
            className={cn(
              'tnum rounded-lg border py-2 text-[13px] font-semibold transition-colors',
              time === hour
                ? 'border-espresso bg-espresso text-cream'
                : 'border-line text-espresso hover:border-espresso/35 hover:bg-sand-light',
            )}
          >
            {hour}
          </button>
        ))}
      </div>
      <label className="flex items-center justify-between gap-3 text-[13px] text-taupe">
        {t.editor.otherTime}
        <input
          type="time"
          value={time}
          onChange={(e) => e.target.value && onChange(at(chosen, e.target.value))}
          className="tnum rounded-lg border border-line bg-paper px-3 py-2 text-sm text-ink focus:border-gold focus:outline-none"
        />
      </label>
    </div>
  )
}
