import { TypeList } from "@/types/list";


export default function List<T>({ items, className, renderItem }: TypeList<T>) {
  return (
      <ul className = {className}>
        {items.map((item, index) => (
            <li key = {index}>
              {renderItem(item)}
            </li>
        ))}
      </ul>
  );
}