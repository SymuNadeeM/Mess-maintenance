import profileFour from "../../assets/images/auth/profile-four.svg";
import profileOne from "../../assets/images/auth/profile-one.svg";
import profileThree from "../../assets/images/auth/profile-three.svg";
import profileTwo from "../../assets/images/auth/profile-two.svg";

const profiles = [
  { src: profileOne, alt: "profileOne" },
  { src: profileTwo, alt: "profileTwo" },
  { src: profileThree, alt: "profileThree" },
  { src: profileFour, alt: "profileFour" },
];

const TrustedUser = () => {
  return (
    <div className="flex items-center gap-2 sm:gap-4">
      <div className="flex items-center">
        {profiles.map((profile, index) => (
          <div
            key={index}
            className={`h-8 w-8 rounded-full border border-white ${
              index !== 0 ? "ml-[-12px]" : ""
            }`}
          >
            <img src={profile.src} alt={profile.alt} />
          </div>
        ))}
      </div>
      <p className="text-sm sm:text-base font-semibold font-sf-pro-display text-text-primary">Trusted by 2k+ users</p>
    </div>
  );
};

export default TrustedUser;
