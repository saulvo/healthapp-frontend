import { IQueryList } from "@/types/common";
import { useCallback, useEffect, useRef, useState } from "react";

interface QueryResult<T> {
  count: number;
  rows: T[];
}

interface UseQueryListProps<T> {
  query: IQueryList;
  data: QueryResult<T>;
  fetcher: (query: IQueryList) => Promise<QueryResult<T>>;
}

export function useQueryList<T>({
  data: initialData,
  query: initialQuery,
  fetcher,
}: UseQueryListProps<T>) {
  const prevQueryRef = useRef(JSON.stringify(initialQuery));

  const [query, setQuery] = useState<IQueryList>(initialQuery);
  const [count, setCount] = useState<number>(initialData.count);
  const [list, setList] = useState<T[]>(initialData.rows);

  const fetchData = useCallback(
    async (params: IQueryList) => {
      try {
        return await fetcher(params);
      } catch (err) {
        console.error("useQueryList fetch error:", err);
      }
    },
    [fetcher],
  );

  const onFilter = useCallback((id: string) => {
    setQuery((curr) => ({
      ...curr,
      groupId: curr.groupId !== id ? id : "",
    }));
  }, []);

  const onLoadMore = useCallback(async () => {
    const { offset, limit } = query;
    const data = await fetchData({ ...query, offset: offset + limit });
    if (data) setList((curr) => [...curr, ...data.rows]);
  }, [query, fetchData]);

  useEffect(() => {
    if (prevQueryRef.current === JSON.stringify(query)) return;

    (async () => {
      const data = await fetchData(query);
      if (data) {
        setList(data.rows);
        setCount(data.count);
      }
    })();

    return () => {
      prevQueryRef.current = JSON.stringify(query);
    };
  }, [query, fetchData]);

  return {
    list,
    query,
    hasMore: list.length < count,
    onFilter,
    onLoadMore,
  };
}
