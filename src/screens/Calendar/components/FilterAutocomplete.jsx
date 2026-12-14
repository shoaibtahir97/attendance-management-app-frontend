import { Autocomplete, Box, InputLabel, Stack, TextField } from '@mui/material';

// Same markup and styling as src/components/HookForm/RHFAutocomplete.jsx,
// but driven by plain value/onChange props instead of react-hook-form.
const FilterAutocomplete = ({ label, placeholder, options, value, onChange }) => {
  const selected = options.find((option) => option.value === value) ?? null;

  return (
    <Box className="stratford-field" sx={{ minWidth: 220 }}>
      <Stack
        direction="column"
        justifyContent="center"
        alignItems="flex-start"
        spacing={2}
        sx={{ width: '100%' }}>
        <InputLabel variant="outlined" sx={{ fontSize: '14px' }}>
          {label}
        </InputLabel>
        <Autocomplete
          options={options}
          value={selected}
          onChange={(event, newValue) => onChange(newValue?.value ?? null)}
          isOptionEqualToValue={(option, current) =>
            option.value === current.value
          }
          getOptionLabel={(option) => option.label}
          renderInput={(params) => (
            <TextField {...params} placeholder={placeholder} fullWidth />
          )}
          size="small"
          sx={{ width: '100%' }}
        />
      </Stack>
    </Box>
  );
};

export default FilterAutocomplete;
