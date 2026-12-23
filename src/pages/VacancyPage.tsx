import { Alert, Card, Loader, Text, Title } from "@mantine/core";
import { useParams } from "react-router";
import { JobCard } from "../components/JobCard";
import { useGetJobQuery } from "../store/jobsApi";

export function VacancyPage() {
  const { id = "" } = useParams();
  const { data: job, isFetching, isError } = useGetJobQuery(id);

  if (isFetching) {
    return (
      <div className="job-status">
        <Loader size="xl" color="blue" />
      </div>
    );
  }

  if (isError || !job) {
    return (
      <Alert color="red" title="Ошибка">
        Не удалось загрузить вакансию
      </Alert>
    );
  }

  return (
    <div className="vacancy">
      <JobCard job={job} withButton={false} />

      <Card className="vacancy-section" padding="lg" radius="md">
        <Title order={2} size="h3">
          Компания
        </Title>
        <Text className="vacancy-text">{job.about_company}</Text>
      </Card>

      <Card className="vacancy-section" padding="lg" radius="md">
        <Title order={2} size="h3">
          О вакансии
        </Title>
        <Text className="vacancy-text">{job.description}</Text>
      </Card>
    </div>
  );
}
