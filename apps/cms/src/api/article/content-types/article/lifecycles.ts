import { validateArticleSlugLifecycleEvent } from '../../../../utils/slug-validation';

export default {
  beforeCreate: validateArticleSlugLifecycleEvent,
  beforeUpdate: validateArticleSlugLifecycleEvent,
};
