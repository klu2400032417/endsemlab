import { useState } from 'react'

export default function StudentForm() {
  const [step, setStep] = useState(0)
  const [data, setData] = useState({ name: '', email: '', roll: '', course: '', year: '' })

  const steps = ['Basic Info', 'Course Details', 'Review & Submit']

  function handleChange(e) {
    const { name, value } = e.target
    setData((s) => ({ ...s, [name]: value }))
  }

  function validateStep(current = step) {
    if (current === 0) return data.name.trim() && data.email.trim() && data.roll.trim()
    if (current === 1) return data.course.trim() && data.year.trim()
    return true
  }

  function next() {
    if (!validateStep()) return alert('Please complete required fields for this step')
    setStep((s) => Math.min(s + 1, steps.length - 1))
  }

  function back() {
    setStep((s) => Math.max(s - 1, 0))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validateStep()) return alert('Please complete required fields')
    // For now, just log the data. In a real app, POST to server here.
    console.log('Submitted student:', data)
    alert('Student submitted — check console for data')
    // optionally reset
    setData({ name: '', email: '', roll: '', course: '', year: '' })
    setStep(0)
  }

  return (
    <div className="form-container">
      <div className="form-header">
        <div className="progress">Step {step + 1} of {steps.length}: {steps[step]}</div>
      </div>

      <form onSubmit={handleSubmit} className="form-body">
        {step === 0 && (
          <div className="form-step">
            <label>
              Name*
              <input name="name" value={data.name} onChange={handleChange} placeholder="Full name" />
            </label>
            <label>
              Email*
              <input name="email" value={data.email} onChange={handleChange} placeholder="email@example.com" />
            </label>
            <label>
              Roll No.*
              <input name="roll" value={data.roll} onChange={handleChange} placeholder="Roll number" />
            </label>
          </div>
        )}

        {step === 1 && (
          <div className="form-step">
            <label>
              Course*
              <input name="course" value={data.course} onChange={handleChange} placeholder="e.g. B.Sc Computer Science" />
            </label>
            <label>
              Year*
              <input name="year" value={data.year} onChange={handleChange} placeholder="e.g. 2" />
            </label>
          </div>
        )}

        {step === 2 && (
          <div className="form-step review">
            <h3>Review details</h3>
            <div><strong>Name:</strong> {data.name  || '—'}</div>
            <div><strong>Email:</strong> {data.email  || '—'}</div>
            <div><strong>Roll No:</strong> {data.roll  || '—'}</div>
            <div><strong>Course:</strong> {data.course  || '—'}</div>
            <div><strong>Year:</strong> {data.year || '—'}</div>
          </div>
        )}

        <div className="form-actions">
          <button type="button" className="btn" onClick={back} disabled={step === 0}>Back</button>
          {step < steps.length - 1 ? (
            <button type="button" className="btn btn-primary" onClick={next}>Next</button>
          ) : (
            <button type="submit" className="btn btn-primary">Submit</button>
          )}
        </div>
      </form>
    </div>
  )
}