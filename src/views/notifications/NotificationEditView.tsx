"use client"

import { BlueButton, WhiteButton } from "@/src/components/ui";
import FullScreenLoadingSpinner from "@/src/components/ui/loading_state/FullScreenLoadingSpinner";
import { useGetNotification, useUpdateNotification } from "@/src/hooks/notifications/useNotifications";
import NotificationEditFields from "@/src/views/notifications/components/NotificationEditFields";
import RecordFormError from "@/src/views/shared/RecordFormError";
import { UpdateNotificationFormData, updateNotificationSchema } from "@/src/validation/notification/notification_Validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";

const toLocalDateTime = (value?: string) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 16);
};

const toIsoDateTime = (value: string) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toISOString();
};

const NotificationEditView = ({ id }: { id: string }) => {
  const router = useRouter();
  const { data, isLoading, isError } = useGetNotification(id);
  const updateNotification = useUpdateNotification();
  const viewPath = `/notifications/${id}`;
  const methods = useForm<UpdateNotificationFormData>({
    resolver: zodResolver(updateNotificationSchema),
    values: data ? {
      title: data.title,
      message: data.message,
      relatedEntityId: data.relatedEntityId,
      relatedEntityType: data.relatedEntityType,
      type: data.type,
      scheduledDate: toLocalDateTime(data.scheduledDate),
      read: data.read,
    } : undefined,
  });

  const onSubmit = methods.handleSubmit(async (values) => {
    try {
      const parsed = updateNotificationSchema.parse(values);
      await updateNotification.mutateAsync({
        id,
        data: {
          ...parsed,
          scheduledDate: parsed.scheduledDate ? toIsoDateTime(parsed.scheduledDate) : undefined,
        },
      });
      router.push(viewPath);
    } catch (error) {
      console.error("Failed to update notification:", error);
    }
  });

  if (isLoading) return <div className="relative h-96"><FullScreenLoadingSpinner /></div>;

  return (
    <section className="px-10 py-10">
      <FormProvider {...methods}>
        <form onSubmit={onSubmit} className="rounded-lg border bg-white p-8">
          <div className="mb-6 flex items-center justify-between border-b pb-4">
            <div>
              <h1 className="text-xl">Edit Notification</h1>
              <p className="text-sm text-gray-600">Update the notification details.</p>
            </div>
            <div className="flex gap-3">
              <WhiteButton link={viewPath} label="Cancel" disabled={updateNotification.isPending} />
              <BlueButton label={updateNotification.isPending ? "Saving..." : "Save"} disabled={!data || updateNotification.isPending} />
            </div>
          </div>
          {isError ? <RecordFormError message="Could not load this notification." /> : <NotificationEditFields />}
          {updateNotification.isError && <RecordFormError message="Could not update this notification. Please try again." />}
        </form>
      </FormProvider>
    </section>
  );
};

export default NotificationEditView;
