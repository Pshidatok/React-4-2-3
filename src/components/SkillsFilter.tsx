import { Button, Pill, Text, TextInput } from "@mantine/core";
import { useState, type SubmitEvent } from "react";
import { useFilters } from "../hooks/useFilters";

export function SkillsFilter() {
  const { filters, setFilters } = useFilters();
  const { skills } = filters;
  const [value, setValue] = useState("");

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const skill = value.trim();
    if (skill && !skills.includes(skill)) {
      setFilters({ skills: [...skills, skill] });
    }
    setValue("");
  };

  return (
    <div>
      <Text className="skills-label">Ключевые навыки</Text>

      <form className="skill-form" onSubmit={handleSubmit}>
        <TextInput
          className="skill-input"
          placeholder="Добавить навык..."
          value={value}
          onChange={event => setValue(event.currentTarget.value)}
        />

        <Button
          className="skill-button"
          type="submit"
          aria-label="Добавить навык"
        >
          +
        </Button>
      </form>

      <div className="skills-list">
        {skills.map(skill => (
          <Pill
            key={skill}
            className="skill-pill"
            maw="100%"
            withRemoveButton
            onRemove={() =>
              setFilters({ skills: skills.filter(item => item !== skill) })
            }
          >
            {skill}
          </Pill>
        ))}
      </div>
    </div>
  );
}
