import { Card, Text, Button } from "react-native-paper";

export default function EvidenciaCard({
  nombre,
  tipo,
  fecha,
  estado,
  onActualizar,
}) {
  return (
    <Card style={{ margin: 10 }}>
      <Card.Content>
        <Text variant="titleLarge">{nombre}</Text>
        <Text>Tipo: {tipo}</Text>
        <Text>Fecha: {fecha}</Text>
        <Text>Estado: {estado}</Text>

        <Button
          mode="contained"
          style={{ marginTop: 10 }}
          onPress={onActualizar}
        >
          Actualizar Estado
        </Button>
      </Card.Content>
    </Card>
  );
}














import { Appbar } from "react-native-paper";

export default function HeaderDashboard() {
  return (
    <Appbar.Header>
      <Appbar.Content
        title="Dashboard de Calificaciones"
        subtitle="Aprendiz: Hainer Martínez"
      />
    </Appbar.Header>
  );
}



