import { Alert, Loader, Pagination, Text } from "@mantine/core";
import { setPage } from "../store/filtersSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { useGetJobsQuery } from "../store/jobsApi";
import { JobCard } from "./JobCard";

export function JobList() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector(state => state.filters);

  const { data, isFetching, isError } = useGetJobsQuery(filters);

  if (isFetching) {
    return (
      <div className="job-status">
        <Loader size="xl" color="blue" />
      </div>
    );
  }

  if (isError) {
    return (
      <Alert color="red" title="Ошибка">
        Не удалось загрузить вакансии
      </Alert>
    );
  }

  const items = data?.jobs ?? [];
  const totalPages = data?.pagination.totalPages ?? 0;

  if (items.length === 0) {
    return <Text className="job-empty">Ничего не найдено</Text>;
  }

  return (
    <>
      <div className="job-list">
        {items.map(job => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <Pagination
            total={totalPages}
            value={filters.page}
            onChange={page => dispatch(setPage(page))}
            color="blue"
          />
        </div>
      )}
    </>
  );
}