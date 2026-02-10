export default function ActivityListItem({ activity }) {
  return (
  <li>
    {activity.name}
    <button>Delete</button>
  </li>
  );
}