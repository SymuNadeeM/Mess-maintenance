const PaymentDetails = () => {
  return (
    <div className="grid grid-cols-3 rounded-[8px] border border-secondary">
      <div className="bg-secondaryOverlay flex items-center justify-center rounded-br-[8px] rounded-tr-[8px] p-1 sm:p-3 2xl:p-6">
        <div>
          <h3 className="text-xl xl:text-[32px] font-bold text-text-primary">14, 460 ৳</h3>
          <p className="text-sm md:text-base text-text-primary">Outstanding Payments</p>
        </div>
      </div>
      <div className="p-1 sm:p-3 2xl:p-6">
        <div className="">
          <h4 className="text-lg xl:text-2xl text-text-primary">9, 000 ৳</h4>
          <p className="text-sm xl:text-base text-gray-scale700">Rent Due</p>
        </div>
        <div className="my-4 h-[1px] w-8 bg-gray-dashColor"></div>
        <div>
          <div className="flex items-center gap-2">
            <h4 className="text-sm text-text-primary">Due : 2 months</h4>
            <p className="text-xs text-text-primary">(Nov - Dec, 2023)</p>
          </div>
          <h4 className="text-sm text-text-primary">Monthly Rent : 4, 500 ৳</h4>
        </div>
      </div>
      <div className="p-1 sm:p-3 2xl:p-6">
        <div className="">
          <h4 className="text-lg xl:text-2xl text-text-primary">5, 460 ৳</h4>
          <p className="text-sm xl:text-base text-gray-scale700">Meal Payment Due</p>
        </div>
        <div className="my-4 h-[1px] w-8 bg-gray-dashColor"></div>
        <div>
          <h4 className="text-sm text-text-primary">Due : 42 Meals</h4>
          <h4 className="text-sm text-text-primary">Per Meal Charge : 130 ৳</h4>
        </div>
      </div>
    </div>
  );
};

export default PaymentDetails;
