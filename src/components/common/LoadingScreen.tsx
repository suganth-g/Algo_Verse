export function LoadingScreen() {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3 text-xs text-[#737373] dark:text-[#A3A3A3]">
      <div className="w-6 h-6 rounded-full border-2 border-[#E5E5E5] dark:border-[#262626] border-t-black dark:border-t-white animate-spin" />
      <span>Loading AlgoVerse...</span>
    </div>
  );
}
