"use client"

import { BlueButton, WhiteButton } from "@/src/components/ui";
import { useCreateNotification } from "@/src/hooks/notifications/useNotifications";
import NotificationEditFields from "@/src/views/notifications/components/NotificationEditFields";
import RecordFormError from "@/src/views/shared/RecordFormError";
import { CreateNotificationFormData, createNotificationSchema } from "@/src/validation/notification/notification_Validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";

const toIsoDateTime = (value: string) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toISOString();
};

const NotificationCreateView = () => {
  const router = useRouter();
  const createNotification = useCreateNotification();
  const methods = useForm<CreateNotificationFormData>({ resolver: zodResolver(createNotificationSchema) });
  const onSubmit = methods.handleSubmit(async (values) => {
    try {
      const request = createNotificationSchema.parse(values);
      const created = await createNotification.mutateAsync({
        ...request,
        scheduledDate: toIsoDateTime(request.scheduledDate),
      });
      router.push(`/notifications/${created.id}`);
    } catch (error) {
      console.error("Failed to create notification:", error);
    }
  });

  return (
    <section className="px-10 py-10">
      <FormProvider {...methods}>
        <form onSubmit={onSubmit} className="rounded-lg border bg-white p-8">
          <div className="mb-6 flex items-center justify-between border-b pb-4">
            <div>
              <h1 className="text-xl">Add Notification</h1>
              <p className="text-sm text-gray-600">Create a scheduled notification.</p>
            </div>
            <div className="flex gap-3">
              <WhiteButton link="/notifications" label="Cancel" disabled={createNotification.isPending} />
              <BlueButton label={createNotification.isPending ? "Saving..." : "Save"} disabled={createNotification.isPending} />
            </div>
          </div>
          <NotificationEditFields isCreate />
          {createNotification.isError && <RecordFormError message="Could not create this notification. Please try again." />}
        </form>
      </FormProvider>
    </section>
  );
};

export default NotificationCreateView;
