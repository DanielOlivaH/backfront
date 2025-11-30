import { useState } from 'react'
import {
  Container,
  TextField,
  Grid,
  Typography,
  RadioGroup,
  FormControlLabel,
  Radio,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Rating,
  Checkbox,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from '@mui/material'

export default function AppGrid() {
  const [data, setData] = useState({
    nombre: '',
    apellidos: '',
    edad: '',
    genero: '',
    lenguaje: '',
    valoracion: 0,
    condiciones: false,
  })

  const [dialogOpen, setDialogOpen] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setData({ ...data, [name]: value })
  }

  const handleGeneroChange = (e) => {
    setData({ ...data, genero: e.target.value })
  }

  const handleSelectChange = (e) => {
    setData({ ...data, lenguaje: e.target.value })
  }

  const handleRatingChange = (e, newValue) => {
    setData({ ...data, valoracion: newValue || 0 })
  }

  const handleCheckboxChange = (e) => {
    setData({ ...data, condiciones: e.target.checked })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(data)
    setDialogOpen(true)
  }

  const handleClear = () => {
    setData({
      nombre: '',
      apellidos: '',
      edad: '',
      genero: '',
      lenguaje: '',
      valoracion: 0,
      condiciones: false,
    })
  }

  const handleCloseDialog = () => {
    setDialogOpen(false)
  }

  return (
    <Container component="main" maxWidth="sm" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Formulario de Encuesta
      </Typography>

      <form onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              required
              fullWidth
              label="Nombre"
              name="nombre"
              value={data.nombre}
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              required
              fullWidth
              label="Apellidos"
              name="apellidos"
              value={data.apellidos}
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              required
              fullWidth
              type="number"
              label="Edad"
              name="edad"
              value={data.edad}
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography variant="subtitle1">Género</Typography>
            <RadioGroup
              row
              name="genero"
              value={data.genero}
              onChange={handleGeneroChange}
            >
              <FormControlLabel value="masculino" control={<Radio required />} label="Masculino" />
              <FormControlLabel value="femenino" control={<Radio required />} label="Femenino" />
              <FormControlLabel value="otro" control={<Radio required />} label="Otro" />
            </RadioGroup>
          </Grid>

          <Grid item xs={12}>
            <FormControl fullWidth required>
              <InputLabel id="select-label">Lenguaje favorito</InputLabel>
              <Select
                labelId="select-label"
                value={data.lenguaje}
                label="Lenguaje favorito"
                onChange={handleSelectChange}
              >
                <MenuItem value="Java">Java</MenuItem>
                <MenuItem value="Python">Python</MenuItem>
                <MenuItem value="JavaScript">JavaScript</MenuItem>
                <MenuItem value="C#">C#</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12}>
            <Typography variant="subtitle1">Valoración</Typography>
            <Rating
              name="valoracion"
              value={data.valoracion}
              onChange={handleRatingChange}
            />
          </Grid>

          <Grid item xs={12}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={data.condiciones}
                  onChange={handleCheckboxChange}
                />
              }
              label="Acepto las condiciones"
            />
          </Grid>

          <Grid item xs={12} display="flex" justifyContent="space-between">
            <Button
              type="submit"
              variant="contained"
              color="primary"
              disabled={!data.condiciones}
            >
              Enviar
            </Button>

            <Button
              type="button"
              variant="outlined"
              color="secondary"
              onClick={handleClear}
            >
              Limpiar
            </Button>
          </Grid>
        </Grid>
      </form>

      <Dialog open={dialogOpen} onClose={handleCloseDialog}>
        <DialogTitle>Confirmación</DialogTitle>
        <DialogContent>
          <DialogContentText>
            ¿Deseas enviar los datos del formulario?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>No</Button>
          <Button onClick={handleCloseDialog} autoFocus>
            Sí
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  )
}