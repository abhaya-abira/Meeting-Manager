interface ActionItemsProps {
  items: string[];
}

const ActionItems: React.FC<ActionItemsProps> = ({ items }) => {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index} className="mb-2">
          {item}
        </li>
      ))}
    </ul>
  );
};

export default ActionItems;
