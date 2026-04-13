# Documento Técnico: Análisis de Lógica y Fórmulas (Sistema Legacy Casucci)

## 1. Fórmulas Matemáticas Base

A partir del análisis del código fuente VB6, se han extraído las siguientes fórmulas fundamentales utilizadas para el cálculo de propiedades físicas de los tubos y accesorios:

### 1.1. Presión de Ruptura (Burst Pressure)
La presión a la cual el tubo fallará estructuralmente se calcula mediante una adaptación de la fórmula de Barlow:
```text
Pr = ((2 * e * 100 * Rt) / D) / 1408
```
**Donde:**
*   `Pr` = Presión de ruptura en Kg/cm²
*   `e` = Espesor de la pared del tubo en mm (`esptubo` / `pamil` / `papul`)
*   `D` = Diámetro exterior del tubo en mm (`diatubo` / `aimil` / `qqpul`)
*   `Rt` = Resistencia a la tracción del material (`rtr`). Toma valores como `46225` o `76950` dependiendo de la aleación.
*   `1408` = Factor de conversión de unidades (aproximación de 14.22 psi a Kg/cm² con ajustes de escala).

### 1.2. Presión Máxima de Trabajo (Working Pressure)
Se determina aplicando un Factor de Seguridad (FS) a la Presión de Ruptura, dependiendo de la Condición Operativa (CO):
```text
Pt = Pr / FS
```
**Condiciones Operativas:**
*   **CO-1:** FS = 4 (Muy pequeños picos de presión y vibraciones mecánicas despreciables).
*   **CO-2:** FS = 6 (Picos de presión medianos, 40-75% de la presión de trabajo, y considerables vibraciones).
*   **CO-3:** FS = 8 (Grandes picos de presión, 75-150%, y muy fuertes vibraciones mecánicas).

### 1.3. Peso por Metro Lineal
Fórmula para calcular el peso del tubo por metro de longitud:
```text
P = 0.02466 * (D - e) * e
```
**Donde:**
*   `P` = Peso en Kg/m
*   `D` = Diámetro exterior en mm
*   `e` = Espesor de pared en mm
*   `0.02466` = Constante de densidad volumétrica para el acero/aleaciones estándar.

---

## 2. Lógica de Variables y Estructuras de Datos

### 2.1. O-Rings (Diseño de Alojamiento)
El sistema calcula las dimensiones del alojamiento basándose en el diámetro del eje (`di`) y la sección del O-Ring (`b1max`).
*   **Secciones estándar (mm):** 1.78, 2.62, 3.53, 5.33, 6.99
*   El diámetro interior del O-ring debe coincidir o ser ligeramente menor que la medida del eje.

### 2.2. Generación de Código Casucci (TUBULAR, TEE, CRUZ, etc.)
El código del producto se ensambla concatenando identificadores:
1.  **Familia/Tipo:** `R` (Recto), `C` (Codo), `2T` / `3T` (Tee), `CZ` (Cruz), `P` (Pasachapa), `R-D-` (Tubular).
2.  **Diámetros (Tubos 1, 2, 3, 4):** Se concatenan separados por guiones (ej. `-1/4-5/16`).
3.  **Roscas:** `N.P.T.`, `B.S.P.T.`, `B.S.P.P.`.
4.  **Tipo de Rosca:** `Macho` (`G`), `Hembra` (`GH`).
5.  **Materiales:** `-B` (Bronce), `-S` (Acero al Carbono), `-SS` (Acero Inoxidable).

### 2.3. Instrumentación (Calibración Presión/Corriente)
Relación lineal estándar para transmisores:
*   **Señal de entrada:** 0.200 a 1.000 Kg/cm² (o 3 a 15 psi).
*   **Señal de salida:** 4.0 a 20.0 mA.
