export function toFormFields(params: object): Record<string, string> {
  const fields: Record<string, string> = {};

  function addFields(value: unknown, prefix: string): void {
    if (value === undefined || value === null) {
      return;
    }

    if (Array.isArray(value)) {
      value.forEach((item, index) => {
        if (item !== null && typeof item === 'object' && !Array.isArray(item)) {
          for (const [key, fieldValue] of Object.entries(item)) {
            addFields(fieldValue, `${prefix}[${key}][${index}]`);
          }
        } else {
          addFields(item, `${prefix}[${index}]`);
        }
      });
      return;
    }

    if (typeof value === 'object') {
      for (const [key, fieldValue] of Object.entries(value)) {
        addFields(fieldValue, prefix ? `${prefix}[${key}]` : key);
      }
      return;
    }

    fields[prefix] = String(value);
  }

  addFields(params, '');
  return fields;
}
