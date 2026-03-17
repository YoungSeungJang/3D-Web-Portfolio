import LinkLine from "./LinkLine";

type SectionLinksProps = {
  activeLabel: "INTRO" | "SKILLS" | "PROJECTS" | "CONTACT";
};

const SectionLinks = ({ activeLabel }: SectionLinksProps) => {
  const center: [number, number, number] = [0, 0.015, 0];

  const panels = [
    {
      label: "INTRO" as const,
      position: [-2, 0.015, -2] as [number, number, number],
    },
    {
      label: "SKILLS" as const,
      position: [2, 0.015, -2] as [number, number, number],
    },
    {
      label: "PROJECTS" as const,
      position: [-2, 0.015, 2] as [number, number, number],
    },
    {
      label: "CONTACT" as const,
      position: [2, 0.015, 2] as [number, number, number],
    },
  ];

  return (
    <group>
      {panels.map((panel) => (
        <LinkLine
          key={panel.label}
          from={center}
          to={panel.position}
          active={panel.label === activeLabel}
        />
      ))}
    </group>
  );
};

export default SectionLinks;
