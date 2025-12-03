import { useLocation } from "react-router-dom";
import PageLayout from "../layout/PageLayout";

export default function Illustration() {
  const { state } = useLocation();
  const data = state?.data;

  if (!data)
    return <PageLayout title="No Data">No illustration data found.</PageLayout>;

  return (
    <PageLayout title="Benefit Illustration">
      <div className="overflow-auto">
        <table className="w-full border rounded-lg">
          <thead className="bg-blue-600 text-white text-left">
            <tr>
              <th className="p-3">Year</th>
              <th className="p-3">Premium Paid</th>
              <th className="p-3">Projected Benefit</th>
            </tr>
          </thead>

          <tbody>
            {data.yearWiseBenefits.map((row) => (
              <tr key={row.year} className="border-b">
                <td className="p-3">{row.year}</td>
                <td className="p-3">{row.premiumPaid}</td>
                <td className="p-3">{row.projectedBenefit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageLayout>
  );
}
