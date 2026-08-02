function StatisticsCards({ applicants }) {
  const totalApplicants = applicants.length;

  const applied = applicants.filter(
    (applicant) => applicant.status === "Applied"
  ).length;

  const interview = applicants.filter(
    (applicant) => applicant.status === "Interview"
  ).length;

  const selected = applicants.filter(
    (applicant) => applicant.status === "Selected"
  ).length;

  const rejected = applicants.filter(
    (applicant) => applicant.status === "Rejected"
  ).length;

  const cards = [
    {
      title: "Total Applicants",
      value: totalApplicants,
      color: "bg-blue-500",
    },
    {
      title: "Applied",
      value: applied,
      color: "bg-indigo-500",
    },
    {
      title: "Interview",
      value: interview,
      color: "bg-yellow-500",
    },
    {
      title: "Selected",
      value: selected,
      color: "bg-green-500",
    },
    {
      title: "Rejected",
      value: rejected,
      color: "bg-red-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
      {cards.map((card) => (
        <div
          key={card.title}
          className={`${card.color} text-white rounded-xl p-6 shadow-lg`}
        >
          <h3 className="text-lg font-semibold">{card.title}</h3>

          <p className="text-4xl font-bold mt-3">
            {card.value}
          </p>
        </div>
      ))}
    </div>
  );
}

export default StatisticsCards;