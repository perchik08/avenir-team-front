import { useState } from 'react'
import { SmartCaptcha } from '@yandex/smart-captcha'
import { Link } from 'react-router-dom'
import './RequestForm.css'

const SMART_CAPTCHA_SITEKEY =
  process.env.REACT_APP_SMART_CAPTCHA_SITEKEY ||
  'ysc1_ncM3KYqwe4wTXFVSqWuWb8qg3ARSy8jeP6Ci8dGW65f34645'

export default function RequestForm({
  formIdPrefix = 'request',
  sourceLabel = 'Сайт',
  selectedProjectDirection = '',
  className = '',
  onSuccess,
  classPrefix = 'request-form',
}) {
  const [formData, setFormData] = useState({
    fio: '',
    phone: '',
    email: '',
    idea: '',
    consent: false,
  })
  const [captchaToken, setCaptchaToken] = useState('')
  const [captchaResetKey, setCaptchaResetKey] = useState(0)
  const [captchaError, setCaptchaError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (field) => (e) => {
    const value = field === 'consent' ? e.target.checked : e.target.value
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const resetCaptcha = () => {
    setCaptchaToken('')
    setCaptchaResetKey((prev) => prev + 1)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.email.includes('@')) return
    const fullName = formData.fio.trim()
    if (!fullName || !formData.consent) return
    if (!captchaToken) {
      setCaptchaError('Подтвердите, что вы не робот.')
      return
    }

    const payload = {
      name: fullName,
      phone: formData.phone.trim() || null,
      email: formData.email.trim() || null,
      projectIdea: formData.idea.trim() || 'Запрос консультации',
      projectDirection: selectedProjectDirection.trim() || null,
      smartCaptchaToken: captchaToken,
      personalDataConsent: true,
      personalDataConsentAt: new Date().toISOString(),
      source: 'website_contact_form',
      sourceLabel,
      submittedAt: new Date().toISOString(),
    }

    try {
      setCaptchaError('')
      setIsSubmitting(true)
      const resp = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (resp.status === 202 || resp.ok) {
        setFormData({ fio: '', phone: '', email: '', idea: '', consent: false })
        resetCaptcha()
        onSuccess?.()
      } else {
        resetCaptcha()
        alert('Не удалось отправить. Попробуйте позже.')
      }
    } catch {
      resetCaptcha()
      alert('Ошибка сети. Попробуйте позже.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const formClass = className || `${classPrefix}__form`
  const fieldClass = classPrefix === 'block11' ? 'block11__field' : 'request-form__field'
  const labelClass = classPrefix === 'block11' ? 'block11__label' : 'request-form__label'
  const inputClass = classPrefix === 'block11' ? 'block11__input' : 'request-form__input'
  const textareaClass = classPrefix === 'block11' ? 'block11__textarea' : 'request-form__textarea'
  const submitClass = classPrefix === 'block11' ? 'block11__submit' : 'request-form__submit'
  const disclaimerClass = classPrefix === 'block11' ? 'block11__disclaimer' : 'request-form__disclaimer'
  const consentClass = classPrefix === 'block11' ? 'block11__consent' : 'request-form__consent'
  const consentLabelClass = classPrefix === 'block11' ? 'block11__consent-label' : 'request-form__consent-label'
  const consentCheckboxClass = classPrefix === 'block11' ? 'block11__consent-checkbox' : 'request-form__consent-checkbox'
  const consentTextClass = classPrefix === 'block11' ? 'block11__consent-text' : 'request-form__consent-text'

  return (
    <form
      id={formIdPrefix ? `${formIdPrefix}-form` : undefined}
      className={`request-form ${formClass}`.trim()}
      onSubmit={handleSubmit}
      aria-label="Форма заявки"
    >
      <div className={fieldClass}>
        <label htmlFor={`${formIdPrefix}-fio`} className={labelClass}>
          Как к вам обращаться
        </label>
        <input
          id={`${formIdPrefix}-fio`}
          type="text"
          className={inputClass}
          placeholder="Имя или компания"
          value={formData.fio}
          onChange={handleChange('fio')}
          required
        />
      </div>
      <div className={fieldClass}>
        <label htmlFor={`${formIdPrefix}-phone`} className={labelClass}>
          Телефон
        </label>
        <input
          id={`${formIdPrefix}-phone`}
          type="tel"
          className={inputClass}
          placeholder="+7 (___) ___-__-__"
          value={formData.phone}
          onChange={handleChange('phone')}
        />
      </div>
      <div className={fieldClass}>
        <label htmlFor={`${formIdPrefix}-email`} className={labelClass}>
          Электронная почта
        </label>
        <input
          id={`${formIdPrefix}-email`}
          type="email"
          className={inputClass}
          placeholder="пример@почта.рф"
          value={formData.email}
          onChange={handleChange('email')}
          required
        />
      </div>
      <div className={fieldClass}>
        <label htmlFor={`${formIdPrefix}-idea`} className={labelClass}>
          Коротко о задаче
        </label>
        <textarea
          id={`${formIdPrefix}-idea`}
          className={textareaClass}
          placeholder="Опишите проект, задачу или ожидаемый результат"
          value={formData.idea}
          onChange={handleChange('idea')}
          rows={4}
        />
      </div>
      <div className="request-form__captcha">
        <SmartCaptcha
          key={captchaResetKey}
          sitekey={SMART_CAPTCHA_SITEKEY}
          language="ru"
          onSuccess={(token) => {
            setCaptchaToken(token)
            setCaptchaError('')
          }}
          onTokenExpired={() => {
            setCaptchaToken('')
            setCaptchaError('Проверка истекла. Пройдите капчу ещё раз.')
          }}
          onNetworkError={() => {
            setCaptchaToken('')
            setCaptchaError('Не удалось загрузить капчу. Проверьте соединение и попробуйте ещё раз.')
          }}
          onJavascriptError={() => {
            setCaptchaToken('')
            setCaptchaError('Капча временно недоступна. Обновите страницу и попробуйте снова.')
          }}
        />
        {captchaError && (
          <p className="request-form__captcha-error" role="alert">
            {captchaError}
          </p>
        )}
      </div>
      <div className={consentClass}>
        <label className={consentLabelClass}>
          <input
            type="checkbox"
            className={consentCheckboxClass}
            checked={formData.consent}
            onChange={handleChange('consent')}
            required
          />
          <span className={consentTextClass}>
            Я согласен(на) на обработку персональных данных в соответствии с Политикой
            в отношении обработки персональных данных.
          </span>
        </label>
      </div>
      <p className={disclaimerClass}>
        Нажимая кнопку отправки заявки, я подтверждаю, что ознакомлен(а) с{' '}
        <Link to="/privacy">Политикой в отношении обработки персональных данных</Link>, и
        даю согласие ИП Головачеву Ивану Сергеевичу на обработку указанных мной
        персональных данных в целях обработки заявки, связи со мной и подготовки
        предложения по проекту.
      </p>
      <button type="submit" className={submitClass} disabled={isSubmitting}>
        {isSubmitting ? 'Отправляем...' : 'Оставить заявку'}
      </button>
    </form>
  )
}
