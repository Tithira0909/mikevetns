interface SocialLink {
  href: string;
  iconClass: string;
  label: string;
}

const socialLinks: SocialLink[] = [
  {
    href: "https://www.facebook.com/",
    iconClass: "flaticon-facebook",
    label: "Facebook",
  },
  {
    href: "https://www.linkedin.com/",
    iconClass: "flaticon-linkedin",
    label: "LinkedIn",
  },
  {
    href: "https://twitter.com/",
    iconClass: "flaticon-twitter",
    label: "Twitter",
  },
  {
    href: "https://www.instagram.com/",
    iconClass: "flaticon-instagram",
    label: "Instagram",
  },
];

const FooterSocialLinks: React.FC = () => {
  return (
    <ul className="social social__items">
      {socialLinks.map(({ href, iconClass, label }) => (
        <li className="social__item" key={href}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="social__link"
            data-discover="true"
            aria-label={label}
          >
            <i className={iconClass} />
          </a>
        </li>
      ))}
    </ul>
  );
};
export default FooterSocialLinks;
