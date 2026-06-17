import { validateCaseSlugLifecycleEvent } from '../../../../utils/slug-validation';

export default {
  beforeCreate: validateCaseSlugLifecycleEvent,
  beforeUpdate: validateCaseSlugLifecycleEvent,
};
