import { useState } from 'react';

function ColorConverter() {
  const [hex, setHex] = useState('#ffffff');
  const [rgb, setRgb] = useState('rgb(255, 255, 255)');
  const [error, setError] = useState('');
  const [bgColor, setBgColor] = useState('#ffffff');

  const hexToRgb = (hexColor) => {
    let color = hexColor.replace('#', '');
    
    if (color.length === 3) {
      color = color.split('').map(c => c + c).join('');
    }
    
    if (color.length !== 6) {
      return null;
    }
    
    const hexRegex = /^[0-9A-Fa-f]{6}$/;
    if (!hexRegex.test(color)) {
      return null;
    }
    
    const r = parseInt(color.substring(0, 2), 16);
    const g = parseInt(color.substring(2, 4), 16);
    const b = parseInt(color.substring(4, 6), 16);
    
    return { r, g, b };
  };

  const handleInputChange = (e) => {
    let value = e.target.value;
    
    if (value.length > 7) return;
    
    setHex(value);
    
    if (value.length === 7 && value[0] === '#') {
      const rgbResult = hexToRgb(value);
      
      if (rgbResult) {
        const rgbString = `rgb(${rgbResult.r}, ${rgbResult.g}, ${rgbResult.b})`;
        setRgb(rgbString);
        setError('');
        setBgColor(value);
      } else {
        setRgb('');
        setError('Ошибка!');
        setBgColor('#ff0000ff');
      }
    } else {
      ///
    }
  };

  return (
    <div className="converter" style={{ backgroundColor: bgColor }}>
      <div className="center">
        <input
          type="text"
          value={hex}
          onChange={handleInputChange}
          placeholder="#FFFFFF"
          maxLength={7}
          className="hex-input"
        />
        <div className="output-block">
          {error ? error : rgb}
        </div>
      </div>
    </div>
  );
}

export default ColorConverter;