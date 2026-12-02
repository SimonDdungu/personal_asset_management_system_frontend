"use client"

import { useFormContext } from "react-hook-form";
import {
  CreateNotificationFormData,
  UpdateNotificationFormData,
} from "@/src/validation/notification/notification_Validation";

type NotificationFormValues = CreateNotificationFormData | UpdateNotificationFormData;

const NotificationEditFields = ({ isCreate = false }: { isCreate?: boolean }) => {
  const { register, formState: { errors } } = useFormContext<NotificationFormValues>();

  return (
    <div className="grid gap-5 md:grid-cols-2">
      <label className="text-sm">
        Title{isCreate && <span className="text-red-600"> *</span>}
        <input {...register("title")} required={isCreate} maxLength={255} className="mt-1 w-full rounded-lg border border-blue-600 px-3 py-2" />
        {errors.title?.message && <span className="text-xs text-red-600">{errors.title.message}</span>}
      </label>
      <label className="text-sm">
        Type{isCreate && <span className="text-red-600"> *</span>}
        <input {...register("type")} required={isCreate} className="mt-1 w-full rounded-lg border border-blue-600 px-3 py-2" />
        {errors.type?.message && <span className="text-xs text-red-600">{errors.type.message}</span>}
      </label>
      <label className="text-sm">
        Related entity ID{isCreate && <span className="text-red-600"> *</span>}
        <input {...register("relatedEntityId")} required={isCreate} maxLength={255} className="mt-1 w-full rounded-lg border border-blue-600 px-3 py-2" />
        {errors.relatedEntityId?.message && <span className="text-xs text-red-600">{errors.relatedEntityId.message}</span>}
      </label>
      <label className="text-sm">
        Related entity type{isCreate && <span className="text-red-600"> *</span>}
        <input {...register("relatedEntityType")} required={isCreate} maxLength={255} placeholder="e.g. ASSET" className="mt-1 w-full rounded-lg border border-blue-600 px-3 py-2" />
        {errors.relatedEntityType?.message && <span className="text-xs text-red-600">{errors.relatedEntityType.message}</span>}
      </label>
      <label className="text-sm md:col-span-2">
        Message{isCreate && <span className="text-red-600"> *</span>}
        <textarea {...register("message")} required={isCreate} maxLength={255} rows={4} className="mt-1 w-full rounded-lg border border-blue-600 px-3 py-2" />
        {errors.message?.message && <span className="text-xs text-red-600">{errors.message.message}</span>}
      </label>
      <label className="text-sm">
        Scheduled date{isCreate && <span className="text-red-600"> *</span>}
        <input {...register("scheduledDate")} required={isCreate} type="datetime-local" className="mt-1 w-full rounded-lg border border-blue-600 px-3 py-2" />
        {errors.scheduledDate?.message && <span className="text-xs text-red-600">{errors.scheduledDate.message}</span>}
      </label>
      {!isCreate && (
        <label className="flex items-center gap-2 text-sm">
          <input {...register("read")} type="checkbox" />
          Read
        </label>
      )}
    </div>
  );
};

export default NotificationEditFields;
