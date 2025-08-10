import React from 'react';
import TimePicker from 'rc-time-picker';
import 'rc-time-picker/assets/index.css';

interface TimePickerProps {
  value: moment.Moment;
  onChange: (value: moment.Moment) => void;
}

const CustomTimePicker: React.FC<TimePickerProps> = ({ value, onChange }) => {
  return (
    <TimePicker value={value} onChange={onChange} className="border rounded px-2 py-1" aria-label="Time picker" />
  );
};

export default CustomTimePicker;
