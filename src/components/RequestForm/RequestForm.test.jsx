import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import RequestForm from './RequestForm'

describe('RequestForm', () => {
  beforeEach(() => {
    global.fetch = jest.fn()
    jest.spyOn(window, 'alert').mockImplementation(() => {})
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })

  test('requires smart captcha before submit', async () => {
    render(<RequestForm />)

    fireEvent.change(screen.getByLabelText(/как к вам обращаться/i), {
      target: { value: 'Иван' },
    })
    fireEvent.change(screen.getByLabelText(/электронная почта/i), {
      target: { value: 'ivan@example.com' },
    })
    fireEvent.click(screen.getByRole('button', { name: /оставить заявку/i }))

    expect(global.fetch).not.toHaveBeenCalled()
    expect(await screen.findByText(/подтвердите, что вы не робот/i)).toBeInTheDocument()
  })

  test('sends smart captcha token with lead payload', async () => {
    global.fetch.mockResolvedValue({ ok: true, status: 200 })

    render(<RequestForm sourceLabel="Тестовая форма" />)

    fireEvent.change(screen.getByLabelText(/как к вам обращаться/i), {
      target: { value: 'Иван' },
    })
    fireEvent.change(screen.getByLabelText(/электронная почта/i), {
      target: { value: 'ivan@example.com' },
    })
    fireEvent.click(screen.getByTestId('smart-captcha-mock'))
    fireEvent.click(screen.getByRole('button', { name: /оставить заявку/i }))

    await waitFor(() => expect(global.fetch).toHaveBeenCalledTimes(1))

    const [url, options] = global.fetch.mock.calls[0]
    const payload = JSON.parse(options.body)

    expect(url).toBe('/api/leads')
    expect(payload.smartCaptchaToken).toBe('mock-smart-captcha-token')
    expect(payload.sourceLabel).toBe('Тестовая форма')
  })

  test('sends selected project direction with lead payload', async () => {
    global.fetch.mockResolvedValue({ ok: true, status: 200 })

    render(
      <RequestForm
        sourceLabel="Веб-разработка"
        selectedProjectDirection="Веб-разработка"
      />
    )

    fireEvent.change(screen.getByLabelText(/как к вам обращаться/i), {
      target: { value: 'Иван' },
    })
    fireEvent.change(screen.getByLabelText(/электронная почта/i), {
      target: { value: 'ivan@example.com' },
    })
    fireEvent.click(screen.getByTestId('smart-captcha-mock'))
    fireEvent.click(screen.getByRole('button', { name: /оставить заявку/i }))

    await waitFor(() => expect(global.fetch).toHaveBeenCalledTimes(1))

    const [, options] = global.fetch.mock.calls[0]
    const payload = JSON.parse(options.body)

    expect(payload.projectDirection).toBe('Веб-разработка')
  })
})
