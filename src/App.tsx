import { Clock } from './components/features/Clock'
import { Calendar } from './components/features/Calendar'
import { SystemClockSettingsButton } from './components/SystemClockSettingsButton'
import { useNetworkTimeOffset } from './hooks/useNetworkTimeOffset'

export default function App() {
  const { offsetMs } = useNetworkTimeOffset()

  return (
    <div
      className="relative flex h-[240px] w-[480px] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] shadow-[0_25px_80px_-20px_rgba(0,0,0,0.65)] backdrop-blur-md"
      style={{ boxShadow: '0 25px 80px -20px rgba(0,0,0,0.65), inset 0 1px 0 0 rgba(255,255,255,0.08)' }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 30% 20%, rgba(56, 189, 248, 0.12), transparent 55%), radial-gradient(ellipse 70% 50% at 85% 80%, rgba(251, 146, 60, 0.08), transparent 50%)',
        }}
      />
      <div className="relative z-10 flex h-full w-full">
        <section className="relative flex h-full w-[240px] shrink-0 items-center justify-center border-r border-white/10 bg-white/[0.02] backdrop-blur-md">
          <SystemClockSettingsButton />
          <Clock offsetMs={offsetMs} />
        </section>
        <section className="flex h-full w-[240px] shrink-0 flex-col justify-center px-4 py-3 backdrop-blur-md">
          <Calendar offsetMs={offsetMs} />
        </section>
      </div>
    </div>
  )
}
