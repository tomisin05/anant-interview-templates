# Temperature Converter Widget

## Overview

This project involves building a **simple temperature converter** widget that allows users to convert between:

- Celsius (°C)
- Fahrenheit (°F)
- Kelvin (K)

The widget should let users enter a temperature in any one scale and instantly see the equivalent values in the other two.

---

## User Inputs

- **Temperature value** (numerical)
- **Input scale selector** (dropdown or radio buttons):
  - Celsius (°C)
  - Fahrenheit (°F)
  - Kelvin (K)

---

## Output

Once the user enters a valid temperature and selects its scale, the widget should display:

- **Converted temperature in the other two scales**, each rounded to 2 decimal places.

---

## Conversion Formulas

1. **Celsius ↔ Fahrenheit**  
   - °F = (°C × 9/5) + 32  
   - °C = (°F − 32) × 5/9

2. **Celsius ↔ Kelvin**  
   - K = °C + 273.15  
   - °C = K − 273.15

3. **Fahrenheit ↔ Kelvin**  
   - K = (°F − 32) × 5/9 + 273.15  
   - °F = (K − 273.15) × 9/5 + 32

---

## Example

- **Input:** 25 °C  
- **Output:**  
  - Fahrenheit: 77.00 °F  
  - Kelvin: 298.15 K

---

## Input Validation

- If the input value is **non-numerical**, display an **error message** like “Please enter a valid number.”
- All displayed results must be **rounded to two decimal places**.


---

