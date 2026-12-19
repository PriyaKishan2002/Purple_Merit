const plans = [
  {
    name: "Community",
    price: "₹199",
    description: "Community posts & Lives",
  },
  {
    name: "Inner Circle",
    price: "₹599",
    description: "Exclusive content & access",
  },
];

export default function SubscriptionSection() {
  return (
    <section>
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-[10px] font-semibold text-[#353241]">
          Subscriptions
        </h3>
        <span className="text-[7px] font-semibold text-[#18171D]">
          View all ›
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className="rounded-lg border border-[#E2E0E6] bg-[#F1F0EC] p-[11px]"
          >
            <h4 className="text-[9px] font-semibold text-[#353241]">
              {plan.name}
            </h4>

            <p className="mt-1 text-[9px] text-[#353241]">
              <span className="font-semibold">{plan.price}</span>
              <span className="text-[#6C6C77]"> /mo</span>
            </p>

            <p className="mt-1 text-[8px] text-[#5F5F69]">
              {plan.description}
            </p>

            <button className="mt-2 h-7 w-full rounded-md bg-[#592EFF] text-[8px] font-semibold text-white">
              Subscribe
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}