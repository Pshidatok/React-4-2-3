
import { Card, Text, Title } from "@mantine/core";

export function AboutPage() {
  return (
    <div className="about-page">
      <Card className="about-card" padding="lg" radius="md">
        <Title order={1}>R.</Title>

        <Text>
          Привет! Я Frontend-разработчик. Изучаю JavaScript,
          React и TypeScript. Разрабатываю пользовательские
          интерфейсы и работаю с Redux Toolkit.
        </Text>
      </Card>
    </div>
  );
}
