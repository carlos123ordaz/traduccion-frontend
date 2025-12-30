import { useState, useEffect } from "react";
import {
  Box,
  Container,
  TextField,
  Select,
  MenuItem,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Grid,
  Typography,
  FormControl,
  InputLabel,
  Stack,
  CircularProgress,
  Alert,
  Chip,
  IconButton,
  Tooltip,
  Snackbar,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import SyncIcon from "@mui/icons-material/Sync";
import "./App.css";
import moment from "moment";
import { invoke } from "@tauri-apps/api/core";
const api_url = 'https://web-production-aff6.up.railway.app'
function App() {
  const [datos, setDatos] = useState([]);
  const [info, setInfo] = useState(null);
  const [tipoBusqueda, setTipoBusqueda] = useState("embarque");
  const [valorBusqueda, setValorBusqueda] = useState("");
  const [loading, setLoading] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

  useEffect(() => {
    checkServerStatus();
  }, []);

  const checkServerStatus = async () => {
    try {
      const response = await fetch(`${api_url}/`);
      const data = await response.json();
      if (!data.archivos_inicializados) {
        setSnackbar({
          open: true,
          message: "Inicializando archivos desde la nube...",
          severity: "info"
        });
      }
    } catch (err) {
      console.error("Error verificando estado del servidor:", err);
    }
  };

  const handleSincronizar = async () => {
    setSyncing(true);
    setError(null);

    try {
      const response = await fetch(`${api_url}/sync`, {
        method: "POST"
      });

      if (!response.ok) {
        throw new Error("Error al sincronizar los archivos");
      }

      const resultado = await response.json();

      if (resultado.exitoso) {
        setSnackbar({
          open: true,
          message: `Archivos sincronizados: ${resultado.archivos_descargados}/${resultado.total_archivos}`,
          severity: "success"
        });
      } else {
        setSnackbar({
          open: true,
          message: `Error en sincronización: ${resultado.errores.join(", ")}`,
          severity: "error"
        });
      }
    } catch (err) {
      setSnackbar({
        open: true,
        message: "Error al sincronizar archivos",
        severity: "error"
      });
      console.error(err);
    } finally {
      setSyncing(false);
    }
  };

  const handleAplicar = async () => {
    if (!tipoBusqueda || !valorBusqueda) {
      setError("Por favor selecciona un tipo de búsqueda e ingresa un valor");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `${api_url}/data?type=${tipoBusqueda}&value=${encodeURIComponent(valorBusqueda)}`
      );

      if (!response.ok) {
        throw new Error("Error al obtener los datos");
      }

      const resultado = await response.json();
      console.log(resultado.data);
      if (resultado.data.length === 0) {
        setError(resultado.mensaje || "No se encontraron resultados");
        setDatos([]);
        setInfo(null);
      } else {
        setDatos(resultado.data);
        setInfo(resultado.info);
      }
    } catch (err) {
      setError("Error al conectar con el servidor. Asegúrate de que FastAPI esté ejecutándose.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleExportar = async () => {
    if (!tipoBusqueda || !valorBusqueda) {
      setError("No hay datos para exportar");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        `${api_url}/export?type=${tipoBusqueda}&value=${encodeURIComponent(valorBusqueda)}`,
        { method: "POST" }
      );

      if (!response.ok) {
        throw new Error("Error al exportar los datos");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      const fileName = "Traducción.xlsx";
      a.download = fileName;
      document.body.appendChild(a);
      a.click();

      // Esperar a que se complete la descarga
      setTimeout(async () => {
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);

        // Abrir carpeta de descargas usando el comando personalizado
        try {
          await invoke('open_downloads_folder');

          setSnackbar({
            open: true,
            message: "Archivo exportado y carpeta abierta",
            severity: "success"
          });
        } catch (openError) {
          console.error("Error al abrir carpeta:", openError);
          setSnackbar({
            open: true,
            message: "Archivo exportado correctamente",
            severity: "success"
          });
        }
      }, 1000);

    } catch (err) {
      setError("Error al exportar el archivo");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ height: "100vh", display: "flex", flexDirection: "column", bgcolor: "background.default" }}>
      <Container maxWidth="xl" sx={{ flex: 1, display: "flex", flexDirection: "column", py: 2, overflow: "hidden" }}>
        <Paper elevation={1} sx={{ p: 1.5, mb: 2, flexShrink: 0 }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <FormControl size="small" sx={{ minWidth: 180 }}>
              <InputLabel>Tipo de búsqueda</InputLabel>
              <Select
                value={tipoBusqueda}
                label="Tipo de búsqueda"
                onChange={(e) => setTipoBusqueda(e.target.value)}
              >
                <MenuItem value="embarque">Nº EMBARQUE</MenuItem>
                <MenuItem value="waybill">Air Waybill</MenuItem>
              </Select>
            </FormControl>

            <TextField
              fullWidth
              size="small"
              label="Buscar"
              variant="outlined"
              value={valorBusqueda}
              onChange={(e) => setValorBusqueda(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleAplicar()}
            />

            <Button
              variant="contained"
              startIcon={
                loading ? (
                  <CircularProgress size={16} color="inherit" />
                ) : (
                  <SearchIcon sx={{ fontSize: 16 }} />
                )
              }
              onClick={handleAplicar}
              disabled={loading}
              sx={{ minWidth: 100, whiteSpace: "nowrap" }}
            >
              {loading ? "Buscando..." : "Aplicar"}
            </Button>

            {datos.length > 0 && (
              <Button
                variant="outlined"
                startIcon={<FileDownloadIcon sx={{ fontSize: 16 }} />}
                onClick={handleExportar}
                sx={{ minWidth: 100, whiteSpace: "nowrap" }}
              >
                Exportar
              </Button>
            )}

            <Tooltip title="Sincronizar archivos desde SharePoint">
              <IconButton
                color="primary"
                onClick={handleSincronizar}
                disabled={syncing}
                sx={{ ml: 1 }}
              >
                {syncing ? <CircularProgress size={24} /> : <SyncIcon />}
              </IconButton>
            </Tooltip>
          </Stack>
        </Paper>

        {error && (
          <Alert severity="error" sx={{ mb: 2, flexShrink: 0 }} onClose={() => setError(null)}>
            {error}
          </Alert>
        )}

        {info && (
          <Grid container spacing={2} sx={{ mb: 2, flexShrink: 0 }}>
            <Grid size={{ xs: 6 }}>
              <Paper elevation={1} sx={{ p: 1.5 }}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    mb: 1,
                    pb: 0.75,
                    borderBottom: "2px solid",
                    borderColor: "primary.main",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    fontSize: "0.6875rem",
                  }}
                >
                  Información de Envío
                </Typography>
                <Table size="small">
                  <TableBody>
                    <TableRow sx={{ "&:last-child td": { border: 0 } }}>
                      <TableCell sx={{ fontWeight: 600, width: "35%", py: 0.75, px: 1 }}>
                        Transportista
                      </TableCell>
                      <TableCell sx={{ py: 0.75, px: 1 }}>{info.TRANSPORTISTA || "-"}</TableCell>
                    </TableRow>
                    <TableRow sx={{ "&:last-child td": { border: 0 } }}>
                      <TableCell sx={{ fontWeight: 600, py: 0.75, px: 1 }}>
                        Fecha Factura
                      </TableCell>
                      <TableCell sx={{ py: 0.75, px: 1 }}>{info["FECHA FACTURA"] ? moment(info["FECHA FACTURA"]).format('DD/MM/YYYY') : "-"}</TableCell>
                    </TableRow>
                    <TableRow sx={{ "&:last-child td": { border: 0 } }}>
                      <TableCell sx={{ fontWeight: 600, py: 0.75, px: 1 }}>
                        Nº Embarque
                      </TableCell>
                      <TableCell sx={{ py: 0.75, px: 1 }}>{info["Nº EMBARQUE"] || "-"}</TableCell>
                    </TableRow>
                    <TableRow sx={{ "&:last-child td": { border: 0 } }}>
                      <TableCell sx={{ fontWeight: 600, py: 0.75, px: 1 }}>
                        Air Waybill
                      </TableCell>
                      <TableCell sx={{ py: 0.75, px: 1 }}>{info["Air Waybill"] || "-"}</TableCell>
                    </TableRow>
                    <TableRow sx={{ "&:last-child td": { border: 0 } }}>
                      <TableCell sx={{ fontWeight: 600, py: 0.75, px: 1 }}>Marca</TableCell>
                      <TableCell sx={{ py: 0.75, px: 1 }}>{info.MARCA || "-"}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </Paper>
            </Grid>

            <Grid size={{ xs: 6 }}>
              <Paper elevation={1} sx={{ p: 1.5 }}>
                <Typography
                  variant="subtitle2"
                  sx={{
                    mb: 1,
                    pb: 0.75,
                    borderBottom: "2px solid",
                    borderColor: "primary.main",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    fontSize: "0.6875rem",
                  }}
                >
                  Información Comercial
                </Typography>
                <Table size="small">
                  <TableBody>
                    <TableRow sx={{ "&:last-child td": { border: 0 } }}>
                      <TableCell sx={{ fontWeight: 600, width: "35%", py: 0.75, px: 1 }}>
                        Proveedor
                      </TableCell>
                      <TableCell sx={{ py: 0.75, px: 1 }}>{info.PROVEEDOR || "-"}</TableCell>
                    </TableRow>
                    <TableRow sx={{ "&:last-child td": { border: 0 } }}>
                      <TableCell sx={{ fontWeight: 600, py: 0.75, px: 1 }}>
                        Incoterm
                      </TableCell>
                      <TableCell sx={{ py: 0.75, px: 1 }}>{info.INCOTERM || "-"}</TableCell>
                    </TableRow>
                    <TableRow sx={{ "&:last-child td": { border: 0 } }}>
                      <TableCell sx={{ fontWeight: 600, py: 0.75, px: 1 }}>
                        Forma de Pago
                      </TableCell>
                      <TableCell sx={{ py: 0.75, px: 1 }}>{info["FORMA DE PAGO"] || "-"}</TableCell>
                    </TableRow>
                    <TableRow sx={{ "&:last-child td": { border: 0 } }}>
                      <TableCell sx={{ fontWeight: 600, py: 0.75, px: 1 }}>
                        Estado
                      </TableCell>
                      <TableCell sx={{ py: 0.75, px: 1 }}>{info.ESTADO || "-"}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </Paper>
            </Grid>
          </Grid>
        )}

        <Paper elevation={1} sx={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {datos.length > 0 && (
            <Box sx={{ p: 1.5, borderBottom: 1, borderColor: "divider", flexShrink: 0 }}>
              <Chip
                label={`${datos.length} registro${datos.length !== 1 ? "s" : ""}`}
                size="small"
                color="primary"
                variant="outlined"
              />
            </Box>
          )}
          <TableContainer sx={{ flex: 1 }}>
            <Table stickyHeader size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Item</TableCell>
                  <TableCell>Cant</TableCell>
                  <TableCell>NºCompra</TableCell>
                  <TableCell>Factura</TableCell>
                  <TableCell>Código</TableCell>
                  <TableCell>Modelo</TableCell>
                  <TableCell>Descripción</TableCell>
                  <TableCell>Material</TableCell>
                  <TableCell>Uso</TableCell>
                  <TableCell sx={{ minWidth: 95 }}>País Origen</TableCell>
                  <TableCell>Moneda</TableCell>
                  <TableCell sx={{ minWidth: 90 }} align="right">
                    P. Unitario
                  </TableCell>
                  <TableCell sx={{ minWidth: 85 }} align="right">
                    Sub Total
                  </TableCell>
                  <TableCell align="right">Flete</TableCell>
                  <TableCell align="right">Total</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {datos.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={15} align="center" sx={{ py: 3 }}>
                      <Typography variant="body2" color="text.secondary">
                        No hay datos para mostrar. Realiza una búsqueda.
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  datos.map((row, index) => (
                    <TableRow key={index} hover>
                      <TableCell>{row.Item || "-"}</TableCell>
                      <TableCell>{row.Cant || "-"}</TableCell>
                      <TableCell>{row["Nº O.COMPRA"] || "-"}</TableCell>
                      <TableCell>{row.FACTURA || "-"}</TableCell>
                      <TableCell>{row.Codigo || "-"}</TableCell>
                      <TableCell>{row.Modelo || "-"}</TableCell>
                      <TableCell>{row.Descripcion || "-"}</TableCell>
                      <TableCell>{row.Material || "-"}</TableCell>
                      <TableCell>{row.Uso || "-"}</TableCell>
                      <TableCell>{row["País De Origen"] || "-"}</TableCell>
                      <TableCell>{row.Moneda || "-"}</TableCell>
                      <TableCell align="right">
                        {row["Precio Unitario"] ? row["Precio Unitario"].toFixed(2) : "-"}
                      </TableCell>
                      <TableCell align="right">
                        {row["Sub Total"] ? row["Sub Total"].toFixed(2) : "-"}
                      </TableCell>
                      <TableCell align="right">
                        {typeof row.Flete === "number" ? row.Flete.toFixed(2) : "-"}
                      </TableCell>
                      <TableCell align="right">
                        {row["Precio Total"] ? row["Precio Total"].toFixed(2) : "-"}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Container>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default App;