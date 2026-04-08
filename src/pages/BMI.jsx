import { useMemo, useState } from 'react'

function getBmiCategory(bmi) {
  if (bmi < 18.5) {
    return {
      label: 'Underweight',
      color: 'bg-cyan-400',
      markerColor: '#22d3ee',
      textColor: 'text-cyan-300',
      message: 'Focus on balanced nutrition and strength-building workouts to improve healthy weight.',
    }
  }

  if (bmi < 25) {
    return {
      label: 'Normal',
      color: 'bg-emerald-400',
      markerColor: '#34d399',
      textColor: 'text-emerald-300',
      message: 'Great zone. Keep your routine consistent with progressive training and recovery.',
    }
  }

  if (bmi < 30) {
    return {
      label: 'Overweight',
      color: 'bg-amber-400',
      markerColor: '#fbbf24',
      textColor: 'text-amber-300',
      message: 'A steady mix of cardio, strength training, and nutrition discipline can move this down.',
    }
  }

  return {
    label: 'Obese',
    color: 'bg-red-400',
    markerColor: '#f87171',
    textColor: 'text-red-300',
    message: 'Start with sustainable habits and seek a guided plan to improve long-term health safely.',
  }
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value))
}

function getGaugePoint(progress, radius = 90) {
  const clampedProgress = clamp(progress, 0, 1)
  const angle = 180 + clampedProgress * 180
  const radians = (angle * Math.PI) / 180
  const centerX = 120
  const centerY = 120

  return {
    x: centerX + radius * Math.cos(radians),
    y: centerY + radius * Math.sin(radians),
  }
}

function gaugeArcPath(startProgress, endProgress) {
  const start = getGaugePoint(startProgress)
  const end = getGaugePoint(endProgress)
  return `M ${start.x} ${start.y} A 90 90 0 0 1 ${end.x} ${end.y}`
}

function roundToOneDecimal(value) {
  return (Math.round(value * 10) / 10).toFixed(1)
}

export default function BMI() {
  const [age, setAge] = useState('')
  const [gender, setGender] = useState('Male')
  const [weight, setWeight] = useState('')
  const [height, setHeight] = useState('')
  const [weightUnit, setWeightUnit] = useState('kg')
  const [heightUnit, setHeightUnit] = useState('cm')
  const [bmi, setBmi] = useState(null)
  const [error, setError] = useState('')

  const category = useMemo(() => {
    if (bmi === null) return null
    return getBmiCategory(bmi)
  }, [bmi])

  const indicatorLeft = useMemo(() => {
    if (bmi === null) return 0
    const min = 10
    const max = 40
    return ((clamp(bmi, min, max) - min) / (max - min)) * 100
  }, [bmi])

  const healthyWeightRange = useMemo(() => {
    if (bmi === null) return null
    const heightValue = Number(height)
    if (!heightValue || heightValue <= 0) return null

    const heightInMeters = heightUnit === 'cm' ? heightValue / 100 : heightValue * 0.3048
    const minKg = 18.5 * heightInMeters * heightInMeters
    const maxKg = 25 * heightInMeters * heightInMeters

    if (weightUnit === 'kg') {
      return `${minKg.toFixed(1)} - ${maxKg.toFixed(1)} kg`
    }

    return `${(minKg * 2.20462).toFixed(1)} - ${(maxKg * 2.20462).toFixed(1)} lbs`
  }, [bmi, height, heightUnit, weightUnit])

  const bmiPrime = useMemo(() => {
    if (bmi === null) return null
    return (bmi / 25).toFixed(2)
  }, [bmi])

  const handleCalculate = () => {
    setError('')

    const weightValue = Number(weight)
    const heightValue = Number(height)

    if (!weightValue || !heightValue || weightValue <= 0 || heightValue <= 0) {
      setError('Please enter valid positive values for weight and height.')
      setBmi(null)
      return
    }

    const weightInKg = weightUnit === 'kg' ? weightValue : weightValue * 0.453592
    const heightInMeters = heightUnit === 'cm' ? heightValue / 100 : heightValue * 0.3048

    const calculatedBmi = weightInKg / (heightInMeters * heightInMeters)
    setBmi(Number(calculatedBmi.toFixed(1)))
  }

  const handleWeightUnitChange = (event) => {
    const nextUnit = event.target.value

    if (weight !== '' && !Number.isNaN(Number(weight)) && nextUnit !== weightUnit) {
      const numericWeight = Number(weight)
      const convertedWeight =
        weightUnit === 'kg' && nextUnit === 'lbs'
          ? numericWeight * 2.20462
          : numericWeight / 2.20462
      setWeight(roundToOneDecimal(convertedWeight))
    }

    setWeightUnit(nextUnit)
  }

  const handleHeightUnitChange = (event) => {
    const nextUnit = event.target.value

    if (height !== '' && !Number.isNaN(Number(height)) && nextUnit !== heightUnit) {
      const numericHeight = Number(height)
      const convertedHeight =
        heightUnit === 'cm' && nextUnit === 'ft'
          ? numericHeight / 30.48
          : numericHeight * 30.48
      setHeight(roundToOneDecimal(convertedHeight))
    }

    setHeightUnit(nextUnit)
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(249,115,22,0.18),_transparent_30%),linear-gradient(180deg,_#030712_0%,_#111827_100%)] px-4 py-10 sm:px-6">
      <section className="mx-auto max-w-3xl rounded-[2rem] border border-white/10 bg-gray-950/80 p-8 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur lg:p-10">
        <header className="border-b border-white/10 pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-300">IronFit Tools</p>
          <h1 className="mt-3 text-4xl font-black uppercase tracking-tight text-white">BMI Calculator</h1>
          <p className="mt-3 text-sm leading-7 text-gray-300">Check your body mass index with unit-flexible inputs.</p>
        </header>

        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="age" className="mb-2 block text-sm font-medium text-gray-200">
              Age
            </label>
            <input
              id="age"
              type="number"
              min="0"
              value={age}
              onChange={(event) => setAge(event.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-gray-900 px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-orange-400"
              placeholder="Enter age"
            />
          </div>

          <div>
            <label htmlFor="gender" className="mb-2 block text-sm font-medium text-gray-200">
              Gender
            </label>
            <select
              id="gender"
              value={gender}
              onChange={(event) => setGender(event.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-gray-900 px-4 py-3 text-white outline-none transition focus:border-orange-400"
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          <div>
            <label htmlFor="weight" className="mb-2 block text-sm font-medium text-gray-200">
              Weight
            </label>
            <div className="flex gap-2">
              <input
                id="weight"
                type="number"
                min="0"
                step="0.1"
                value={weight}
                onChange={(event) => setWeight(event.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-gray-900 px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-orange-400"
                placeholder="Enter weight"
              />
              <select
                value={weightUnit}
                onChange={handleWeightUnitChange}
                className="rounded-2xl border border-white/10 bg-gray-900 px-3 py-3 text-white outline-none transition focus:border-orange-400"
              >
                <option value="kg">kg</option>
                <option value="lbs">lbs</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="height" className="mb-2 block text-sm font-medium text-gray-200">
              Height
            </label>
            <div className="flex gap-2">
              <input
                id="height"
                type="number"
                min="0"
                step="0.1"
                value={height}
                onChange={(event) => setHeight(event.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-gray-900 px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-orange-400"
                placeholder="Enter height"
              />
              <select
                value={heightUnit}
                onChange={handleHeightUnitChange}
                className="rounded-2xl border border-white/10 bg-gray-900 px-3 py-3 text-white outline-none transition focus:border-orange-400"
              >
                <option value="cm">cm</option>
                <option value="ft">ft</option>
              </select>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCalculate}
          className="mt-6 w-full rounded-2xl bg-orange-500 px-4 py-3 text-sm font-bold uppercase tracking-[0.2em] text-white transition hover:bg-orange-400"
        >
          Calculate
        </button>

        {error && <p className="mt-4 text-sm text-red-300">{error}</p>}

        {bmi !== null && category && (
          <section className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <p className="text-sm uppercase tracking-[0.2em] text-gray-400">Your Result</p>
            <p className="mt-2 text-5xl font-black text-white">{bmi}</p>
            <p className={`mt-2 text-sm font-semibold uppercase tracking-[0.2em] ${category.textColor}`}>{category.label}</p>
            <p className="mt-3 text-sm leading-7 text-gray-300">{category.message}</p>

            <div className="mt-6">
              <div className="mx-auto max-w-md">
                <svg viewBox="0 0 240 140" className="w-full">
                  <path d={gaugeArcPath(0, 0.25)} stroke="#06b6d4" strokeWidth="12" fill="none" strokeLinecap="round" />
                  <path d={gaugeArcPath(0.25, 0.5)} stroke="#10b981" strokeWidth="12" fill="none" strokeLinecap="round" />
                  <path d={gaugeArcPath(0.5, 0.75)} stroke="#f59e0b" strokeWidth="12" fill="none" strokeLinecap="round" />
                  <path d={gaugeArcPath(0.75, 1)} stroke="#ef4444" strokeWidth="12" fill="none" strokeLinecap="round" />

                  <line
                    x1="120"
                    y1="120"
                    x2={getGaugePoint(indicatorLeft / 100, 72).x}
                    y2={getGaugePoint(indicatorLeft / 100, 72).y}
                    stroke="white"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <circle cx="120" cy="120" r="7" fill="white" />
                  <circle
                    cx={getGaugePoint(indicatorLeft / 100, 72).x}
                    cy={getGaugePoint(indicatorLeft / 100, 72).y}
                    r="5"
                    fill={category.markerColor}
                  />
                </svg>
              </div>

              <div className="mt-2 grid grid-cols-4 text-center text-[11px] uppercase tracking-[0.15em] text-gray-500">
                <span>Under</span>
                <span>Normal</span>
                <span>Over</span>
                <span>Obese</span>
              </div>
            </div>

            <div className="mt-6 space-y-2 rounded-2xl border border-white/10 bg-gray-950/70 p-4 text-sm text-gray-300">
              <p>
                Healthy BMI range: <span className="font-semibold text-white">18.5 - 25</span>
              </p>
              <p>
                Healthy weight range for your height:{' '}
                <span className="font-semibold text-white">{healthyWeightRange || 'N/A'}</span>
              </p>
              <p>
                BMI Prime: <span className="font-semibold text-white">{bmiPrime}</span>
              </p>
            </div>
          </section>
        )}
      </section>
    </main>
  )
}
