import React from "react";

interface DisclaimerBannerProps {
  policyUrl?: string;
}

export const DisclaimerBanner: React.FC<DisclaimerBannerProps> = ({ policyUrl }) => {
  return (
    <div className="disclaimer-banner" role="status">
      <p className="disclaimer-banner__text">
        This content is educational and is not medical advice.
      </p>
      {policyUrl ? (
        <a className="disclaimer-banner__link" href={policyUrl}>
          Read the full policy
        </a>
      ) : null}
    </div>
  );
};
