
function StatCard({ title, value, description, icon: Icon, iconColor }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-[#111b2e] p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-400">{title}</p>

        <div className={`rounded-lg bg-slate-800 p-2 ${iconColor}`}>
          <Icon size={19} />
        </div>
      </div>

      <h2 className="mt-5 text-3xl font-bold text-white">{value}</h2>

      <p className="mt-2 text-xs text-slate-500">{description}</p>
    </div>
  );
}

export default StatCard;
