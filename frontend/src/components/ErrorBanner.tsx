type Props = {
  message: string | null;
};

export function ErrorBanner({ message }: Props) {
  if (!message) return null;
  return (
    <div className="banner error" role="alert">
      {message}
    </div>
  );
}
