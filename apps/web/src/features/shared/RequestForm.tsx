'use client'

import { FormEvent, useState } from 'react'
import { SmartCaptcha } from '@yandex/smart-captcha'

const SMART_CAPTCHA_SITEKEY =
  process.env.NEXT_PUBLIC_SMART_CAPTCHA_SITEKEY ||
  'ysc1_ncM3KYqwe4wTXFVSqWuWb8qg3ARSy8jeP6Ci8dGW65f34645'

const DEFAULT_PROJECT_DIRECTION_OPTIONS = [
  'Веб-разработка',
  'Дизайн интерфейса',
  'Разработка ПО на заказ',
  'Поддержка продукта / ПО',
  'Мобильная разработка',
  'Тестирование и контроль качества',
]

type RequestFormProps = {
  formIdPrefix?: string
  sourceLabel?: string
  selectedProjectDirection?: string
  projectDirectionOptions?: string[]
  submitLabel?: string
  className?: string
  classPrefix?: 'request-form' | 'block11'
  onSuccess?: () => void
}

export function RequestForm({
  formIdPrefix = 'request',
  sourceLabel = 'Сайт',
  selectedProjectDirection = '',
  projectDirectionOptions = DEFAULT_PROJECT_DIRECTION_OPTIONS,
  submitLabel = 'Оставить заявку',
  className = '',
  classPrefix = 'request-form',
  onSuccess,
}: RequestFormProps) {
  const [formData, setFormData] = useState({
    fio: '',
    phone: '',
    email: '',
    projectDirection: selectedProjectDirection,
    idea: '',
  })
  const [captchaToken, setCaptchaToken] = useState('')
  const [captchaResetKey, setCaptchaResetKey] = useState(0)
  const [captchaError, setCaptchaError] = useState('')
  const [personalDataConsent, setPersonalDataConsent] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const resetCaptcha = () => {
    setCaptchaToken('')
    setCaptchaResetKey((prev) => prev + 1)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!formData.fio.trim() || !formData.email.includes('@') || !formData.projectDirection.trim() || !personalDataConsent) return
    if (!captchaToken) {
      setCaptchaError('Подтвердите, что вы не робот.')
      return
    }
    setIsSubmitting(true)
    window.setTimeout(() => {
      setIsSubmitting(false)
      setFormData({ fio: '', phone: '', email: '', projectDirection: selectedProjectDirection, idea: '' })
      resetCaptcha()
      setPersonalDataConsent(false)
      onSuccess?.()
    }, 250)
  }

  const formClass = className || `${classPrefix}__form`
  const fieldClass = classPrefix === 'block11' ? 'block11__field' : 'request-form__field'
  const labelClass = classPrefix === 'block11' ? 'block11__label' : 'request-form__label'
  const inputClass = classPrefix === 'block11' ? 'block11__input' : 'request-form__input'
  const selectClass = classPrefix === 'block11' ? 'block11__select' : 'request-form__select'
  const textareaClass = classPrefix === 'block11' ? 'block11__textarea' : 'request-form__textarea'
  const submitClass = classPrefix === 'block11' ? 'block11__submit' : 'request-form__submit'
  const disclaimerClass = classPrefix === 'block11' ? 'block11__disclaimer' : 'request-form__disclaimer'
  const captchaClass = classPrefix === 'block11' ? 'block11__captcha' : 'request-form__captcha'
  const captchaErrorClass = classPrefix === 'block11' ? 'block11__captcha-error' : 'request-form__captcha-error'
  const consentClass = classPrefix === 'block11' ? 'block11__consent' : 'request-form__consent'

  return (
    <form
      id={formIdPrefix ? `${formIdPrefix}-form` : undefined}
      className={`request-form ${formClass}`.trim()}
      onSubmit={handleSubmit}
      aria-label={`Форма заявки: ${sourceLabel}${formData.projectDirection ? `, ${formData.projectDirection}` : ''}`}
    >
      <div className={fieldClass}>
        <label htmlFor={`${formIdPrefix}-fio`} className={labelClass}>Имя или компания</label>
        <input
          id={`${formIdPrefix}-fio`}
          type="text"
          className={inputClass}
          placeholder="Имя или компания"
          value={formData.fio}
          onChange={(event) => setFormData((prev) => ({ ...prev, fio: event.target.value }))}
          required
        />
      </div>
      <div className={fieldClass}>
        <label htmlFor={`${formIdPrefix}-phone`} className={labelClass}>Телефон</label>
        <input
          id={`${formIdPrefix}-phone`}
          type="tel"
          className={inputClass}
          placeholder="+7 (___) ___-__-__"
          value={formData.phone}
          onChange={(event) => setFormData((prev) => ({ ...prev, phone: event.target.value }))}
        />
      </div>
      <div className={fieldClass}>
        <label htmlFor={`${formIdPrefix}-email`} className={labelClass}>Email</label>
        <input
          id={`${formIdPrefix}-email`}
          type="email"
          className={inputClass}
          placeholder="example@mail.ru"
          value={formData.email}
          onChange={(event) => setFormData((prev) => ({ ...prev, email: event.target.value }))}
          required
        />
      </div>
      <div className={fieldClass}>
        <label htmlFor={`${formIdPrefix}-project-direction`} className={labelClass}>Направление проекта</label>
        <select
          id={`${formIdPrefix}-project-direction`}
          className={`${inputClass} ${selectClass}`}
          value={formData.projectDirection}
          onChange={(event) => setFormData((prev) => ({ ...prev, projectDirection: event.target.value }))}
          required
        >
          <option value="">Выберите направление</option>
          {projectDirectionOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
      <div className={fieldClass}>
        <label htmlFor={`${formIdPrefix}-idea`} className={labelClass}>Коротко о задаче</label>
        <textarea
          id={`${formIdPrefix}-idea`}
          className={textareaClass}
          placeholder="Опишите проект, задачу или ожидаемый результат"
          value={formData.idea}
          onChange={(event) => setFormData((prev) => ({ ...prev, idea: event.target.value }))}
          rows={4}
        />
      </div>
      <div className={captchaClass}>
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
          <p className={captchaErrorClass} role="alert">
            {captchaError}
          </p>
        )}
      </div>
      <label className={consentClass} htmlFor={`${formIdPrefix}-personal-data-consent`}>
        <input
          id={`${formIdPrefix}-personal-data-consent`}
          type="checkbox"
          checked={personalDataConsent}
          onChange={(event) => setPersonalDataConsent(event.target.checked)}
          required
        />
        <span>
          Я согласен(на) на обработку персональных данных в соответствии с Политикой в отношении обработки персональных данных.
        </span>
      </label>
      <p className={disclaimerClass}>
        Нажимая кнопку отправки заявки, я подтверждаю, что ознакомлен(а) с{' '}
        <a href="/privacy">Политикой в отношении обработки персональных данных</a>, и даю согласие ИП Головачеву Ивану Сергеевичу на обработку указанных мной персональных данных в целях обработки заявки, связи со мной и подготовки предложения по проекту.
      </p>
      <button type="submit" className={submitClass} disabled={isSubmitting || !personalDataConsent}>
        {isSubmitting ? 'Отправляем...' : submitLabel}
      </button>
    </form>
  )
}
