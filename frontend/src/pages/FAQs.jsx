
import { useEffect, useState } from 'react'

function FAQs({ onBack }) {
  const [faqs, setFaqs] = useState([])
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const role = localStorage.getItem('role')

  useEffect(() => {
    fetchFAQs()
  }, [])

  const fetchFAQs = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch(
        'http://https://sixth-kick-continuity-consecutive.trycloudflare.com/api/faqs/',
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('access')}`,
          },
        }
      )

      const data = await response.json()

      if (response.ok) {
        setFaqs(data)
      } else {
        setError('Unable to load FAQs')
      }
    } catch (error) {
      setError('Server connection failed')
    } finally {
      setLoading(false)
    }
  }

  const handleAddFAQ = async (e) => {
    e.preventDefault()
    setMessage('')
    setError('')

    try {
      const response = await fetch(
        'http://https://sixth-kick-continuity-consecutive.trycloudflare.com/api/faqs/',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('access')}`,
          },
          body: JSON.stringify({
            question: question,
            answer: answer,
          }),
        }
      )

      const data = await response.json()

      if (response.ok) {
        setMessage('FAQ added successfully!')
        setQuestion('')
        setAnswer('')
        fetchFAQs()
      } else {
        setError('Unable to add FAQ. Please check your details.')
      }
    } catch (error) {
      setError('Server connection failed')
    }
  }

  return (
  <div className="min-h-screen bg-gray-100 p-8">

    <button
      onClick={onBack}
      className="bg-gray-700 text-white px-5 py-2 rounded-lg mb-6 hover:bg-gray-800"
    >
      Back to Dashboard
    </button>

    <h1 className="text-3xl font-bold text-blue-600 mb-6">
      Frequently Asked Questions
    </h1>

      {loading && <p>Loading FAQs...</p>}

      {error && (
        <p className="text-red-600 mb-4">{error}</p>
      )}

      {message && (
        <p className="text-green-600 mb-4">{message}</p>
      )}

      {!loading && faqs.length === 0 && (
        <p className="text-gray-600">No FAQs available.</p>
      )}

      <div className="space-y-4 max-w-3xl">
        {faqs.map((faq) => (
          <div
            key={faq.id}
            className="bg-white p-5 rounded-xl shadow"
          >
            <h2 className="text-lg font-bold text-gray-800 mb-2">
              {faq.question}
            </h2>

            <p className="text-gray-600">
              {faq.answer}
            </p>
          </div>
        ))}
      </div>

      {role === 'Admin' && (
        <div className="bg-white p-6 rounded-xl shadow max-w-3xl mt-8">

          <h2 className="text-xl font-bold mb-5">
            Add New FAQ
          </h2>

          <form onSubmit={handleAddFAQ}>

            <label className="block font-medium mb-2">
              Question
            </label>

            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="w-full border rounded-lg p-3 mb-4"
              placeholder="Enter question"
              required
            />

            <label className="block font-medium mb-2">
              Answer
            </label>

            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="w-full border rounded-lg p-3 mb-4"
              rows="4"
              placeholder="Enter answer"
              required
            />

            <button
              type="submit"
              className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
            >
              Add FAQ
            </button>

          </form>
        </div>
      )}

    </div>
  )
}

export default FAQs
