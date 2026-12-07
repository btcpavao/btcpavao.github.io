import { useId, useState } from "react"
import { CheckCircle2, ShieldAlert, XCircle } from "lucide-react"
import type { ScenarioDrill } from "@/bitcoin-core-curriculum-player-en-data"

export function CurriculumScenarioDrill({
  drill,
  solved,
  onSolve,
}: {
  drill: ScenarioDrill
  solved: boolean
  onSolve: (drillId: string) => void
}) {
  const headingId = useId()
  const [selectedId, setSelectedId] = useState<string | null>(() =>
    solved ? drill.options.find((option) => option.correct)?.id ?? null : null
  )
  const selectedOption = drill.options.find((option) => option.id === selectedId) ?? null

  function chooseOption(optionId: string) {
    setSelectedId(optionId)
    const option = drill.options.find((item) => item.id === optionId)
    if (option?.correct) onSolve(drill.id)
  }

  return (
    <section
      className={`course-scenario-drill ${solved ? "is-solved" : ""}`}
      aria-labelledby={headingId}
    >
      <div className="course-scenario-drill__header">
        <p className="course-scenario-drill__eyebrow">
          <ShieldAlert aria-hidden="true" size={15} />
          <span>Red-team scenario · Catch the fatal mistake</span>
        </p>
        {solved && (
          <span className="course-scenario-drill__badge">
            <CheckCircle2 aria-hidden="true" size={15} />
            <span>Solved</span>
          </span>
        )}
      </div>

      <p className="course-scenario-drill__prompt">{drill.prompt}</p>
      <h3 id={headingId} className="course-scenario-drill__question">
        {drill.question}
      </h3>

      <div className="course-scenario-drill__options" role="radiogroup" aria-labelledby={headingId}>
        {drill.options.map((option) => {
          const isSelected = selectedId === option.id
          const stateClass = isSelected
            ? option.correct
              ? "is-correct"
              : "is-wrong"
            : ""
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className={`course-scenario-drill__option ${stateClass}`.trim()}
              onClick={() => chooseOption(option.id)}
            >
              <span>{option.label}</span>
            </button>
          )
        })}
      </div>

      {selectedOption && (
        <div
          className={`course-scenario-drill__feedback ${
            selectedOption.correct ? "is-correct" : "is-wrong"
          }`}
          role="status"
        >
          {selectedOption.correct ? (
            <CheckCircle2 aria-hidden="true" size={18} />
          ) : (
            <XCircle aria-hidden="true" size={18} />
          )}
          <p>{selectedOption.explanation}</p>
        </div>
      )}
    </section>
  )
}
