// bg = "bg-gray-100"; this is the default props and can be chnaged using the same props in the child file

const Card1 = ({ children, bg = "bg-gray-100" }) => {
  return <div className={`${bg} p-6 rounded-lg shadow-md`}>{children}</div>;
};

export default Card1;
