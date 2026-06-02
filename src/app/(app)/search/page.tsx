"use client";

import { EmptyState } from "@/components/EmptyState";
import { ErrorView } from "@/components/ErrorView";
import { Input } from "@/components/Input";
import { PageHeader } from "@/components/PageHeader";
import { ScreenContainer } from "@/components/ScreenContainer";
import { Spinner } from "@/components/Spinner";
import { TaskListCard } from "@/components/TaskListCard";
import { useListSearch } from "@/hooks/useListSearch";

export default function SearchPage() {
  const { query, setQuery, results, loading, error, searched, retry } = useListSearch();

  return (
    <ScreenContainer>
      <PageHeader title="Buscar" subtitle="Encuentra una lista por nombre. Busca solo listas, no tareas." />

      <Input
        ariaLabel="Buscar listas"
        type="search"
        placeholder="Buscar listas..."
        value={query}
        onChange={setQuery}
      />

      <div className="mt-4 flex flex-1 flex-col">
        {loading ? (
          <div className="flex flex-1 items-center justify-center py-16">
            <Spinner size={28} />
          </div>
        ) : error ? (
          <ErrorView message={error} onRetry={retry} />
        ) : !searched ? (
          <EmptyState
            icon="magnifyingglass"
            title="Busca tus listas"
            message="Escribe el nombre de una lista para encontrarla."
          />
        ) : results.length === 0 ? (
          <EmptyState
            icon="magnifyingglass"
            title="Sin resultados"
            message={`Ninguna lista coincide con "${query.trim()}".`}
          />
        ) : (
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {results.map((item) => (
              <li key={item.id}>
                <TaskListCard item={item} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </ScreenContainer>
  );
}
