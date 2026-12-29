import { useState } from 'react';

function ToggleBox() {
  const [visible, setVisible] = useState(false);
  return (
    <div>
      <h3>2. Toggle</h3>
      <button onClick={() => setVisible(!visible)}>{visible ? 'Hide' : 'Show'} message</button>
      {visible && <p>Hello! This message can be shown or hidden.</p>}
    </div>
  );
}
export default ToggleBox;
