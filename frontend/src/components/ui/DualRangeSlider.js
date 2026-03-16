import React, { useState, useEffect, useRef, useCallback } from 'react';
import { T } from '../../styles/tokens';

const DualRangeSlider = ({ min, max, initialMin, initialMax, onChange }) => {
  const [minVal, setMinVal] = useState(initialMin || min);
  const [maxVal, setMaxVal] = useState(initialMax || max);
  const minValRef = useRef(initialMin || min);
  const maxValRef = useRef(initialMax || max);
  const range = useRef(null);

  const getPercent = useCallback(
    (value) => Math.round(((value - min) / (max - min)) * 100),
    [min, max]
  );

  useEffect(() => {
    const minPercent = getPercent(minVal);
    const maxPercent = getPercent(maxValRef.current);

    if (range.current) {
      range.current.style.left = `${minPercent}%`;
      range.current.style.width = `${maxPercent - minPercent}%`;
    }
  }, [minVal, getPercent]);

  useEffect(() => {
    const minPercent = getPercent(minValRef.current);
    const maxPercent = getPercent(maxVal);

    if (range.current) {
      range.current.style.width = `${maxPercent - minPercent}%`;
    }
  }, [maxVal, getPercent]);

  return (
    <div style={{ height: '40px', display: 'flex', alignItems: 'center', position: 'relative', width: '100%' }}>
      <style>
        {`
          .thumb {
            pointer-events: none;
            position: absolute;
            height: 0;
            width: 100%;
            outline: none;
          }
          .thumb::-webkit-slider-thumb {
            background-color: #0A0A0A;
            border: none;
            border-radius: 0;
            box-shadow: 0 0 1px 1px #ced4da;
            cursor: pointer;
            height: 12px;
            width: 12px;
            margin-top: 4px;
            pointer-events: all;
            position: relative;
            -webkit-appearance: none;
          }
          .slider {
            position: relative;
            width: 100%;
          }
          .slider__track, .slider__range {
            position: absolute;
            height: 1px;
          }
          .slider__track {
            background-color: #ced4da;
            width: 100%;
            z-index: 1;
          }
          .slider__range {
            background-color: #0A0A0A;
            z-index: 2;
          }
        `}
      </style>

      <input
        type="range"
        min={min}
        max={max}
        value={minVal}
        onChange={(event) => {
          const value = Math.min(Number(event.target.value), maxVal - 1);
          setMinVal(value);
          minValRef.current = value;
          onChange({ min: value, max: maxVal });
        }}
        className="thumb"
        style={{ zIndex: minVal > max - 100 ? '5' : '3' }}
      />
      <input
        type="range"
        min={min}
        max={max}
        value={maxVal}
        onChange={(event) => {
          const value = Math.max(Number(event.target.value), minVal + 1);
          setMaxVal(value);
          maxValRef.current = value;
          onChange({ min: minVal, max: value });
        }}
        className="thumb"
        style={{ zIndex: '4' }}
      />

      <div className="slider">
        <div className="slider__track" />
        <div ref={range} className="slider__range" />
      </div>
    </div>
  );
};

export default DualRangeSlider;
