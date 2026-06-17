import { Briefcase, CheckCircle2, RefreshCw, Users, type LucideIcon } from 'lucide-react'

type CollaborationModel = {
  title: string
  description: string
  features: string[]
  note: string
  buttonText: string
  icon: LucideIcon
  isPrimary?: boolean
}

const REQUEST_FORM_ANCHOR = '#request-form'

const collaborationModels: CollaborationModel[] = [
  {
    title: 'Выделенная команда',
    description:
      'Подключаем специалистов к вашему проекту: разработчиков, дизайнеров, аналитиков, QA или project manager.',
    features: [
      'Быстро усиливаем вашу команду',
      'Подбираем роли под конкретную задачу',
      'Работаем в вашем или нашем процессе',
      'Масштабируем состав команды по мере необходимости',
      'Поддерживаем прозрачную коммуникацию',
      'Подходим для долгосрочной разработки',
    ],
    note: 'Для действующих проектов и команд, которым нужны дополнительные руки и экспертиза.',
    buttonText: 'Подобрать специалистов',
    icon: Users,
  },
  {
    title: 'Разработка под ключ',
    description: 'Берём задачу целиком: от анализа и дизайна до разработки, запуска и поддержки.',
    features: [
      'Помогаем уточнить идею и требования',
      'Проектируем структуру и пользовательские сценарии',
      'Создаём дизайн, frontend, backend и интеграции',
      'Организуем тестирование и запуск',
      'Управляем командой и сроками',
      'Передаём готовый продукт с поддержкой после релиза',
    ],
    note: 'Для компаний, которым нужен готовый сайт, сервис, приложение или MVP без самостоятельного управления разработкой.',
    buttonText: 'Обсудить проект',
    icon: Briefcase,
    isPrimary: true,
  },
  {
    title: 'Поддержка и развитие продукта',
    description: 'Дорабатываем существующий продукт, исправляем проблемы, развиваем функциональность.',
    features: [
      'Исправляем ошибки и технические проблемы',
      'Развиваем функциональность по новым задачам',
      'Улучшаем интерфейс, скорость и стабильность',
      'Поддерживаем формы, кабинеты, CRM и API-интеграции',
      'Помогаем после запуска и релиза',
      'Можем подключиться после другой команды',
    ],
    note: 'Для продуктов, которые уже работают, но требуют развития, поддержки или аккуратной доработки.',
    buttonText: 'Передать продукт на поддержку',
    icon: RefreshCw,
  },
]

export function CollaborationModelsSection() {
  return (
    <section id="advantages" className="block3" aria-labelledby="collaboration-models-title">
      <div className="block3__inner">
        <header className="block3__header">
          <div className="block3__header-copy">
            <h2 id="collaboration-models-title" className="block3__title">Модели сотрудничества</h2>
            <p className="block3__subtitle">
              Выберите формат, который подходит под вашу задачу: от усиления текущей команды до разработки проекта под ключ.
            </p>
          </div>

          <a href={REQUEST_FORM_ANCHOR} className="block3__top-cta">
            Оценить проект
          </a>
        </header>

        <div className="block3__grid">
          {collaborationModels.map((model) => {
            const Icon = model.icon

            return (
              <article
                key={model.title}
                className={`block3-card${model.isPrimary ? ' block3-card_primary' : ''}`}
              >
                <div className="block3-card__header">
                  <span className="block3-card__icon" aria-hidden>
                    <Icon className="block3-card__icon-svg" />
                  </span>
                  <h3 className="block3-card__title">{model.title}</h3>
                </div>

                <p className="block3-card__description">{model.description}</p>

                <ul className="block3-card__features">
                  {model.features.map((feature) => (
                    <li key={feature} className="block3-card__feature">
                      <CheckCircle2 className="block3-card__check" aria-hidden />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <p className="block3-card__note">{model.note}</p>

                <a
                  href={REQUEST_FORM_ANCHOR}
                  className={`block3-card__button${model.isPrimary ? ' block3-card__button_primary' : ''}`}
                >
                  {model.buttonText}
                </a>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
