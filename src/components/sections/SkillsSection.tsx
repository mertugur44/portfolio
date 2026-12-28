import { SKILL_MAPPINGS, SKILLS_HEADER } from "@/lib/data";
import { SkillsBowlClient } from "@/components/sections/SkillsBowlClient";

export function SkillsSection() {
  return (
    <SkillsBowlClient
      heading={SKILLS_HEADER.heading}
      description={SKILLS_HEADER.description}
      skills={SKILL_MAPPINGS}
    />
  );
}
