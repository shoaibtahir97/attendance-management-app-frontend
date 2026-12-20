import { MdWarningAmber } from 'react-icons/md';
import { fNumber } from '../../../utils/formatNumber';
import { pluralize } from '../utils/pluralize';

// Warning banner for past classes whose register has not been marked
const RegisterAlert = ({ classes, period }) => {
  if (!classes || !(classes.unmarkedElapsed > 0)) return null;

  const { marked, inRange, unmarkedElapsed } = classes;
  const title =
    marked === 0
      ? `No registers marked ${period}`
      : `${pluralize(unmarkedElapsed, 'register', 'registers')} still to mark`;

  return (
    <div className="dash-alert" role="alert">
      <MdWarningAmber className="dash-alert-icon" size={22} />
      <div>
        <div className="dash-alert-title">{title}</div>
        <div className="dash-alert-text">
          {fNumber(marked)} of {pluralize(inRange, 'session', 'sessions')}{' '}
          marked. {pluralize(unmarkedElapsed, 'past class', 'past classes')}{' '}
          still open, so attendance figures may not be reliable yet.
        </div>
      </div>
    </div>
  );
};

export default RegisterAlert;
