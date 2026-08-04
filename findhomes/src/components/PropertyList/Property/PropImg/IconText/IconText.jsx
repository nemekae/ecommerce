import "./IconText.css";

const IconText = ({ icon, text }) => {
  return (
    <div className="icon-text">
      <span className="icon">{icon}</span>
      <span className="text">{text}</span>
    </div>
  );
};

export default IconText;

