import { useState } from "react";
import { ScrollView, View } from "react-native";
import {
  Provider as PaperProvider,
  ProgressBar,
  Text,
  Menu,
  Button,
} from "react-native-paper";

import HeaderDashboard from "./src/components/HeaderDashboard";
import EvidenciaCard from "./src/components/EvidenciaCard";

export default function App() {
  const [menuVisible, setMenuVisible] = useState(false);
  const [resultado, setResultado] = useState("Resultado 1");

  const [evidencias, setEvidencias] = useState([
    {
      nombre: "Evidencia 1",
      tipo: "Conocimiento",
      fecha: "12/58/2100",
      estado: "Pendiente",
    },
    {
      nombre: "Evidencia 2",
      tipo: "Desempeño",
      fecha: "12/09/2086",
      estado: "Pendiente",
    },
    {
      nombre: "Evidencia 3",
      tipo: "Producto",
      fecha: "17/08/2526",
      estado: "Pendiente",
    },
    {
      nombre: "Evidencia 4",
      tipo: "Conocimiento",
      fecha: "16/08/2026",
      estado: "Pendiente",
    },
    {
      nombre: "Evidencia 5",
      tipo: "Producto",
      fecha: "18/08/2026",
      estado: "Pendiente",
    },
  ]);

  const actualizarEstado = (index) => {
    const copia = [...evidencias];

    copia[index].estado = "Aprobada";

    setEvidencias(copia);
  };

  const aprobadas = evidencias.filter(
    (e) => e.estado === "Aprobada"
  ).length;

  const progreso = aprobadas / evidencias.length;

  return (
    <PaperProvider>
      <HeaderDashboard />

      <ScrollView>

        <View style={{ margin: 15 }}>
          <Menu
            visible={menuVisible}
            onDismiss={() => setMenuVisible(false)}
            anchor={
              <Button
                mode="outlined"
                onPress={() => setMenuVisible(true)}
              >
                {resultado}
              </Button>
            }
          >
            <Menu.Item
              onPress={() => {
                setResultado("Resultado 1");
                setMenuVisible(false);
              }}
              title="Resultado 1"
            />

            <Menu.Item
              onPress={() => {
                setResultado("Resultado 2");
                setMenuVisible(false);
              }}
              title="Resultado 2"
            />

            <Menu.Item
              onPress={() => {
                setResultado("Resultado 3");
                setMenuVisible(false);
              }}
              title="Resultado 3"
            />
          </Menu>
        </View>

        {evidencias.map((item, index) => (
          <EvidenciaCard
            key={index}
            nombre={item.nombre}
            tipo={item.tipo}
            fecha={item.fecha}
            estado={item.estado}
            onActualizar={() => actualizarEstado(index)}
          />
        ))}

        <View style={{ margin: 15 }}>
          <Text variant="titleMedium">
            Progreso: {Math.round(progreso * 100)}%
          </Text>

          <ProgressBar
            progress={progreso}
            style={{ marginTop: 10 }}
          />
        </View>

      </ScrollView>
    </PaperProvider>
  );
}