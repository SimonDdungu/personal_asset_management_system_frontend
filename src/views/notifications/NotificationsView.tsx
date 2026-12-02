"use client"

import { BlueButton, WhiteButton } from "@/src/components/ui";
import TextSearchInput from "@/src/components/ui/input/TextSearchInput";
import { LegacyColumnDef } from "@tanstack/react-table/legacy";
import { useGetNotifications } from "@/src/hooks/notifications/useNotifications";
import { NotificationSearchFilter, NotificationSearchResponse } from "@/src/interfaces/notification/notificationTypes";
import { PaginationFilters } from "@/src/interfaces/pagination/paginationFilters";
import RecordListView from "@/src/views/shared/RecordListView";
import { formatDateTime } from "@/src/util/date_time/formatDateTime";
import { Search } from "lucide-react";
import { useState } from "react";

type NotificationFilters = NotificationSearchFilter & PaginationFilters;

const columns: LegacyColumnDef<NotificationSearchResponse>[] = [
  { accessorKey: "title", header: "Title" },
  { accessorKey: "type", header: "Type" },
  { accessorKey: "relatedEntityType", header: "Related to", cell: ({ row }) => row.original.relatedEntityType ?? "—" },
  { accessorKey: "scheduledDate", header: "Scheduled", cell: ({ row }) => row.original.scheduledDate ? formatDateTime(row.original.scheduledDate) : "—" },
  { accessorKey: "read", header: "Status", cell: ({ row }) => row.original.read ? "Read" : "Unread" },
];

const NotificationsView = () => {
  const [draft, setDraft] = useState<NotificationSearchFilter>({});
  const [filters, setFilters] = useState<NotificationFilters>({ page: 0, size: 10 });
  const { data, isLoading, isFetching, isError } = useGetNotifications(filters);
  const changeFilter = (key: keyof NotificationSearchFilter, value: string | number | undefined) => {
    setDraft((current) => ({ ...current, [key]: value || undefined }));
  };
  const applyFilters = () => setFilters({ ...draft, page: 0, size: 10 });
  const clearFilters = () => {
    setDraft({});
    setFilters({ page: 0, size: 10 });
  };

  return (
    <RecordListView
      title="Notifications"
      basePath="/notifications"
      createPath="/notifications/new"
      createLabel="Add Notification"
      columns={columns}
      data={data}
      isLoading={isLoading}
      isFetching={isFetching}
      error={isError}
      page={filters.page ?? 0}
      onPageChange={(page) => setFilters((current) => ({ ...current, page }))}
      filters={
        <>
          <div className="mb-3 grid gap-x-5 sm:grid-cols-2 lg:grid-cols-3">
            <TextSearchInput name="title" label="Title" placeholder="Search title" value={draft.title ?? ""} onChange={(value) => changeFilter("title", value)} />
            <TextSearchInput name="type" label="Type" placeholder="Search type" value={draft.type ?? ""} onChange={(value) => changeFilter("type", value)} />
            <TextSearchInput name="relatedEntityType" label="Related entity type" placeholder="e.g. ASSET" value={draft.relatedEntityType ?? ""} onChange={(value) => changeFilter("relatedEntityType", value)} />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">Results: {data?.totalElements ?? 0}</span>
            <div className="flex gap-3">
              <BlueButton label="Search" icon={Search} onClick={applyFilters} />
              <WhiteButton label="Clear" onClick={clearFilters} />
            </div>
          </div>
        </>
      }
    />
  );
};

export default NotificationsView;
