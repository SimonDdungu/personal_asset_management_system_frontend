"use client"

import { useDeleteNotification, useGetNotification } from "@/src/hooks/notifications/useNotifications";
import { formatDateTime } from "@/src/util/date_time/formatDateTime";
import RecordDetailView from "@/src/views/shared/RecordDetailView";

const NotificationDetailView = ({ id }: { id: string }) => {
  const { data, isLoading, isFetching, isError } = useGetNotification(id);
  const deleteNotification = useDeleteNotification();

  return (
    <RecordDetailView
      title="Notification"
      recordName={data?.title ?? "Notification"}
      basePath="/notifications"
      editPath={`/notifications/${id}/edit`}
      isLoading={isLoading}
      isFetching={isFetching}
      hasError={isError}
      isDeleting={deleteNotification.isPending}
      onDelete={() => deleteNotification.mutateAsync(id).then(() => undefined)}
    >
      {isError ? (
        <p role="alert" className="text-sm text-red-600">Could not load this notification.</p>
      ) : (
        <dl className="grid gap-5 sm:grid-cols-2">
          <div><dt className="text-gray-500">Type</dt><dd>{data?.type ?? "—"}</dd></div>
          <div><dt className="text-gray-500">Status</dt><dd>{data?.read ? "Read" : "Unread"}</dd></div>
          <div><dt className="text-gray-500">Related entity type</dt><dd>{data?.relatedEntityType ?? "—"}</dd></div>
          <div><dt className="text-gray-500">Related entity ID</dt><dd>{data?.relatedEntityId ?? "—"}</dd></div>
          <div><dt className="text-gray-500">Scheduled</dt><dd>{data?.scheduledDate ? formatDateTime(data.scheduledDate) : "—"}</dd></div>
          <div><dt className="text-gray-500">Sent</dt><dd>{data?.sentAt ? formatDateTime(data.sentAt) : "—"}</dd></div>
          <div className="sm:col-span-2"><dt className="text-gray-500">Message</dt><dd className="whitespace-pre-wrap">{data?.message ?? "—"}</dd></div>
          <div><dt className="text-gray-500">Created</dt><dd>{data?.createdAt ? formatDateTime(data.createdAt) : "—"}</dd></div>
          <div><dt className="text-gray-500">Updated</dt><dd>{data?.updatedAt ? formatDateTime(data.updatedAt) : "—"}</dd></div>
        </dl>
      )}
    </RecordDetailView>
  );
};

export default NotificationDetailView;
