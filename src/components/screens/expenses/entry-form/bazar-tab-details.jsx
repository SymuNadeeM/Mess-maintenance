const BazaarTabDetails = () => {
  // Data array with item names
  const items = [
    { english: "Potatoes", bangla: "আলু" },
    { english: "Onions", bangla: "পেঁয়াজ" },
    { english: "Garlic", bangla: "রসুন" },
    { english: "Tomatoes", bangla: "টমেটো" },
    { english: "Cabbage", bangla: "বাঁধাকপি" },
    { english: "Papayas", bangla: "পেঁপে" },
    { english: "Rohu Fish", bangla: "রুই মাছ" },
    { english: "Chicken", bangla: "মুরগি" },
    { english: "Rice", bangla: "চাল" },
  ];

  return (
    <div className="p-6">
      <div className="grid grid-cols-3 gap-1">
        {items.map((item, index) => (
          <div key={index} className="rounded bg-gray-overlay p-3">
            <p className="text-sm font-medium text-text-primary">
              {item.english} ({item.bangla})
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BazaarTabDetails;
