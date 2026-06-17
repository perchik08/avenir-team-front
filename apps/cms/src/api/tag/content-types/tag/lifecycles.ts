import { validateSlugLifecycleEvent } from '../../../../utils/slug-validation';

export default {
  beforeCreate: validateSlugLifecycleEvent,
  beforeUpdate: validateSlugLifecycleEvent,
};
