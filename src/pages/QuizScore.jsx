import { useState } from 'react'
import SEOHead from '../components/ui/SEOHead'
import SectionWrapper from '../components/ui/SectionWrapper'
import Card from '../components/ui/Card'
import { WhatsAppButton as WABtn } from '../components/ui/WhatsAppCTA'
import { whatsappUrl } from '../constants/site'

const QuizScore = () => {
  const [currentStep, setCurrentStep] = useState(1)
  const [answers, setAnswers] = useState({
    age: null,
    park: null,
    paint: null,
    wash: null,
    goal: null
  })
  const [score, setScore] = useState(null)
  const [grade, setGrade] = useState(null)
  const [recommendations, setRecommendations] = useState([])

  const SCORING = {
    age: { new: 0, '1to3': -5, '3to6': -15, '6plus': -25 },
    park: { garage: 0, shade: -5, open: -15, road: -12 },
    paint: { perfect: 0, minor: -10, chips: -20, dull: -18 },
    wash: { pro: 0, self: -8, hand: -12, auto: -15 },
    goal: { resale: 0, looks: 0, lowmaint: 0, protect: 0 }
  }

  const GRADES = {
    '80-100': {
      headline: 'Your car is in excellent shape',
      summary: 'You\'re already doing most things right. A strategic protection layer is the only thing standing between your paint and Pune\'s sun, monsoon, and traffic.'
    },
    '60-79': {
      headline: 'Good condition, real risk ahead',
      summary: 'Your car looks presentable but has clear vulnerabilities — particularly around parking exposure and wash habits. One bad monsoon season can accelerate years of damage in weeks.'
    },
    '40-59': {
      headline: 'Your paint needs attention now',
      summary: 'The current state of your paint is eating into your car\'s resale value every day. Most of this is fully reversible with the right correction and protection sequence.'
    },
    '0-39': {
      headline: 'Significant damage — act before it compounds',
      summary: 'Your paint has accumulated meaningful damage that will cost more to fix the longer you wait. The correct sequence of correction + protection now will stop the decline and restore real value.'
    }
  }

  const RECOMMENDATION_RULES = [
    {
      condition: (a) => a.paint === 'chips' || a.paint === 'dull',
      priority: 'CRITICAL',
      title: 'Paint correction first',
      body: 'Before any coating, a machine polish is essential to remove oxidation and deep scratches. Skipping this seals the damage under the coating permanently.'
    },
    {
      condition: (a) => a.wash === 'auto',
      priority: 'CRITICAL',
      title: 'Stop automated brush washes immediately',
      body: 'Automated rollovers introduce thousands of micro-scratches per visit — often more damage than 3 months of normal driving. Switch to hand wash or waterless.'
    },
    {
      condition: (a) => a.park === 'open' || a.park === 'road',
      priority: 'HIGH',
      title: 'Ceramic coating is non-negotiable for your situation',
      body: 'Open parking means daily UV bombardment and acid rain exposure. A professional ceramic coat cuts cleaning time by 60% and shields against UV oxidation for 3-5 years.'
    },
    {
      condition: (a) => a.age === 'new' || a.age === '1to3',
      priority: 'HIGH',
      title: 'PPF on high-impact zones now',
      body: 'Front bumper, hood leading edge, and door edges take 80% of all road debris damage. Applying PPF early preserves the original paint — your highest-value asset at resale.'
    },
    {
      condition: (a) => a.goal === 'resale',
      priority: 'HIGH',
      title: 'Document your protection investment',
      body: 'Cars with a visible service and protection history sell 8-12% higher in India\'s used car market. Request a Carmica condition report after your service — it\'s a tangible asset at sale time.'
    },
    {
      condition: (a) => a.paint === 'minor' && a.wash !== 'auto',
      priority: 'HIGH',
      title: 'Single-stage paint decontamination',
      body: 'Swirl marks from hand washing are fixable with a light compound and finishing polish. No full correction needed — a targeted session will restore the depth and gloss.'
    },
    {
      condition: (a) => a.goal === 'lowmaint',
      priority: 'MAINTAIN',
      title: 'Graphene coating for your lifestyle',
      body: 'A graphene-based coating repels dust and water so aggressively that a weekly wipe-down replaces full washes. Best long-term choice for minimal-effort owners.'
    }
  ]

  const calculateScore = (ans) => {
    let s = 100
    for (const [key, value] of Object.entries(ans)) {
      if (value && SCORING[key][value] !== undefined) {
        s += SCORING[key][value]
      }
    }
    return Math.max(10, Math.min(100, s))
  }

  const getGrade = (s) => {
    if (s >= 80) return GRADES['80-100']
    if (s >= 60) return GRADES['60-79']
    if (s >= 40) return GRADES['40-59']
    return GRADES['0-39']
  }

  const getRecommendations = (ans) => {
    const recs = RECOMMENDATION_RULES.filter(r => r.condition(ans)).slice(0, 3)
    return recs.length > 0 ? recs : [
      {
        priority: 'MAINTAIN',
        title: 'You\'re in great shape — protect the lead',
        body: 'Your car scores high. Annual maintenance detailing and a fresh ceramic topcoat every 18 months will hold this standard indefinitely.'
      }
    ]
  }

  const handleOptionClick = (value) => {
    const stepKey = ['age', 'park', 'paint', 'wash', 'goal'][currentStep - 1]
    setAnswers(prev => ({ ...prev, [stepKey]: value }))
  }

  const handleNext = () => {
    if (currentStep === 5) {
      handleShowResults()
    } else {
      setCurrentStep(prev => prev + 1)
    }
  }

  const handleBack = () => {
    setCurrentStep(prev => Math.max(1, prev - 1))
  }

  const handleShowResults = () => {
    const finalScore = calculateScore(answers)
    const finalGrade = getGrade(finalScore)
    const recs = getRecommendations(answers)

    setScore(finalScore)
    setGrade(finalGrade)
    setRecommendations(recs)

    fetch('/api/leads/score', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        age: answers.age,
        park: answers.park,
        paint: answers.paint,
        wash: answers.wash,
        goal: answers.goal,
        score: finalScore,
        timestamp: new Date().toISOString()
      })
    }).catch(() => {})
  }

  const handleRetake = () => {
    setCurrentStep(1)
    setAnswers({ age: null, park: null, paint: null, wash: null, goal: null })
    setScore(null)
    setGrade(null)
    setRecommendations([])
  }

  const stepKey = ['age', 'park', 'paint', 'wash', 'goal'][currentStep - 1]
  const currentAnswer = answers[stepKey]
  const progress = (currentStep / 5) * 100

  // Result screen
  if (score !== null) {
    const whatsappMsg = `Hi Carmica! I just completed the Car Paint Health Score quiz. I scored ${score}/100. I'd like to book my free paint inspection.`
    const whatsappLink = whatsappUrl(whatsappMsg)

    const getRecPriority = (priority) => {
      switch(priority) {
        case 'CRITICAL': return 'text-alert'
        case 'HIGH': return 'text-accent-gold'
        default: return 'text-text-secondary'
      }
    }

    return (
      <>
        <SEOHead
          title="Your Car Paint Health Score"
          description="Get your car's paint health score and personalized recommendations for protection."
          noindex={true}
        />
        <SectionWrapper className="bg-bg-surface">
          <div className="max-w-3xl">
            <p className="font-mono text-xs text-accent-gold uppercase tracking-[0.3em] mb-4">Quiz Result</p>
            <h1 className="font-display font-light text-h1 text-text-primary mb-6">
              {grade.headline}
            </h1>
            <p className="text-text-secondary leading-relaxed mb-12">
              {grade.summary}
            </p>

            {/* Score Ring */}
            <div className="flex justify-center mb-12">
              <div className="relative w-48 h-48">
                <svg className="w-full h-full" viewBox="0 0 200 200">
                  <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(201, 168, 76, 0.15)" strokeWidth="2" />
                  <circle
                    cx="100"
                    cy="100"
                    r="90"
                    fill="none"
                    stroke="#C9A84C"
                    strokeWidth="2"
                    strokeDasharray="565"
                    strokeDashoffset={565 * (1 - score / 100)}
                    strokeLinecap="round"
                    style={{
                      transition: 'stroke-dashoffset 0.8s ease',
                      transform: 'rotate(-90deg)',
                      transformOrigin: '100px 100px'
                    }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="font-display text-5xl font-light text-accent-gold">{score}</div>
                  <div className="font-mono text-xs text-text-muted uppercase tracking-[0.2em] mt-1">/100</div>
                </div>
              </div>
            </div>

            {/* Recommendations */}
            {recommendations.length > 0 && (
              <div className="mb-12">
                <h2 className="font-display font-light text-h2 text-text-primary mb-2">
                  What to do next
                </h2>
                <div className="w-12 h-px bg-accent-gold mt-4 mb-8" />
                <div className="space-y-4">
                  {recommendations.map((rec, idx) => (
                    <Card key={idx} className="p-6">
                      <p className="font-mono text-xs text-accent-gold uppercase tracking-[0.2em] mb-2">
                        {rec.priority}
                      </p>
                      <h3 className="font-display font-semibold text-lg text-text-primary mb-2">{rec.title}</h3>
                      <p className="text-sm text-text-secondary leading-relaxed">{rec.body}</p>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* CTA */}
            <div className="mb-12">
              <WABtn text={whatsappMsg}>
                Book your free gloss inspection
              </WABtn>
            </div>

            {/* Retake */}
            <button
              onClick={handleRetake}
              className="w-full card p-4 text-center text-sm font-medium text-accent-gold hover:border-gold-hover transition-colors"
            >
              Retake quiz
            </button>
          </div>
        </SectionWrapper>
      </>
    )
  }

  // Quiz screen
  const questions = [
    {
      question: 'How old is your car?',
      options: [
        { label: 'Under 1 year', value: 'new' },
        { label: '1–3 years', value: '1to3' },
        { label: '3–6 years', value: '3to6' },
        { label: '6+ years', value: '6plus' }
      ]
    },
    {
      question: 'Where do you primarily park?',
      options: [
        { label: 'Covered garage', value: 'garage' },
        { label: 'Under shade/cover', value: 'shade' },
        { label: 'Open parking', value: 'open' },
        { label: 'Roadside/basement', value: 'road' }
      ]
    },
    {
      question: 'What does your car\'s paint look like right now?',
      options: [
        { label: 'Showroom perfect', value: 'perfect' },
        { label: 'Minor swirl marks', value: 'minor' },
        { label: 'Stone chips and scratches', value: 'chips' },
        { label: 'Dull/faded', value: 'dull' }
      ]
    },
    {
      question: 'How do you currently wash your car?',
      options: [
        { label: 'Professional detailing', value: 'pro' },
        { label: 'Automated car wash', value: 'auto' },
        { label: 'Street hand wash', value: 'hand' },
        { label: 'DIY at home', value: 'self' }
      ]
    },
    {
      question: 'What matters most to you about your car?',
      options: [
        { label: 'Resale value', value: 'resale' },
        { label: 'Always looks sharp', value: 'looks' },
        { label: 'Low maintenance', value: 'lowmaint' },
        { label: 'Maximum protection', value: 'protect' }
      ]
    }
  ]

  const currentQuestion = questions[currentStep - 1]

  return (
    <>
      <SEOHead
        title="Car Paint Health Score Quiz"
        description="Find out how well your car's paint is protected. Get personalized recommendations in 2 minutes."
        noindex={true}
      />
      <SectionWrapper className="bg-bg-surface">
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-accent-gold uppercase tracking-[0.3em] mb-4">Quiz</p>
          <h1 className="font-display font-light text-h1 text-text-primary mb-6">
            Car Paint Health Score
          </h1>
          <p className="text-text-secondary leading-relaxed mb-12">
            Answer 5 quick questions and get a personalized assessment of your car's paint protection in 2 minutes.
          </p>

          {/* Progress Bar */}
          <div className="mb-12">
            <div className="flex justify-between mb-2">
              <span className="font-mono text-xs text-text-muted">Step {currentStep} of 5</span>
              <span className="font-mono text-xs text-text-muted">{Math.round(progress)}%</span>
            </div>
            <div className="h-1 bg-gold-subtle rounded-full overflow-hidden">
              <div
                className="h-full bg-accent-gold transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Question */}
          <div className="mb-12">
            <h2 className="font-display font-light text-h2 text-text-primary mb-8">
              {currentQuestion.question}
            </h2>
            <div className="space-y-3">
              {currentQuestion.options.map(opt => (
                <button
                  key={opt.value}
                  onClick={() => handleOptionClick(opt.value)}
                  className={`w-full card p-4 text-left text-sm font-body transition-all ${
                    currentAnswer === opt.value
                      ? 'border-accent-gold bg-gold-subtle'
                      : 'hover:border-gold-hover'
                  }`}
                >
                  <span className={currentAnswer === opt.value ? 'text-accent-gold font-medium' : 'text-text-secondary'}>
                    {opt.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex gap-4">
            {currentStep > 1 && (
              <button
                onClick={handleBack}
                className="card px-6 py-3 text-sm font-medium text-accent-gold hover:border-gold-hover transition-colors flex-1"
              >
                ← Back
              </button>
            )}
            <button
              onClick={handleNext}
              disabled={!currentAnswer}
              className={`flex-1 px-6 py-3 rounded-card text-sm font-medium transition-colors ${
                currentAnswer
                  ? 'bg-accent-gold text-bg-primary hover:shadow-gold'
                  : 'bg-text-muted text-bg-primary cursor-not-allowed opacity-50'
              }`}
            >
              {currentStep === 5 ? 'See Results' : 'Next'}
            </button>
          </div>
        </div>
      </SectionWrapper>
    </>
  )
}

export default QuizScore
