export function required(value) {
  return value !== undefined && value !== null && String(value).trim() !== ''
}

export function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

export function isPhone(value) {
  return /^[0-9+\-\s]{7,15}$/.test(value)
}

export function validateForm(values, rules) {
  const errors = {}
  Object.entries(rules).forEach(([field, fns]) => {
    for (const fn of fns) {
      const result = fn(values[field])
      if (result !== true) {
        errors[field] = result
        break
      }
    }
  })
  return errors
}
