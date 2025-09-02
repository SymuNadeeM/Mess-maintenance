import closeIcon from "../../assets/icons/cross-icon.svg";

const EntryPageHeading = ({e_title,e_subtitle,e_link}) => {
  return (
    <div className="page-head-shadow z-40 flex h-16 w-full items-center justify-between border-b bg-white px-4">
      <div>
        <h2 className="text-base font-semibold text-foreground lg:text-2xl">
          {e_title}
        </h2>
        <p className="text-xs text-text-secondary sm:text-sm">{e_subtitle}</p>
      </div>
      <a href={e_link}>
        <img src={closeIcon} alt="closeIcon" />
      </a>
    </div>
  );
};

export default EntryPageHeading;
