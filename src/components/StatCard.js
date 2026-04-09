import React from "react";
import PropTypes from "prop-types";

function StatCard({ label, value }) {
  return (
    <div className="overview-item card">
      <span className="overview-item__label">{label}</span>
      <span className="overview-item__val">{value}</span>
    </div>
  );
}

StatCard.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
};

export default StatCard;
