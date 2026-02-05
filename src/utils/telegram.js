export const getTelegramUserId = () => {
  return (
    window.Telegram?.WebApp?.initDataUnsafe?.user?.id || "guest"
  );
};
