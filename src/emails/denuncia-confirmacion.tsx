import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Section,
  Text,
} from "react-email";

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL ||
  process.env.BASE_URL ||
  "https://masinsectos.org";

interface DenunciaConfirmacionEmailProps {
  codigoSeguimiento: string;
  nombre?: string | null;
  esAnonima: boolean;
  urgenciaLabel: string;
  tiposInvertebradoLabels: string[];
  motivosLabels: string[];
  tipoUbicacionLabel: string;
  ubicacionDetalle: string;
  fechaHechoTexto: string;
  relato: string;
  cantidadEvidencias: number;
}

export function DenunciaConfirmacionEmail({
  codigoSeguimiento,
  nombre,
  esAnonima,
  urgenciaLabel,
  tiposInvertebradoLabels,
  motivosLabels,
  tipoUbicacionLabel,
  ubicacionDetalle,
  fechaHechoTexto,
  relato,
  cantidadEvidencias,
}: DenunciaConfirmacionEmailProps) {
  const saludo = !esAnonima && nombre ? `Hola, ${nombre}:` : "Hola:";
  const previewText = `Hemos recibido tu denuncia (${codigoSeguimiento}) — Fundación Más Insectos`;

  return (
    <Html lang="es" dir="ltr">
      <Head />
      <Preview>{previewText}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={header}>
            <table
              role="presentation"
              border={0}
              cellPadding={0}
              cellSpacing={0}
              style={brandTable}
            >
              <tbody>
                <tr>
                  <td style={brandIconCell}>
                    <div style={iconWrapper}>
                      <Img
                        src={`${BASE_URL}/apple-touch-icon.png`}
                        width="42"
                        height="42"
                        alt="Isotipo Más Insectos"
                        style={iconImg}
                      />
                    </div>
                  </td>
                  <td style={brandTextCell}>
                    <div style={brandMas}>MÁS</div>
                    <div style={brandInsectos}>Insectos</div>
                  </td>
                </tr>
              </tbody>
            </table>
            <Text style={subLogoText}>Canal de Denuncias</Text>
          </Section>

          <Section style={content}>
            <Heading style={h1}>Recibimos tu denuncia</Heading>
            <Text style={paragraph}>{saludo}</Text>
            <Text style={paragraph}>
              Confirmamos que tu reporte fue registrado correctamente en el{" "}
              <strong>Canal de Denuncias de Fundación Más Insectos</strong>.
              Agradecemos tu compromiso con la protección de los invertebrados.
            </Text>

            <Section style={codeBox}>
              <Text style={codeLabel}>Código de seguimiento</Text>
              <Text style={codeValue}>{codigoSeguimiento}</Text>
              {esAnonima && (
                <Text style={anonNote}>
                  Tu denuncia fue registrada bajo modalidad anónima.
                </Text>
              )}
            </Section>

            <Section style={summaryBox}>
              <Text style={boxTitle}>Resumen de tu denuncia</Text>

              <div style={fieldGroup}>
                <Text style={fieldLabel}>Nivel de urgencia</Text>
                <Text style={fieldValue}>{urgenciaLabel}</Text>
              </div>

              <div style={fieldGroup}>
                <Text style={fieldLabel}>Invertebrados involucrados</Text>
                <Text style={fieldValue}>
                  {tiposInvertebradoLabels.join(", ")}
                </Text>
              </div>

              <div style={fieldGroup}>
                <Text style={fieldLabel}>Motivos reportados</Text>
                <Text style={fieldValue}>{motivosLabels.join(", ")}</Text>
              </div>

              <div style={fieldGroup}>
                <Text style={fieldLabel}>Ubicación ({tipoUbicacionLabel})</Text>
                <Text style={fieldValue}>{ubicacionDetalle}</Text>
              </div>

              <div style={fieldGroup}>
                <Text style={fieldLabel}>Fecha del hecho</Text>
                <Text style={fieldValue}>{fechaHechoTexto}</Text>
              </div>

              <div style={fieldGroup}>
                <Text style={fieldLabel}>Evidencias adjuntas</Text>
                <Text style={fieldValue}>
                  {cantidadEvidencias === 0
                    ? "Sin archivos adjuntos"
                    : `${cantidadEvidencias} ${cantidadEvidencias === 1 ? "archivo adjunto" : "archivos adjuntos"}`}
                </Text>
              </div>

              <div style={fieldGroupLast}>
                <Text style={fieldLabel}>Relato</Text>
                <Text style={quoteText}>&ldquo;{relato}&rdquo;</Text>
              </div>
            </Section>

            <Heading as="h2" style={h2}>
              ¿Qué sucede ahora?
            </Heading>
            <Text style={paragraph}>
              Nuestro equipo revisará los antecedentes y las evidencias
              aportadas para evaluar las acciones de orientación, derivación o
              incidencia correspondientes. Conserva tu código{" "}
              <strong>{codigoSeguimiento}</strong> como referencia.
            </Text>

            <Section style={ctaSection}>
              <Link href={`${BASE_URL}/denuncias`} style={button}>
                Ir al Canal de Denuncias
              </Link>
            </Section>
          </Section>

          <Hr style={hr} />

          <Section style={footer}>
            <Text style={footerText}>
              <strong>Fundación Más Insectos (+ Insectos)</strong>
              <br />
              Temuco, Región de La Araucanía, Chile
              <br />
              Conservación, educación e incidencia jurídica para los
              invertebrados.
            </Text>
            <Text style={footerLink}>
              <Link href={BASE_URL} style={linkStyle}>
                masinsectos.org
              </Link>
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

const main = {
  backgroundColor: "#f8fafc",
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif',
};

const container = {
  margin: "0 auto",
  padding: "32px 16px",
  maxWidth: "580px",
};

const header = {
  backgroundColor: "#120a2d",
  borderRadius: "16px 16px 0 0",
  padding: "28px 24px",
  textAlign: "center" as const,
};

const brandTable = {
  margin: "0 auto",
  textAlign: "left" as const,
};

const brandIconCell = {
  verticalAlign: "middle" as const,
  paddingRight: "12px",
};

const iconWrapper = {
  backgroundColor: "#ffffff",
  borderRadius: "10px",
  padding: "4px",
  display: "inline-block",
  lineHeight: "0",
};

const iconImg = {
  display: "block",
  borderRadius: "6px",
};

const brandTextCell = {
  verticalAlign: "middle" as const,
  textAlign: "left" as const,
};

const brandMas = {
  color: "#34d399",
  fontSize: "12px",
  fontWeight: "800",
  letterSpacing: "0.15em",
  textTransform: "uppercase" as const,
  lineHeight: "1",
};

const brandInsectos = {
  color: "#ffffff",
  fontSize: "24px",
  fontWeight: "900",
  letterSpacing: "-0.04em",
  lineHeight: "1.1",
  marginTop: "2px",
};

const subLogoText = {
  margin: "12px 0 0 0",
  color: "#ede9fe",
  fontSize: "12px",
  textTransform: "uppercase" as const,
  letterSpacing: "0.15em",
};

const content = {
  backgroundColor: "#ffffff",
  padding: "32px 28px",
  borderLeft: "1px solid #cbd5e1",
  borderRight: "1px solid #cbd5e1",
};

const h1 = {
  color: "#18181b",
  fontSize: "22px",
  fontWeight: "800",
  margin: "0 0 16px 0",
  lineHeight: "1.3",
};

const h2 = {
  color: "#18181b",
  fontSize: "16px",
  fontWeight: "700",
  margin: "24px 0 10px 0",
};

const paragraph = {
  color: "#52525b",
  fontSize: "14px",
  lineHeight: "1.6",
  margin: "0 0 16px 0",
};

const codeBox = {
  backgroundColor: "#ede9fe",
  borderRadius: "12px",
  border: "1px solid #ddd6fe",
  padding: "16px 20px",
  margin: "20px 0",
  textAlign: "center" as const,
};

const codeLabel = {
  margin: "0 0 4px 0",
  fontSize: "11px",
  fontWeight: "700",
  textTransform: "uppercase" as const,
  letterSpacing: "0.1em",
  color: "#4c1d95",
};

const codeValue = {
  margin: "0",
  fontSize: "20px",
  fontWeight: "800",
  letterSpacing: "0.06em",
  color: "#4c1d95",
  fontFamily: "monospace",
};

const anonNote = {
  margin: "8px 0 0 0",
  fontSize: "12px",
  color: "#5b21b6",
};

const summaryBox = {
  backgroundColor: "#f8fafc",
  borderRadius: "12px",
  border: "1px solid #cbd5e1",
  padding: "18px 20px",
  margin: "20px 0",
};

const boxTitle = {
  margin: "0 0 12px 0",
  fontSize: "13px",
  fontWeight: "700",
  textTransform: "uppercase" as const,
  letterSpacing: "0.08em",
  color: "#4c1d95",
  borderBottom: "1px solid #e2e8f0",
  paddingBottom: "6px",
};

const fieldGroup = {
  margin: "0 0 10px 0",
};

const fieldGroupLast = {
  margin: "0",
};

const fieldLabel = {
  color: "#6b7280",
  fontSize: "11px",
  textTransform: "uppercase" as const,
  letterSpacing: "0.05em",
  margin: "0 0 2px 0",
  fontWeight: "600",
};

const fieldValue = {
  color: "#18181b",
  fontSize: "14px",
  margin: "0",
  fontWeight: "500",
};

const quoteText = {
  color: "#18181b",
  fontSize: "13px",
  fontStyle: "italic",
  lineHeight: "1.6",
  backgroundColor: "#ffffff",
  border: "1px solid #cbd5e1",
  borderRadius: "8px",
  padding: "12px",
  margin: "4px 0 0 0",
};

const ctaSection = {
  textAlign: "center" as const,
  margin: "28px 0 12px 0",
};

const button = {
  backgroundColor: "#7c3aed",
  borderRadius: "8px",
  color: "#ffffff",
  fontSize: "13px",
  fontWeight: "700",
  textDecoration: "none",
  textAlign: "center" as const,
  display: "inline-block",
  padding: "12px 24px",
  textTransform: "uppercase" as const,
  letterSpacing: "0.08em",
};

const hr = {
  borderColor: "#cbd5e1",
  margin: "0",
};

const footer = {
  backgroundColor: "#f8fafc",
  borderRadius: "0 0 16px 16px",
  border: "1px solid #cbd5e1",
  borderTop: "none",
  padding: "20px 24px",
  textAlign: "center" as const,
};

const footerText = {
  color: "#6b7280",
  fontSize: "11px",
  lineHeight: "1.5",
  margin: "0 0 8px 0",
};

const footerLink = {
  margin: "0",
};

const linkStyle = {
  color: "#7c3aed",
  fontSize: "11px",
  fontWeight: "600",
  textDecoration: "underline",
};
