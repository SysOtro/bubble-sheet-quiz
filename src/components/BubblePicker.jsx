import Bubble from './Bubble.jsx';

// A group of radio buttons drawn as bubbles.
export default function BubblePicker({ legend, name, options, value, onChange }) {
  return (
    <fieldset className="field picker">
      <legend>{legend}</legend>
      <div className="picker-row">
        {options.map((option) => (
          <label key={option.value} className="pick">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
            />
            <Bubble size="sm" state={value === option.value ? 'filled' : 'empty'} />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
