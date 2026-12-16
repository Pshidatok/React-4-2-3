
import { Button, Card, Text, Title } from "@mantine/core";
import { Link } from "react-router";

export function NotFoundPage() {
  return (
    <div className="not-found-wrapper">
      <Card
        className="not-found-card"
        padding="lg"
        radius="md"
      >
        <div className="not-found-header">
          <div>
            <Title order={1} size="h2">
              Упс! Такой страницы
              <br />
              не существует
            </Title>

            <Text className="not-found-text">
              Давайте перейдём к началу.
            </Text>
          </div>

          <Button
            component={Link}
            to="/vacancies/moscow"
            size="sm"
          >
            На главную
          </Button>
        </div>

        <iframe
          className="not-found-gif"
          src="https://tenor.com/embed/12536795"
          title="Грустный кот"
          allowFullScreen
        />
      </Card>
    </div>
  );
}
