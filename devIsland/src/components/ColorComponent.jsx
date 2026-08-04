export const ColorComponent = ({ color="black", children }) => {
  return (
    <div style={{ color: color}}>
        <p>This component is {color}</p>
      <p>{children}</p>
    </div>
  );
};
