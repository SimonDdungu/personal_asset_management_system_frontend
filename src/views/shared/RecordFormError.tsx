const RecordFormError = ({ message }: { message: string }) => (
  <p role="alert" className="mt-4 text-sm text-red-600">{message}</p>
);

export default RecordFormError;
