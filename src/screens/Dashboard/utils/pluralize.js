import { fNumber } from '../../../utils/formatNumber';

// pluralize(1, 'class', 'classes') → "1 class"; pluralize(22, 'class', 'classes') → "22 classes"
export const pluralize = (count, singular, plural = `${singular}s`) =>
  `${fNumber(count)} ${count === 1 ? singular : plural}`;
