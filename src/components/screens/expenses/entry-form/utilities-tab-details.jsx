const UtilitiesTabDetails = () => {
  const items = [
    { english: "Electricity Bill", bangla: "বিদ্যুৎ বিল" },
    { english: "Water Bill", bangla: "পানি বিল" },
    { english: "Gas Bill", bangla: "গ্যাস বিল" },
    { english: "Internet Bill", bangla: "ইন্টারনেট বিল" },
    { english: "Garbage Collection Fee", bangla: "ময়লা পরিষ্কার ফি" },
    { english: "Rent", bangla: "বাড়ি ভাড়া" },
    { english: "Maintenance Charges", bangla: "রক্ষণাবেক্ষণ চার্জ" },
    { english: "Housekeeper Salary", bangla: "গৃহপরিচারিকার বেতন" },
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

export default UtilitiesTabDetails;
