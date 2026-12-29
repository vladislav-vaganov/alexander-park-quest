import { useState } from 'react'
import { Award, Sparkles } from 'lucide-react'
import { riddles } from './riddles'
import type { Gate } from './park'

type Props = { gate: Gate, won: boolean, onWin: () => void }

export function Finale({gate, won, onWin}: Props) {
  const [wrong, setWrong] = useState<number[]>([])
  const puzzle = riddles[gate.id]
  return <section className="finale" aria-label="Финал прогулки">
    <strong>{won ? <Award size={22}/> : <Sparkles size={18}/>}
      {won ? puzzle.badge : 'Финальная загадка'}
    </strong>
    {won ? <div role="status">
      <p>Квест пройден! {puzzle.explanation}</p>
      <a href="#explore">К карте маршрута</a>
    </div> : <>
      <p>{puzzle.question}</p>
      {puzzle.choices.map((choice, i) => <button key={choice} disabled={wrong.includes(i)}
        onClick={() => i === puzzle.correct ? onWin() : setWrong([...wrong, i])}>{choice}</button>)}
      {!!wrong.length && <p role="status">Попробуйте ещё раз. Подсказка есть в истории остановки № {gate.stopIds.indexOf(puzzle.clues[0]) + 1}.</p>}
    </>}
  </section>
}
