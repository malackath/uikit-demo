import { Avatar } from "@/components/Avatar";
import { Badge } from "@/components/Badge";
import { Body } from "@/components/Body";
import { Button } from "@/components/Button";
import { Caption } from "@/components/Caption";
import { CategoryTile } from "@/components/CategoryTile";
import { Chip } from "@/components/Chip";
import { Heading } from "@/components/Heading";
import { ListCell } from "@/components/ListCell";
import { Rating } from "@/components/Rating";
import { StatTile } from "@/components/StatTile";
import { Subheading } from "@/components/Subheading";

export default function Page() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--sp-8)",
        background: "var(--bg)",
        color: "var(--content)",
        paddingTop: "var(--sp-8)",
        paddingBottom: "var(--sp-8)",
        paddingLeft: "var(--sp-6)",
        paddingRight: "var(--sp-6)",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--sp-5)",
          paddingTop: "var(--sp-8)",
          paddingBottom: "var(--sp-8)",
        }}
      >
        <Heading text={"Profesionales cerca, en minutos"} />
        <Body text={"Encontrá al indicado y reservá sin llamadas ni esperas."} />
        <div style={{ display: "flex", gap: "var(--sp-4)" }}>
          <Button label={"Empezar ahora"} variant={"primary"} />
          <Chip label={"Gratis los primeros 30 días"} />
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--sp-5)" }}>
        <Subheading text={"Todo lo que necesitás"} />
        <div style={{ display: "flex", gap: "var(--sp-5)" }}>
          <CategoryTile label={"Plomería"} icon={"ti ti-droplet"} />
          <CategoryTile label={"Electricidad"} icon={"ti ti-bolt"} />
          <CategoryTile label={"Pintura"} icon={"ti ti-brush"} />
        </div>
      </div>
      <div style={{ display: "flex", gap: "var(--sp-5)" }}>
        <StatTile value={"4.9"} label={"Calificación media"} />
        <StatTile value={"8k+"} label={"Profesionales"} />
        <StatTile value={"15min"} label={"Respuesta media"} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--sp-4)" }}>
        <Subheading text={"Lo que dicen"} />
        <div style={{ display: "flex", gap: "var(--sp-4)" }}>
          <Avatar src={""} alt={"Camila"} />
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--sp-1)" }}>
            <ListCell title={"Camila D."} subtitle={"Reservó una electricista"} />
            <Rating value={"5.0"} />
          </div>
        </div>
      </div>
      <div style={{ display: "flex", gap: "var(--sp-4)" }}>
        <Caption text={"© 2026 NuncaTeFalla"} />
        <Badge label={"Beta"} />
      </div>
    </div>
  );
}
