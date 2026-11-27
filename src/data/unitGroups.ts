export interface UnitDef {
  value: string;
  label: string;
  toBaseFactor: number;
  toBaseOffset?: number;
  /**
   * Symbol used in the Quick Answer line and the reference table ("m", "kg").
   * Only needed where it cannot be read off `label`: a parenthetical that is a
   * region ("Cup (US)") or a definition ("Month (30 days)") is not a symbol,
   * and deriving one produced "1 US = 0.499999 US".
   */
  short?: string;
  /** Plural form, for units whose symbol is a word ("month" -> "months"). */
  shortPlural?: string;
}

export interface UnitGroup {
  id: string;
  name: string;
  baseUnit: string;
  units: UnitDef[];
}

export const UNIT_GROUPS: Record<string, UnitGroup> = {
  temperature: {
    id: 'temperature',
    name: 'Temperature',
    baseUnit: 'C',
    units: [
      { value: 'C', label: 'Celsius (°C)', toBaseFactor: 1, toBaseOffset: 0 },
      { value: 'F', label: 'Fahrenheit (°F)', toBaseFactor: 5 / 9, toBaseOffset: -160 / 9 },
      { value: 'K', label: 'Kelvin (K)', toBaseFactor: 1, toBaseOffset: -273.15 },
    ],
  },
  length: {
    id: 'length',
    name: 'Length & Distance',
    baseUnit: 'm',
    units: [
      { value: 'mm', label: 'Millimeter (mm)', toBaseFactor: 0.001 },
      { value: 'cm', label: 'Centimeter (cm)', toBaseFactor: 0.01 },
      { value: 'm', label: 'Meter (m)', toBaseFactor: 1 },
      { value: 'km', label: 'Kilometer (km)', toBaseFactor: 1000 },
      { value: 'in', label: 'Inch (in)', toBaseFactor: 0.0254 },
      { value: 'ft', label: 'Foot (ft)', toBaseFactor: 0.3048 },
      { value: 'yd', label: 'Yard (yd)', toBaseFactor: 0.9144 },
      { value: 'mi', label: 'Mile (mi)', toBaseFactor: 1609.344 },
    ],
  },
  weight: {
    id: 'weight',
    name: 'Weight & Mass',
    baseUnit: 'kg',
    units: [
      { value: 'mg', label: 'Milligram (mg)', toBaseFactor: 0.000001 },
      { value: 'g', label: 'Gram (g)', toBaseFactor: 0.001 },
      { value: 'kg', label: 'Kilogram (kg)', toBaseFactor: 1 },
      { value: 'oz', label: 'Ounce (oz)', toBaseFactor: 0.028349523125 },
      { value: 'lb', label: 'Pound (lb)', toBaseFactor: 0.45359237 },
      { value: 'st', label: 'Stone (st)', toBaseFactor: 6.35029318 },
      { value: 't', label: 'Metric Ton (t)', toBaseFactor: 1000 },
    ],
  },
  volume: {
    id: 'volume',
    name: 'Volume & Capacity',
    baseUnit: 'l',
    units: [
      { value: 'ml', label: 'Milliliter (ml)', toBaseFactor: 0.001 },
      { value: 'l', label: 'Liter (L)', toBaseFactor: 1 },
      { value: 'tsp', label: 'Teaspoon (tsp)', toBaseFactor: 0.00492892159375 },
      { value: 'tbsp', label: 'Tablespoon (tbsp)', toBaseFactor: 0.01478676478125 },
      { value: 'floz', label: 'Fluid Ounce (fl oz)', toBaseFactor: 0.0295735295625 },
      { value: 'cup', label: 'Cup (US)', short: 'cup', shortPlural: 'cups', toBaseFactor: 0.2365882365 },
      { value: 'pint', label: 'Pint (US)', short: 'pt', toBaseFactor: 0.473176473 },
      { value: 'quart', label: 'Quart (US)', short: 'qt', toBaseFactor: 0.946352946 },
      { value: 'gal', label: 'Gallon (US)', short: 'gal', toBaseFactor: 3.785411784 },
      { value: 'm3', label: 'Cubic Meter (m³)', toBaseFactor: 1000 },
    ],
  },
  speed: {
    id: 'speed',
    name: 'Speed',
    baseUnit: 'kmh',
    units: [
      { value: 'mps', label: 'Meters/Second (m/s)', toBaseFactor: 3.6 },
      { value: 'kmh', label: 'Kilometers/Hour (km/h)', toBaseFactor: 1 },
      { value: 'mph', label: 'Miles/Hour (mph)', toBaseFactor: 1.609344 },
      { value: 'kn', label: 'Knots (kn)', toBaseFactor: 1.852 },
      { value: 'fps', label: 'Feet/Second (ft/s)', toBaseFactor: 1.09728 },
    ],
  },
  area: {
    id: 'area',
    name: 'Area',
    baseUnit: 'm2',
    units: [
      { value: 'mm2', label: 'Square Millimeter (mm²)', toBaseFactor: 0.000001 },
      { value: 'cm2', label: 'Square Centimeter (cm²)', toBaseFactor: 0.0001 },
      { value: 'm2', label: 'Square Meter (m²)', toBaseFactor: 1 },
      { value: 'km2', label: 'Square Kilometer (km²)', toBaseFactor: 1000000 },
      { value: 'in2', label: 'Square Inch (in²)', toBaseFactor: 0.00064516 },
      { value: 'ft2', label: 'Square Foot (ft²)', toBaseFactor: 0.092903 },
      { value: 'yd2', label: 'Square Yard (yd²)', toBaseFactor: 0.836127 },
      { value: 'ac', label: 'Acre (ac)', toBaseFactor: 4046.86 },
      { value: 'ha', label: 'Hectare (ha)', toBaseFactor: 10000 },
      { value: 'mi2', label: 'Square Mile (mi²)', toBaseFactor: 2589988.11 },
    ],
  },
  digital: {
    id: 'digital',
    name: 'Data Storage',
    baseUnit: 'byte',
    units: [
      { value: 'bit', label: 'Bit (b)', toBaseFactor: 0.125 },
      { value: 'byte', label: 'Byte (B)', toBaseFactor: 1 },
      { value: 'kb', label: 'Kilobyte (KB)', toBaseFactor: 1024 },
      { value: 'mb', label: 'Megabyte (MB)', toBaseFactor: 1024 * 1024 },
      { value: 'gb', label: 'Gigabyte (GB)', toBaseFactor: 1024 * 1024 * 1024 },
      { value: 'tb', label: 'Terabyte (TB)', toBaseFactor: 1024 ** 4 },
      { value: 'pb', label: 'Petabyte (PB)', toBaseFactor: 1024 ** 5 },
    ],
  },
  pressure: {
    id: 'pressure',
    name: 'Pressure',
    baseUnit: 'pa',
    units: [
      { value: 'pa', label: 'Pascal (Pa)', toBaseFactor: 1 },
      { value: 'kpa', label: 'Kilopascal (kPa)', toBaseFactor: 1000 },
      { value: 'bar', label: 'Bar', toBaseFactor: 100000 },
      { value: 'psi', label: 'PSI (lbf/in²)', short: 'psi', toBaseFactor: 6894.757 },
      { value: 'atm', label: 'Atmosphere (atm)', toBaseFactor: 101325 },
      { value: 'mmhg', label: 'mmHg (Torr)', short: 'mmHg', toBaseFactor: 133.3224 },
    ],
  },
  energy: {
    id: 'energy',
    name: 'Energy',
    baseUnit: 'j',
    units: [
      { value: 'j', label: 'Joule (J)', toBaseFactor: 1 },
      { value: 'kj', label: 'Kilojoule (kJ)', toBaseFactor: 1000 },
      { value: 'cal', label: 'Calorie (cal)', toBaseFactor: 4.184 },
      { value: 'kcal', label: 'Kilocalorie (kcal)', toBaseFactor: 4184 },
      { value: 'wh', label: 'Watt-hour (Wh)', toBaseFactor: 3600 },
      { value: 'kwh', label: 'Kilowatt-hour (kWh)', toBaseFactor: 3600000 },
      { value: 'btu', label: 'BTU', toBaseFactor: 1055.06 },
    ],
  },
  'fuel-economy': {
    id: 'fuel-economy',
    name: 'Fuel Economy',
    baseUnit: 'l100km',
    units: [
      { value: 'l100km', label: 'Liters/100km (L/100km)', toBaseFactor: 1 },
      { value: 'mpgus', label: 'MPG (US)', short: 'mpg (US)', toBaseFactor: 235.215, toBaseOffset: 0 },
      { value: 'mpguk', label: 'MPG (UK)', short: 'mpg (UK)', toBaseFactor: 282.481, toBaseOffset: 0 },
      { value: 'kml', label: 'Kilometers/Liter (km/L)', toBaseFactor: 100, toBaseOffset: 0 },
    ],
  },
  angle: {
    id: 'angle',
    name: 'Angle',
    baseUnit: 'deg',
    units: [
      { value: 'deg', label: 'Degrees (°)', toBaseFactor: 1 },
      { value: 'rad', label: 'Radians (rad)', toBaseFactor: 180 / Math.PI },
      { value: 'grad', label: 'Gradians (gon)', toBaseFactor: 0.9 },
    ],
  },
  frequency: {
    id: 'frequency',
    name: 'Frequency',
    baseUnit: 'hz',
    units: [
      { value: 'hz', label: 'Hertz (Hz)', toBaseFactor: 1 },
      { value: 'khz', label: 'Kilohertz (kHz)', toBaseFactor: 1000 },
      { value: 'mhz', label: 'Megahertz (MHz)', toBaseFactor: 1000000 },
      { value: 'ghz', label: 'Gigahertz (GHz)', toBaseFactor: 1000000000 },
    ],
  },
  'time-conv': {
    id: 'time-conv',
    name: 'Time',
    baseUnit: 's',
    units: [
      { value: 'ms', label: 'Millisecond (ms)', toBaseFactor: 0.001 },
      { value: 's', label: 'Second (s)', toBaseFactor: 1 },
      { value: 'min', label: 'Minute (min)', toBaseFactor: 60 },
      { value: 'hr', label: 'Hour (hr)', toBaseFactor: 3600 },
      { value: 'day', label: 'Day', short: 'day', shortPlural: 'days', toBaseFactor: 86400 },
      { value: 'week', label: 'Week', short: 'week', shortPlural: 'weeks', toBaseFactor: 604800 },
      {
        value: 'month',
        label: 'Month (30 days)',
        short: 'month',
        shortPlural: 'months',
        toBaseFactor: 2592000,
      },
      {
        value: 'year',
        label: 'Year (365 days)',
        short: 'year',
        shortPlural: 'years',
        toBaseFactor: 31536000,
      },
    ],
  },
};

export const UNIT_GROUP_LIST = Object.values(UNIT_GROUPS);

/**
 * The unit pair each converter page should open on.
 *
 * A converter page is named for a specific direction — "Years to Days",
 * "PSI to Bar" — so it must not open on whichever two units happen to be first
 * in its group. Without this, the Years to Days page loaded with millisecond to
 * second selected, which is the most prominent thing on the page and was simply
 * wrong. Keys are calculator ids; both unit values must exist in the group.
 */
export const CONVERTER_DEFAULTS: Record<string, { from: string; to: string }> = {
  'oz-cups': { from: 'floz', to: 'cup' },
  temperature: { from: 'C', to: 'F' },
  length: { from: 'm', to: 'ft' },
  weight: { from: 'kg', to: 'lb' },
  speed: { from: 'kmh', to: 'mph' },
  'area-converter': { from: 'm2', to: 'ft2' },
  'volume-converter': { from: 'l', to: 'gal' },
  'data-storage': { from: 'mb', to: 'gb' },
  'pounds-to-kg': { from: 'lb', to: 'kg' },
  'kg-to-lbs': { from: 'kg', to: 'lb' },
  'celsius-fahrenheit': { from: 'C', to: 'F' },
  'fahrenheit-celsius': { from: 'F', to: 'C' },
  'inches-cm': { from: 'in', to: 'cm' },
  'cm-inches': { from: 'cm', to: 'in' },
  'feet-meters': { from: 'ft', to: 'm' },
  'meters-feet': { from: 'm', to: 'ft' },
  'miles-km': { from: 'mi', to: 'km' },
  'km-miles': { from: 'km', to: 'mi' },
  'gallons-liters': { from: 'gal', to: 'l' },
  'liters-gallons': { from: 'l', to: 'gal' },
  'ounces-grams': { from: 'oz', to: 'g' },
  'grams-ounces': { from: 'g', to: 'oz' },
  'cups-ml': { from: 'cup', to: 'ml' },
  'tbsp-tsp': { from: 'tbsp', to: 'tsp' },
  'pints-quarts': { from: 'pint', to: 'quart' },
  'acres-sqft': { from: 'ac', to: 'ft2' },
  'sqft-acres': { from: 'ft2', to: 'ac' },
  'stone-pounds': { from: 'st', to: 'lb' },
  'pounds-stone': { from: 'lb', to: 'st' },
  'mb-gb': { from: 'mb', to: 'gb' },
  'gb-tb': { from: 'gb', to: 'tb' },
  'hours-minutes': { from: 'hr', to: 'min' },
  'days-hours': { from: 'day', to: 'hr' },
  'weeks-days': { from: 'week', to: 'day' },
  'months-days': { from: 'month', to: 'day' },
  'years-days': { from: 'year', to: 'day' },
  'mph-kph': { from: 'mph', to: 'kmh' },
  'psi-bar': { from: 'psi', to: 'bar' },
};