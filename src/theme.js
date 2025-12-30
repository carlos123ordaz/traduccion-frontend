import { createTheme } from '@mui/material/styles'

const theme = createTheme({
    palette: {
        primary: {
            main: '#3454D1',
            light: '#748FFC',
            dark: '#3B5BDB',
            contrastText: '#ffffff',
        },
        secondary: {
            main: '#748FFC',
            light: '#91A7FF',
            dark: '#4C6EF5',
            contrastText: '#ffffff',
        },
        background: {
            default: '#F8F9FA',
            paper: '#FFFFFF',
        },
        text: {
            primary: '#212529',
            secondary: '#6C757D'
        },
        divider: '#DEE2E6',
        success: {
            main: '#20C997',
            light: '#63E6BE',
            contrastText: '#ffffff',
        },
        error: {
            main: '#FA5252',
            light: '#FF8787',
            contrastText: '#ffffff',
        },
        warning: {
            main: '#FFA94D',
            light: '#FFC078',
            contrastText: '#ffffff',
        },
        info: {
            main: '#4C6EF5',
            light: '#748FFC',
        },
    },
    typography: {
        fontSize: 12, // Reducido de 14 a 12
        h1: {
            fontWeight: 700,
            fontSize: '1.75rem',
            letterSpacing: '-0.02em',
            color: '#212529',
        },
        h2: {
            fontWeight: 700,
            fontSize: '1.5rem',
            letterSpacing: '-0.01em',
            color: '#212529',
        },
        h3: {
            fontWeight: 600,
            fontSize: '1.25rem',
            letterSpacing: '-0.01em',
            color: '#212529',
        },
        h4: {
            fontWeight: 600,
            fontSize: '1.125rem',
            color: '#212529',
        },
        h5: {
            fontWeight: 600,
            fontSize: '1rem',
            color: '#212529',
        },
        h6: {
            fontWeight: 600,
            fontSize: '0.875rem',
            color: '#212529',
        },
        subtitle1: {
            fontSize: '0.75rem',
            fontWeight: 500,
            color: '#6C757D',
        },
        subtitle2: {
            fontSize: '0.6875rem',
            fontWeight: 500,
            color: '#6C757D',
        },
        body1: {
            fontSize: '0.75rem', // Más pequeño
            lineHeight: 1.5,
        },
        body2: {
            fontSize: '0.6875rem',
            lineHeight: 1.4,
        },
        button: {
            textTransform: 'uppercase',
            fontWeight: 600,
            fontSize: '0.6875rem', // Más pequeño
            letterSpacing: '0.5px',
        },
        caption: {
            fontSize: '0.625rem',
            color: '#868E96',
        },
    },
    shape: {
        borderRadius: 6, // Más compacto
    },
    shadows: [
        'none',
        '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        '0 1px 3px 0 rgba(0, 0, 0, 0.08), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        '0 4px 6px -1px rgba(0, 0, 0, 0.08), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        '0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        '0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
        'none',
        'none',
        'none',
        'none',
        'none',
        'none',
        'none',
        'none',
        'none',
        'none',
        'none',
        'none',
        'none',
        'none',
        'none',
        'none',
        'none',
        'none',
    ],
    components: {
        MuiCssBaseline: {
            styleOverrides: {
                body: {
                    scrollbarWidth: 'thin',
                    scrollbarColor: '#CED4DA #F8F9FA',
                },
            },
        },
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 4,
                    padding: '6px 16px', // Más compacto
                    fontSize: '0.6875rem',
                    fontWeight: 600,
                    boxShadow: 'none',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    minHeight: 32, // Altura mínima
                    '&:hover': {
                        boxShadow: '0 2px 8px rgba(76, 110, 245, 0.2)',
                    },
                },
                contained: {
                    '&:hover': {
                        boxShadow: '0 4px 12px rgba(76, 110, 245, 0.3)',
                    },
                },
                containedPrimary: {
                    backgroundColor: '#3454D1',
                    color: '#FFFFFF',
                    '&:hover': {
                        backgroundColor: '#3B5BDB',
                    },
                },
                outlined: {
                    borderWidth: 1.5,
                    borderColor: '#DEE2E6',
                    color: '#495057',
                    '&:hover': {
                        borderWidth: 1.5,
                        borderColor: '#ADB5BD',
                        backgroundColor: 'rgba(76, 110, 245, 0.04)',
                    },
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    backgroundImage: 'none',
                },
                elevation1: {
                    boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.06)',
                },
                elevation2: {
                    boxShadow: '0 2px 4px 0 rgba(0, 0, 0, 0.08)',
                },
            },
        },
        MuiTextField: {
            styleOverrides: {
                root: {
                    '& .MuiOutlinedInput-root': {
                        borderRadius: 6,
                        backgroundColor: '#FFFFFF',
                        '& fieldset': {
                            borderColor: '#DEE2E6',
                        },
                        '&:hover fieldset': {
                            borderColor: '#ADB5BD',
                        },
                        '&.Mui-focused fieldset': {
                            borderColor: '#4C6EF5',
                            borderWidth: 1.5,
                        },
                    },
                    '& .MuiInputBase-input': {
                        padding: '8px 12px', // Más compacto
                        fontSize: '0.75rem',
                    },
                    '& .MuiInputLabel-root': {
                        fontSize: '0.75rem',
                    },
                },
            },
        },
        MuiSelect: {
            styleOverrides: {
                select: {
                    padding: '8px 12px', // Más compacto
                    fontSize: '0.75rem',
                },
            },
        },
        MuiInputLabel: {
            styleOverrides: {
                root: {
                    fontSize: '0.75rem',
                },
            },
        },
        MuiTableContainer: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    border: '1px solid #DEE2E6',
                },
            },
        },
        MuiTableHead: {
            styleOverrides: {
                root: {
                    '& .MuiTableCell-head': {
                        backgroundColor: '#F8F9FA',
                        borderBottom: '1px solid #E9ECEF',
                        fontWeight: 600,
                        fontSize: '0.625rem', // Más pequeño
                        textTransform: 'uppercase',
                        letterSpacing: '0.6px',
                        color: '#6C757D',
                        padding: '8px 12px', // Más compacto
                        height: 'auto',
                    },
                },
            },
        },
        MuiTableCell: {
            styleOverrides: {
                root: {
                    borderColor: '#F1F3F5',
                    fontSize: '0.6875rem', // Más pequeño
                    padding: '8px 12px', // Más compacto
                    borderBottom: '1px solid #F1F3F5',
                },
            },
        },
        MuiTableRow: {
            styleOverrides: {
                root: {
                    '&:hover': {
                        backgroundColor: '#F8F9FA',
                    },
                },
            },
        },
    },
})

export default theme